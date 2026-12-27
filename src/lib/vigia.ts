import "server-only";
import { one, q } from "./db";
import { decrypt } from "./crypto";
import { ErroTelegram, telegram, type Webhook } from "./telegram";
import { ajustes } from "./bots";
type Alvo = { id: number; nome: string; usuario: string; situacao: string; url_saude: string | null; token_cifrado: string | null; estado: string; falhas: number };
type Leitura = { estado: "ok" | "alerta" | "fora" | "sem"; texto: string; ms: number | null; fila: number | null };
/** Olha o endereço do sistema e, se houver token, o que o próprio Telegram diz. Não lê mensagem nem mexe no webhook. */
async function olhar(b: Alvo): Promise<Leitura> {
  const t0 = Date.now(); let fila: number | null = null, ms: number | null = null;
  if (!b.url_saude && !b.token_cifrado) return { estado: "sem", texto: "Falta o token ou um endereço para medir.", ms, fila };
  if (b.url_saude) {
    try { const r = await fetch(b.url_saude, { signal: AbortSignal.timeout(15_000), redirect: "follow", cache: "no-store", headers: { "user-agent": "Plantao/1.0 (vigia de bots)" } }); await r.body?.cancel(); ms = Date.now() - t0; if (r.status >= 500 || r.status === 404) return { estado: "fora", texto: `O sistema respondeu erro ${r.status}.`, ms, fila }; }
    catch { return { estado: "fora", texto: "O sistema não respondeu em 15 segundos.", ms: null, fila }; }
  }
  if (b.token_cifrado) {
    let token: string; try { token = decrypt(b.token_cifrado); } catch { return { estado: "sem", texto: "O token guardado não abre com a chave atual. Cadastre de novo.", ms, fila }; }
    try {
      const w = await telegram<Webhook>(token, "getWebhookInfo"); fila = w.pending_update_count; ms ??= Date.now() - t0;
      const recente = w.last_error_date && Date.now() / 1000 - w.last_error_date < 900;
      if (w.url && recente && fila > 0) return { estado: "fora", texto: `O Telegram não consegue entregar: ${(w.last_error_message ?? "erro").slice(0, 120)}.`, ms, fila };
      if (fila > (w.url ? 20 : 3)) return { estado: "alerta", texto: `${fila} mensagens esperando leitura.`, ms, fila };
      return { estado: "ok", texto: w.url ? "O Telegram entrega as mensagens." : "Nenhuma mensagem parada na fila.", ms, fila };
    } catch (e) { return e instanceof ErroTelegram && e.codigo ? { estado: "fora", texto: e.message, ms, fila } : { estado: "alerta", texto: "O Telegram não respondeu à consulta.", ms, fila }; }
  }
  return { estado: "ok", texto: "O sistema por trás do bot responde.", ms, fila };
}
async function avisar(texto: string) {
  const a = await ajustes(); if (!a.aviso_bot || !a.aviso_chat) return;
  const b = await one<{ token_cifrado: string | null }>("select token_cifrado from bots where id=$1", [a.aviso_bot]); if (!b?.token_cifrado) return;
  await telegram(decrypt(b.token_cifrado), "sendMessage", { chat_id: a.aviso_chat, text: texto }).catch((e) => console.error("[plantao] aviso não saiu:", e.message));
}
export async function conferir(id: number) {
  const b = await one<Alvo>("select id,nome,usuario,situacao,url_saude,token_cifrado,estado,falhas from bots where id=$1", [id]); if (!b) return null;
  if (b.situacao === "parado") return { estado: "sem", texto: "Está marcado como parado.", ms: null, fila: null } as Leitura;
  const l = await olhar(b);
  if (l.estado === "sem") { await q("update bots set estado='sem', estado_texto=$2, falhas=0 where id=$1", [id, l.texto]); return l; }
  const falhas = l.estado === "fora" ? b.falhas + 1 : 0;
  // uma falha só pode ser a rede: vira "fora" para o público a partir da segunda seguida
  const mostra = l.estado === "fora" && falhas < 2 ? (b.estado === "fora" ? "fora" : "alerta") : l.estado;
  await q("insert into checagens (bot_id,estado,ms,fila,texto) values ($1,$2,$3,$4,$5)", [id, mostra, l.ms, l.fila, l.texto]);
  await q("update bots set estado=$2, estado_texto=$3, falhas=$4, visto_em=now(), estado_desde=case when estado=$2 then coalesce(estado_desde,now()) else now() end where id=$1", [id, mostra, l.texto, falhas]);
  if (mostra === "fora") { const n = await q("insert into quedas (bot_id,motivo) values ($1,$2) on conflict (bot_id) where fim is null do nothing returning id", [id, l.texto]); if (n.length) await avisar(`Plantão: @${b.usuario} (${b.nome}) saiu do ar. ${l.texto}`); }
  else if (l.estado === "ok") { const f = await one<{ min: number }>("update quedas set fim=now() where bot_id=$1 and fim is null returning round(extract(epoch from now()-inicio)/60)::int min", [id]); if (f) await avisar(`Plantão: @${b.usuario} (${b.nome}) voltou depois de ${f.min} minutos.`); }
  return { ...l, estado: mostra } as Leitura;
}
let ocupado = false;
export async function ronda() {
  if (ocupado) return 0; ocupado = true;
  try { const ids = (await q<{ id: number }>("select id from bots where situacao<>'parado' and (url_saude is not null or token_cifrado is not null) order by id")).map((x) => x.id), n = ids.length; await Promise.all([0, 1, 2, 3].map(async () => { for (let i = ids.shift(); i; i = ids.shift()) await conferir(i).catch((e) => console.error("[plantao] checagem", i, e.message)); })); await q("insert into ajustes values ('ronda',$1,now()) on conflict (chave) do update set valor=excluded.valor, em=now()", [JSON.stringify({ n })]); return n; }
  finally { ocupado = false; }
}
