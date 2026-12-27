import "server-only";
import { one, q } from "./db";
import type { Comando } from "./telegram";
export type Fala = { de: "eu" | "bot"; t: string; b?: string[] };
export type Bot = {
  id: number; usuario: string; nome: string; resumo: string; sobre: string; grupo: string; situacao: "ar" | "mac" | "parado"; acesso: "aberto" | "conta" | "dono"; sistema: string | null; sistema_url: string | null; entrada: "webhook" | "consulta" | "nenhuma";
  roda: string; fonte: string; nota: string; url_saude: string | null; tem_token: boolean; token_em: string | null; comandos: Comando[]; conversa: Fala[]; publicado: boolean; destaque: boolean; ordem: number;
  estado: "ok" | "alerta" | "fora" | "sem"; estado_texto: string; estado_desde: string | null; visto_em: string | null; atualizado_em: string; vistas: number; abertos: number; disponivel: number | null;
};
export class ErroBot extends Error {}
/** O que o site pode mostrar. Onde roda, código, recados e token ficam só no painel. */
export type Publico = Omit<Bot, "roda" | "fonte" | "nota" | "url_saude" | "tem_token" | "token_em" | "estado_texto">;
const PUB = "b.id,b.usuario,b.nome,b.resumo,b.sobre,b.grupo,b.situacao,b.acesso,b.sistema,b.sistema_url,b.entrada,b.comandos,b.conversa,b.publicado,b.destaque,b.ordem,b.estado,b.estado_desde,b.visto_em,b.atualizado_em";
const NUM = `coalesce((select sum(n) from contagens c where c.bot_id=b.id and tipo='ver'),0)::int vistas, coalesce((select sum(n) from contagens c where c.bot_id=b.id and tipo='abrir'),0)::int abertos,
  (select round(100.0*count(*) filter (where estado<>'fora')/nullif(count(*),0),2)::float8 from checagens k where k.bot_id=b.id and k.em > now()-interval '30 days') disponivel`;
export const publicos = () => q<Publico>(`select ${PUB}, ${NUM} from bots b where publicado order by (situacao='parado'), destaque desc, ordem, nome`);
export const publico = (u: string) => one<Publico>(`select ${PUB}, ${NUM} from bots b where publicado and lower(usuario)=lower($1)`, [u]);
const TUDO = `${PUB}, b.roda,b.fonte,b.nota,b.url_saude,b.token_em,b.estado_texto,(b.token_cifrado is not null) tem_token`;
export const todos = () => q<Bot>(`select ${TUDO}, ${NUM} from bots b order by (situacao='parado'), destaque desc, ordem, nome`);
export const porId = (id: number) => one<Bot>(`select ${TUDO}, ${NUM} from bots b where id=$1`, [id]);
export const situ = (b: Pick<Bot, "situacao" | "estado">) => (b.situacao === "parado" ? "parado" : b.estado);
export type DiaEstado = { bot_id: number; d: string; bom: number; total: number };
/** Um valor por dia, dos últimos `n`, só para os dias com checagem. */
export const dias = (n = 60, id?: number) => q<DiaEstado>(`select bot_id, to_char((em at time zone 'America/Sao_Paulo')::date,'YYYY-MM-DD') d, count(*) filter (where estado<>'fora')::int bom, count(*)::int total from checagens where em > now()-($1||' days')::interval and ($2::int is null or bot_id=$2) group by 1,2`, [n, id ?? null]);
export type Queda = { id: number; bot_id: number; usuario: string; nome: string; publicado: boolean; inicio: string; fim: string | null; motivo: string; recado: string };
export const quedas = (n = 30, id?: number) => q<Queda>("select k.*, b.usuario, b.nome, b.publicado from quedas k join bots b on b.id=k.bot_id where ($2::int is null or bot_id=$2) order by k.id desc limit $1", [n, id ?? null]);
export async function contar(tipo: "visita" | "ver" | "abrir", bot = 0) {
  await q("insert into contagens values ((now() at time zone 'America/Sao_Paulo')::date,$1,$2,1) on conflict (dia,bot_id,tipo) do update set n=contagens.n+1", [bot, tipo]);
  if (tipo === "visita") await q("insert into horas values (date_trunc('hour',now()),1) on conflict (hora) do update set n=horas.n+1");
}
export const PADRAO = { faixa: ["Vinte bots, um plantão", "O estado é medido, não escrito", "Sem depoimento inventado", "Feito em Florianópolis"], aviso_bot: 0, aviso_chat: "" };
export async function ajustes(): Promise<typeof PADRAO> { const r = await one<{ valor: Partial<typeof PADRAO> }>("select valor from ajustes where chave='site'"); return { ...PADRAO, ...r?.valor }; }
export const semEmoji = (t: string) => t.replace(/[\p{Extended_Pictographic}\u{FE0F}\u{200D}\u{20E3}\u{1F1E6}-\u{1F1FF}]/gu, "").replace(/\s+/g, " ").trim();
/** Texto do painel para lista de comandos: "comando - descrição", como no BotFather. */
export function lerComandos(t: string): Comando[] {
  return t.split("\n").map((l) => l.trim()).filter(Boolean).slice(0, 100).map((l) => { const m = l.match(/^\/?([a-z0-9_]{1,32})\s*[-:]\s*(.{1,256})$/); if (!m) throw new ErroBot(`Não entendi a linha "${l.slice(0, 40)}". Use: comando - descrição, com o comando em minúsculas.`); return { command: m[1], description: semEmoji(m[2]) || m[1] }; });
}
/** "eu: ...", "bot: ..." e, depois de uma fala do bot, "botões: a | b". Linha sem marca continua a fala anterior. */
export function lerConversa(t: string): Fala[] {
  const r: Fala[] = [];
  for (const l of t.split("\n").map((x) => x.trimEnd())) { const m = l.match(/^(eu|bot|bot[õo]es):\s*(.*)$/i); if (!m) { if (l.trim() && r.length) r[r.length - 1].t += `\n${l}`; continue; } const k = m[1].toLowerCase(); if (k === "eu" || k === "bot") r.push({ de: k, t: m[2] }); else if (r.length) r[r.length - 1].b = m[2].split("|").map((x) => x.trim()).filter(Boolean).slice(0, 6); }
  return r.slice(0, 14).map((f) => ({ ...f, t: f.t.slice(0, 600) }));
}
export const escreverConversa = (c: Fala[]) => c.map((f) => `${f.de}: ${f.t}${f.b?.length ? `\nbotões: ${f.b.join(" | ")}` : ""}`).join("\n");
