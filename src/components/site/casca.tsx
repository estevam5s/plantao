import Link from "next/link";
import { Nome } from "@/components/marca";
import { LEGAL_LINKS } from "@/lib/legal-links";
import { GRUPOS } from "@/lib/marca";
import { ajustes } from "@/lib/bots";
import { MenuCelular, NavLinks, Topo } from "./menu";
export function Cabeca() {
  return <header className="sticky top-0 z-50 h-[70px] border-b border-white/10 bg-noite/80 backdrop-blur-md"><div className="caixa flex h-full items-center justify-between gap-6"><Link href="/" aria-label="Plantão, página inicial" className="text-[21px]"><Nome /></Link><nav aria-label="Principal" className="menu mr-auto ml-8 hidden items-center gap-10 lg:flex"><NavLinks /></nav><div className="flex h-full items-center gap-2 lg:border-l lg:border-white/10 lg:pl-7"><Link href="/bots?acesso=aberto" className="bot !min-h-[42px] max-sm:hidden">Conversar agora</Link><MenuCelular /></div></div></header>;
}
export async function Pe() {
  const a = await ajustes().catch(() => ({ faixa: ["O estado é medido"] })), v = Array.from({ length: Math.max(2, Math.ceil(8 / a.faixa.length)) }, () => a.faixa).flat();
  return <><div className="overflow-hidden border-y border-linha py-7"><p className="sr-only">{a.faixa.join(". ")}</p><div className="letreiro" aria-hidden="true">{[0, 1].map((k) => <div key={k} className="flex shrink-0">{v.map((f, i) => <span key={i} className={`flex items-center gap-8 pr-8 text-[clamp(26px,3.4vw,48px)] font-semibold tracking-[-.03em] whitespace-nowrap ${i % 2 ? "oco !text-transparent [-webkit-text-stroke-color:#8a8a8a]" : ""}`}>{f}<i className="size-2.5 rounded-full bg-brasa" /></span>)}</div>)}</div></div>
    <footer><div className="caixa grid gap-12 py-20 md:grid-cols-[1.4fr_1fr_1fr_1.2fr]"><div><Link href="/" className="text-[27px]" aria-label="Plantão, página inicial"><Nome /></Link><p className="mt-5 max-w-[330px] text-[15px] text-cinza">Os bots de Telegram de Estevam Souza, com o estado de cada um medido a cada cinco minutos. Projeto independente, sem ligação com o Telegram.</p></div>
      <Coluna t="Páginas" l={[["/bots", "Todos os bots"], ["/estado", "Estado agora"], ["/como-funciona", "Como funciona"], ["/sobre", "Sobre"], ["/contato", "Contato"], ["/login", "Entrar no painel"]]} /><Coluna t="Turmas" l={GRUPOS.filter((g) => g !== "Outros").map((g) => [`/bots?turma=${encodeURIComponent(g)}`, g])} /><Coluna t="Documentos" l={LEGAL_LINKS} /></div>
      <div className="caixa flex flex-wrap justify-between gap-3 border-t border-linha py-7 text-[14px] text-cinza"><p>© {new Date().getFullYear()} Estevam Souza</p><p>Telegram é marca da Telegram FZ-LLC.</p></div></footer><Topo /></>;
}
const Coluna = ({ t, l }: { t: string; l: readonly (readonly [string, string])[] }) => <nav aria-label={t}><h2 className="!text-[16px]">{t}</h2><ul className="mt-5 space-y-2.5 text-[15px] text-cinza">{l.map(([h, n]) => <li key={h}><Link href={h} prefetch={false} className="hover:text-brasa">{n}</Link></li>)}</ul></nav>;
export function Titulo({ t, s, trilha }: { t: string; s?: React.ReactNode; trilha?: [string, string][] }) {
  return <div className="aurora grao overflow-hidden"><div className="caixa py-16 lg:py-24">{trilha && <nav aria-label="Você está em" className="mb-6 flex flex-wrap gap-2 text-[14px]">{trilha.map(([h, n]) => <span key={h} className="flex gap-2"><Link href={h} className="underline-offset-4 hover:underline">{n}</Link><span aria-hidden>/</span></span>)}</nav>}<h1>{t}</h1>{s && <div className="mt-5 max-w-[720px] text-[clamp(17px,1.45vw,21px)] text-white/90">{s}</div>}</div></div>;
}
