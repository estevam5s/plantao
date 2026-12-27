"use server";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { audit, requireAdmin } from "@/lib/auth";
import { one, q } from "@/lib/db";
import { decrypt, encrypt } from "@/lib/crypto";
import { GRUPOS } from "@/lib/marca";
import { ajustes, ErroBot, lerComandos, lerConversa, semEmoji } from "@/lib/bots";
import { ErroTelegram, formatoToken, telegram, type Comando } from "@/lib/telegram";
import { conferir, ronda } from "@/lib/vigia";
import type { Resposta } from "@/components/painel/ui";

type Linha = { id: number; usuario: string; nome: string; publicado: boolean; token_cifrado: string | null; comandos: Comando[] };
const t = (fd: FormData, k: string, n = 300) => String(fd.get(k) ?? "").trim().slice(0, n);
async function pega(fd: FormData) { const n = Number(fd.get("id")), b = Number.isInteger(n) && n > 0 ? await one<Linha>("select id,usuario,nome,publicado,token_cifrado,comandos from bots where id=$1", [n]) : null; if (!b) throw new ErroBot("Bot não encontrado."); return b; }
const chave = (b: Linha) => { if (!b.token_cifrado) throw new ErroBot("Cadastre o token deste bot primeiro."); return decrypt(b.token_cifrado); };
/** Todo erro previsto vira frase na tela; o resto fica no registro do servidor, sem o token. */
async function tenta(f: () => Promise<Resposta>): Promise<Resposta> {
  try { const r = await f(); revalidatePath("/", "layout"); return r; }
  catch (e) { if (e instanceof ErroBot || e instanceof ErroTelegram) return { erro: e.message }; if ((e as { digest?: string }).digest?.startsWith("NEXT_")) throw e; console.error("[plantao]", (e as Error).message); return { erro: "Algo falhou no servidor. Tente de novo." }; }
}
const url = (s: string) => { if (!s) return null; try { const u = new URL(s); if (u.protocol === "https:" && !u.username) return u.href; } catch { /* abaixo */ } throw new ErroBot("O endereço precisa começar com https://"); };
const um = <T extends string>(v: string, l: readonly T[]) => (l.includes(v as T) ? (v as T) : l[0]);

export async function novoBot(_: Resposta, fd: FormData): Promise<Resposta> {
  const a = await requireAdmin();
  return tenta(async () => {
    const u = t(fd, "usuario", 40).replace(/^@/, ""), nome = t(fd, "nome", 60); if (!/^[A-Za-z]\w{3,31}$/.test(u)) throw new ErroBot("O usuário tem de 4 a 32 letras, números ou sublinhado."); if (nome.length < 2) throw new ErroBot("Escreva o nome.");
    if (await one("select 1 from bots where lower(usuario)=lower($1)", [u])) throw new ErroBot("Esse bot já está cadastrado.");
    const [b] = await q<{ id: number }>("insert into bots (usuario,nome,grupo) values ($1,$2,$3) returning id", [u, nome, um(t(fd, "grupo"), GRUPOS)]); await audit(a.id, "criar_bot", `@${u}`); redirect(`/painel/bots/${b.id}`);
  });
}
export async function salvarBot(_: Resposta, fd: FormData): Promise<Resposta> {
  const a = await requireAdmin();
  return tenta(async () => {
    const b = await pega(fd), nome = t(fd, "nome", 60), resumo = t(fd, "resumo", 220); if (nome.length < 2 || resumo.length < 10) throw new ErroBot("Preencha o nome e o resumo.");
    const sit = um(t(fd, "situacao"), ["ar", "mac", "parado"] as const);
    await q("update bots set nome=$2,resumo=$3,sobre=$4,grupo=$5,situacao=$6,acesso=$7,sistema=$8,sistema_url=$9,entrada=$10,roda=$11,fonte=$12,nota=$13,url_saude=$14,ordem=$15,destaque=$16,atualizado_em=now() where id=$1", [b.id, nome, resumo, t(fd, "sobre", 2000), um(t(fd, "grupo"), GRUPOS), sit, um(t(fd, "acesso"), ["dono", "conta", "aberto"] as const), t(fd, "sistema", 80) || null, url(t(fd, "sistema_url")), um(t(fd, "entrada"), ["webhook", "consulta", "nenhuma"] as const), t(fd, "roda", 200), t(fd, "fonte", 200), t(fd, "nota", 1000), url(t(fd, "url_saude")), Math.min(999, Math.max(0, Number(fd.get("ordem")) || 0)), fd.get("destaque") === "on"]);
    if (sit === "parado") await q("update quedas set fim=now() where bot_id=$1 and fim is null", [b.id]);
    await audit(a.id, "editar_bot", `@${b.usuario}`); return { ok: "Ficha salva." };
  });
}
export async function publicar(_: Resposta, fd: FormData): Promise<Resposta> { const a = await requireAdmin(); return tenta(async () => { const b = await pega(fd), l = t(fd, "liga") === "1"; await q("update bots set publicado=$2 where id=$1", [b.id, l]); await audit(a.id, l ? "publicar_pagina" : "tirar_do_ar", `@${b.usuario}`); return { ok: l ? "A página está no site." : "A página saiu do site." }; }); }
export async function emLote(_: Resposta, fd: FormData): Promise<Resposta> {
  const a = await requireAdmin(), ids = fd.getAll("ids").map(Number).filter((n) => n > 0).slice(0, 200), o = t(fd, "acao"); if (!ids.length) return { erro: "Marque pelo menos um bot." };
  return tenta(async () => {
    if (o === "conferir") { for (let i = 0; i < ids.length; i += 4) await Promise.all(ids.slice(i, i + 4).map(conferir)); return { ok: `${ids.length} ${ids.length === 1 ? "bot conferido" : "bots conferidos"}.` }; }
    const r = await q("update bots set publicado=$2 where id=any($1) returning id", [ids, o === "publicar"]); await audit(a.id, o === "publicar" ? "publicar_em_lote" : "tirar_em_lote", ids.join(", ")); return { ok: `${r.length} ${r.length === 1 ? "página mudou" : "páginas mudaram"}.` };
  });
}
export async function guardarToken(_: Resposta, fd: FormData): Promise<Resposta> {
  const a = await requireAdmin();
  return tenta(async () => {
    const b = await pega(fd), k = t(fd, "token", 80); if (!formatoToken(k)) throw new ErroBot("Isso não parece um token do BotFather.");
    const eu = await telegram<{ username: string }>(k, "getMe"); if (eu.username.toLowerCase() !== b.usuario.toLowerCase()) throw new ErroBot(`Esse token é do @${eu.username}, não do @${b.usuario}.`);
    await q("update bots set token_cifrado=$2, token_em=now() where id=$1", [b.id, encrypt(k)]); await audit(a.id, "guardar_token", `@${b.usuario}`); const l = await conferir(b.id); return { ok: `Token guardado e cifrado. ${l?.texto ?? ""}` };
  });
}
export async function tirarToken(_: Resposta, fd: FormData): Promise<Resposta> { const a = await requireAdmin(); return tenta(async () => { const b = await pega(fd); await q("update bots set token_cifrado=null, token_em=null where id=$1", [b.id]); await audit(a.id, "tirar_token", `@${b.usuario}`); return { ok: "Token apagado daqui. O bot continua funcionando no sistema dele." }; }); }
export async function conferirAgora(_: Resposta, fd: FormData): Promise<Resposta> { await requireAdmin(); return tenta(async () => { if (t(fd, "id")) { const b = await pega(fd), l = await conferir(b.id); return l?.estado === "fora" ? { erro: l.texto } : { ok: l?.texto ?? "Conferido." }; } const n = await ronda(); return { ok: n ? `Ronda feita em ${n} bots.` : "Já há uma ronda em andamento." }; }); }
export async function puxarComandos(_: Resposta, fd: FormData): Promise<Resposta> { const a = await requireAdmin(); return tenta(async () => { const b = await pega(fd), c = await telegram<Comando[]>(chave(b), "getMyCommands"); if (!c.length) throw new ErroBot("O Telegram não tem comandos registrados para este bot."); await q("update bots set comandos=$2, atualizado_em=now() where id=$1", [b.id, JSON.stringify(c.map((x) => ({ command: x.command, description: semEmoji(x.description) || x.command })))]); await audit(a.id, "puxar_comandos", `@${b.usuario}`); return { ok: `${c.length} comandos copiados do Telegram.` }; }); }
export async function salvarComandos(_: Resposta, fd: FormData): Promise<Resposta> { const a = await requireAdmin(); return tenta(async () => { const b = await pega(fd), c = lerComandos(t(fd, "comandos", 30000)); await q("update bots set comandos=$2, atualizado_em=now() where id=$1", [b.id, JSON.stringify(c)]); await audit(a.id, "salvar_comandos", `@${b.usuario}`); return { ok: `${c.length} comandos salvos no site.` }; }); }
export async function enviarComandos(_: Resposta, fd: FormData): Promise<Resposta> { const a = await requireAdmin(); return tenta(async () => { const b = await pega(fd); if (!b.comandos.length) throw new ErroBot("Não há comandos salvos para enviar."); await telegram(chave(b), "setMyCommands", { commands: b.comandos }); await audit(a.id, "enviar_comandos", `@${b.usuario}`); return { ok: "O menu do bot no Telegram agora mostra esta lista." }; }); }
export async function salvarConversa(_: Resposta, fd: FormData): Promise<Resposta> { const a = await requireAdmin(); return tenta(async () => { const b = await pega(fd), c = lerConversa(t(fd, "conversa", 8000)); await q("update bots set conversa=$2, atualizado_em=now() where id=$1", [b.id, JSON.stringify(c)]); await audit(a.id, "salvar_conversa", `@${b.usuario}`); return { ok: `${c.length} falas salvas.` }; }); }
export async function recadoQueda(_: Resposta, fd: FormData): Promise<Resposta> { const a = await requireAdmin(); return tenta(async () => { await q("update quedas set recado=$2 where id=$1", [Number(fd.get("queda")), t(fd, "recado", 400)]); await audit(a.id, "escrever_recado", t(fd, "queda")); return { ok: "Recado salvo." }; }); }
export async function apagarBot(_: Resposta, fd: FormData): Promise<Resposta> { const a = await requireAdmin(); return tenta(async () => { const b = await pega(fd); if (b.publicado) throw new ErroBot("Tire a página do ar antes de apagar."); await q("delete from bots where id=$1", [b.id]); await q("delete from contagens where bot_id=$1", [b.id]); await audit(a.id, "apagar_bot", `@${b.usuario}`); redirect("/painel/bots"); }); }
export async function salvarAjustes(_: Resposta, fd: FormData): Promise<Resposta> {
  const a = await requireAdmin();
  return tenta(async () => {
    const faixa = t(fd, "faixa", 600).split("\n").map((x) => x.trim().slice(0, 60)).filter(Boolean).slice(0, 8), bot = Number(fd.get("aviso_bot")) || 0, chat = t(fd, "aviso_chat", 40); if (!faixa.length) throw new ErroBot("Escreva pelo menos uma frase.");
    if (chat && !/^(-?\d{4,20}|@\w{4,32})$/.test(chat)) throw new ErroBot("O chat é um número, como 123456789."); if (bot && !chat) throw new ErroBot("Informe para qual chat o aviso vai.");
    await q("insert into ajustes values ('site',$1,now()) on conflict (chave) do update set valor=excluded.valor, em=now()", [JSON.stringify({ faixa, aviso_bot: bot, aviso_chat: chat })]); await audit(a.id, "ajustar_site"); return { ok: "Salvo." };
  });
}
export async function testarAviso(_: Resposta): Promise<Resposta> { await requireAdmin(); return tenta(async () => { const x = await ajustes(), b = x.aviso_bot ? await one<Linha>("select id,usuario,nome,publicado,token_cifrado,comandos from bots where id=$1", [x.aviso_bot]) : null; if (!b || !x.aviso_chat) throw new ErroBot("Salve o bot e o chat primeiro."); await telegram(chave(b), "sendMessage", { chat_id: x.aviso_chat, text: "Plantão: este é um aviso de teste." }); return { ok: "Aviso enviado. Confira no Telegram." }; }); }
export async function mensagem(fd: FormData) {
  const a = await requireAdmin(), n = Number(fd.get("id")), o = t(fd, "o");
  if (o === "apagar") { await q("delete from mensagens where id=$1", [n]); await audit(a.id, "apagar_mensagem", String(n)); } else await q("update mensagens set lida=$2 where id=$1", [n, o === "lida"]);
  revalidatePath("/painel", "layout");
}
export async function trocarSenha(_: Resposta, fd: FormData): Promise<Resposta> {
  const a = await requireAdmin(), { bloqueado, clientIp, registrarTentativa } = await import("@/lib/auth"), { hashPassword, verifyPassword } = await import("@/lib/crypto");
  return tenta(async () => {
    const atual = String(fd.get("atual") ?? ""), nova = String(fd.get("nova") ?? ""), ip = await clientIp(); if (await bloqueado(a.email, ip)) throw new ErroBot("Muitas tentativas. Espere 15 minutos.");
    const c = await one<{ password_hash: string }>("select password_hash from admins where id=$1", [a.id]); if (!(await verifyPassword(atual, c!.password_hash))) { await registrarTentativa(a.email, ip, false); throw new ErroBot("A senha atual não confere."); }
    if (nova.length < 12 || !/[a-z]/i.test(nova) || !/\d/.test(nova)) throw new ErroBot("Use 12 letras ou mais, com pelo menos um número."); if (nova !== String(fd.get("repete") ?? "")) throw new ErroBot("As duas senhas novas estão diferentes."); if (nova === atual) throw new ErroBot("Escolha uma senha diferente da atual.");
    await q("update admins set password_hash=$2, password_changed_at=now() where id=$1", [a.id, await hashPassword(nova)]); await q("update sessions set revoked_at=now() where admin_id=$1 and id<>$2 and revoked_at is null", [a.id, a.session_id]); await audit(a.id, "trocar_senha"); return { ok: "Senha trocada. As outras sessões foram encerradas." };
  });
}
export async function encerrarSessao(fd: FormData) {
  const a = await requireAdmin(), n = Number(fd.get("id")); await q(n ? "update sessions set revoked_at=now() where admin_id=$1 and id=$2" : "update sessions set revoked_at=now() where admin_id=$1 and id<>$2 and revoked_at is null", [a.id, n || a.session_id]); await audit(a.id, n ? "encerrar_sessao" : "encerrar_outras_sessoes"); revalidatePath("/painel/seguranca");
}
