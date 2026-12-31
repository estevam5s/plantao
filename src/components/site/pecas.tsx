import Link from "next/link";
import { Balao } from "@/components/marca";
import { ACESSO, ESTADO } from "@/lib/marca";
import { foto } from "@/lib/fotos";
import type { Fala, Publico } from "@/lib/bots";
type B = Pick<Publico, "situacao" | "estado">;
const COR: Record<string, string> = { ok: "#58d68d", alerta: "#ffc857", fora: "#ff7a6b", sem: "#a8a8a8", parado: "#a8a8a8" };
export const situ = (b: B) => (b.situacao === "parado" ? "parado" : b.estado);
export function Estado({ b, className = "" }: { b: B; className?: string }) { const k = situ(b); return <span className={`inline-flex items-center gap-2 text-[13.5px] font-semibold ${className}`} style={{ color: COR[k] }}><i className={`size-2 rounded-full bg-current ${k === "ok" ? "pulsa" : ""}`} aria-hidden />{ESTADO[k]}</span>; }
/** Logo de verdade do bot. Sem foto guardada, cai para as iniciais. */
export function Rosto({ nome, usuario, className = "size-9", i = 0 }: { nome: string; usuario?: string; className?: string; i?: number }) {
  const f = foto(usuario);
  if (f) return <img src={f} alt="" width={176} height={176} loading="lazy" decoding="async" className={`shrink-0 rounded-[24%] object-cover ring-1 ring-white/15 ${className}`} />;
  const c = [["#fd5b38", "#160703"], ["#b9bdd6", "#14151d"], ["#d8a02c", "#1a1202"], ["#7d2244", "#fff"], ["#3b4aa5", "#fff"], ["#e8e4dc", "#17140f"]][i % 6];
  return <span className={`grid shrink-0 place-items-center rounded-[24%] font-bold ${className}`} style={{ background: c[0], color: c[1], containerType: "size" }} aria-hidden><span className="text-[38cqw] leading-none">{nome.split(/\s+/).filter((x) => /^[A-ZÀ-Ú0-9]/i.test(x)).slice(0, 2).map((x) => x[0]).join("").toUpperCase()}</span></span>;
}
/** Conversa de exemplo, com os comandos reais do bot. */
export function Conversa({ falas, denso }: { falas: Fala[]; denso?: boolean }) {
  return <ul className={`flex flex-col ${denso ? "gap-2 text-[13px] leading-[1.5]" : "gap-3 text-[15.5px] leading-[1.55]"}`}>{falas.map((f, i) => <li key={i} className={`max-w-[86%] ${f.de === "eu" ? "self-end" : "self-start"}`}><span className="sr-only">{f.de === "eu" ? "Você: " : "Bot: "}</span><p className={`whitespace-pre-line rounded-[14px] ${denso ? "px-3 py-2" : "px-4 py-3"} ${f.de === "eu" ? "rounded-br-[3px] bg-brasa font-medium text-tinta" : "rounded-bl-[3px] bg-[#262626] text-[#ececec]"}`}>{f.t}</p>{f.b && <span className="mt-1.5 grid grid-cols-2 gap-1.5">{f.b.map((x) => <span key={x} className={`rounded-lg bg-white/10 text-center font-semibold ${denso ? "px-2 py-1.5 text-[12px]" : "px-3 py-2 text-[14px]"} odd:last:col-span-2`}>{x}</span>)}</span>}</li>)}</ul>;
}
const FUNDO = ["radial-gradient(90% 60% at 0% 100%, #5d1c0d, transparent 70%), #121212", "radial-gradient(80% 60% at 100% 0%, #35300f, transparent 70%), #121212", "radial-gradient(90% 60% at 100% 100%, #1b234f, transparent 70%), #121212", "radial-gradient(90% 60% at 0% 0%, #4d1230, transparent 70%), #121212", "repeating-linear-gradient(115deg,#141414 0 38px,#1b1b1b 38px 76px)"];
export function Tela({ b, i, max = 4, className = "" }: { b: Publico; i: number; max?: number; className?: string }) {
  return <div className={`overflow-hidden border border-[#2e2e2e] ${className}`} style={{ background: FUNDO[i % 5] }}><div className="flex items-center gap-3 border-b border-white/10 px-4 py-3"><Rosto nome={b.nome} usuario={b.usuario} i={i} /><span className="min-w-0 flex-1"><b className="block truncate text-[14px] leading-tight">{b.nome}</b><span className="block truncate text-[12px] text-cinza">@{b.usuario}</span></span><Estado b={b} className="!text-[12px]" /></div><div className="p-4 pb-6">{b.conversa.length ? <Conversa falas={b.conversa.slice(0, max)} denso /> : <p className="grid min-h-[150px] place-items-center text-[14px] text-cinza"><Balao className="size-12" /></p>}</div></div>;
}
export function Cartao({ b, i, n, h = "h3" }: { b: Publico; i: number; n: number; h?: "h2" | "h3" }) {
  const T = h; return <article className="surge group relative"><div aria-hidden="true" className="transition-transform duration-500 group-hover:-translate-y-2"><Tela b={b} i={i} max={3 + (i % 3)} /></div><T className="mt-6 text-center !text-[21px]"><Link href={`/bots/${b.usuario}`} prefetch={false} className="after:absolute after:inset-0 group-hover:text-brasa"><span aria-hidden>{String(n).padStart(2, "0")} | </span>{b.nome}</Link></T><p className="mx-auto mt-2 max-w-[380px] text-center text-[15px] text-cinza">{b.resumo}</p><p className="mt-3 flex justify-center gap-4"><Estado b={b} /><span className="text-[13.5px] text-cinza">{ACESSO[b.acesso][0]}</span></p></article>;
}
/** Três colunas desencontradas, como no modelo. */
export function Mural({ l, h }: { l: Publico[]; h?: "h2" | "h3" }) {
  return <><div className="grid grid-cols-1 gap-14 lg:hidden sm:grid-cols-2 sm:gap-x-8">{l.map((b, i) => <Cartao key={b.id} b={b} i={i} n={i + 1} h={h} />)}</div><div className="hidden grid-cols-3 items-start gap-9 lg:grid">{[0, 1, 2].map((c) => <div key={c} className="grid gap-20" style={{ marginTop: [0, 44, 12][c] }}>{l.map((b, i) => i % 3 === c && <Cartao key={b.id} b={b} i={i} n={i + 1} h={h} />)}</div>)}</div></>;
}
/** Barrinha de dias. Dia sem medição fica cinza: não vira "no ar" por suposição. */
export function Dias({ m, n = 60 }: { m: Map<string, { bom: number; total: number }>; n?: number }) {
  const hoje = Date.now(), l = Array.from({ length: n }, (_, i) => new Date(hoje - (n - 1 - i) * 864e5 - 108e5).toISOString().slice(0, 10)), com = l.filter((d) => m.has(d)).length;
  return <div className="flex h-9 gap-[2px]" role="img" aria-label={com ? `${com} dias com medição nos últimos ${n}` : `Sem medição nos últimos ${n} dias`}>{l.map((d) => { const x = m.get(d), p = x ? x.bom / x.total : -1; return <i key={d} title={`${d.split("-").reverse().join("/")}: ${x ? `${(p * 100).toFixed(p === 1 ? 0 : 1).replace(".", ",")}% no ar` : "sem medição"}`} className="flex-1 rounded-[1px]" style={{ background: p < 0 ? "#2b2b2b" : p === 1 ? "#58d68d" : p > 0.95 ? "#ffc857" : "#ff7a6b" }} />; })}</div>;
}
