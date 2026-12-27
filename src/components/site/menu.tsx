"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
export const ITENS: [string, string][] = [["/bots", "Bots"], ["/estado", "Estado"], ["/como-funciona", "Como funciona"], ["/sobre", "Sobre"], ["/contato", "Contato"]];
export function NavLinks({ aoClicar }: { aoClicar?: () => void }) { const p = usePathname(); return <>{ITENS.map(([h, n]) => <Link key={h} href={h} onClick={aoClicar} aria-current={p.startsWith(h) ? "page" : undefined}>{n}</Link>)}</>; }
export function MenuCelular() {
  const r = useRef<HTMLDialogElement>(null), p = usePathname();
  useEffect(() => { r.current?.close(); }, [p]);
  return <><button type="button" aria-label="Abrir menu" onClick={() => r.current?.showModal()} className="grid size-12 place-items-center lg:hidden"><svg viewBox="0 0 24 24" className="size-6" stroke="currentColor" strokeWidth="2.2" aria-hidden><path d="M3 7h18M3 13h18M9 19h12" /></svg></button>
    <dialog ref={r} aria-label="Menu" className="site aurora grao m-0 h-dvh max-h-none w-full max-w-none p-4 text-white"><div className="flex h-[52px] justify-end"><button type="button" aria-label="Fechar menu" onClick={() => r.current?.close()} className="grid size-12 place-items-center"><svg viewBox="0 0 24 24" className="size-6" stroke="currentColor" strokeWidth="2.2" aria-hidden><path d="M5 5l14 14M19 5 5 19" /></svg></button></div><nav aria-label="Menu do celular" className="mt-8 grid gap-5 text-[34px] font-semibold tracking-[-.03em]"><NavLinks aoClicar={() => r.current?.close()} /></nav><Link href="/login" className="bot mt-12 w-full" onClick={() => r.current?.close()}>Entrar no painel</Link></dialog></>;
}
export function Topo() {
  const [v, setV] = useState(false);
  useEffect(() => { const f = () => setV(scrollY > 900); f(); addEventListener("scroll", f, { passive: true }); return () => removeEventListener("scroll", f); }, []);
  return v ? <button type="button" onClick={() => scrollTo({ top: 0 })} aria-label="Voltar ao topo" className="fixed bottom-6 right-5 z-40 grid size-12 place-items-center rounded-full border border-[#5a5a5a] bg-noite text-white hover:border-brasa hover:text-brasa"><svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden><path d="m5 15 7-7 7 7" /></svg></button> : null;
}
