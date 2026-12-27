import type { Metadata } from "next";
import Link from "next/link";
import { connection } from "next/server";
import { Cabeca, Pe } from "@/components/site/casca";
import { Conversa } from "@/components/site/pecas";
import { publicos } from "@/lib/bots";
export const metadata: Metadata = { title: "Página não encontrada", robots: { index: false, follow: false } };
export default async function NaoAchei() {
  await connection(); const l = await publicos().then((x) => x.slice(0, 3)).catch(() => []);
  return <div className="site"><Cabeca /><main id="conteudo" tabIndex={-1} className="outline-none"><section className="aurora grao overflow-hidden"><div className="caixa grid items-center gap-12 py-16 lg:grid-cols-2 lg:py-24"><div><p className="oco text-[clamp(120px,19vw,280px)] font-extrabold leading-[.9] tracking-[-.05em] [-webkit-text-stroke-color:rgb(255_255_255/.6)]" aria-hidden>404</p><h1 className="mt-5">Esse endereço não responde</h1><p className="mt-5 max-w-[520px] text-white/90">A página mudou, saiu do ar ou nunca existiu. Procure pelo nome do bot:</p><form role="search" action="/bots" className="mt-7 flex max-w-[560px] gap-3 max-sm:flex-col"><label htmlFor="q404" className="sr-only">Procurar bot</label><input id="q404" name="q" type="search" className="campo flex-1" placeholder="Nome ou comando" /><button className="bot">Procurar</button></form></div><div aria-hidden className="mx-auto w-full max-w-[400px] rounded-[30px] border-[7px] border-[#333] bg-[#0b0b0b] p-5 lg:rotate-3"><Conversa falas={[{ de: "eu", t: "/essa_pagina" }, { de: "bot", t: "Não conheço esse comando. Quer tentar um destes?", b: ["Todos os bots", "Estado agora", "Falar com alguém"] }]} /></div></div></section>
    <nav aria-label="Sugestões" className="caixa grid gap-5 py-16 sm:grid-cols-2 lg:grid-cols-3">{[...l.map((b) => [`/bots/${b.usuario}`, b.nome]), ["/bots", "Todos os bots"], ["/estado", "Estado agora"], ["/contato", "Avisar do erro"]].map(([h, t]) => <Link key={h} href={h} className="border border-linha p-6 text-[19px] font-semibold hover:border-brasa hover:text-brasa">{t}</Link>)}</nav></main><Pe /></div>;
}
