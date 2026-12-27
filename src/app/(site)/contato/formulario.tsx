"use client";
import { useActionState } from "react";
import Link from "next/link";
import { semReset } from "@/components/painel/ui";
import { ASSUNTOS } from "./assuntos";
import { mandar } from "./acao";
export function Formulario({ assunto, bot }: { assunto: string; bot: string }) {
  const [r, f, p] = useActionState(mandar, undefined);
  if (r?.ok) return <div role="status" className="bg-brasa p-10 text-tinta"><h2 className="!text-[28px]">Mensagem recebida</h2><p className="mt-3 text-[17px]">A resposta vai para o e-mail que você escreveu. Pedido sobre dados pessoais sai em até 15 dias.</p></div>;
  const l = "grid gap-2 text-[15px] font-medium";
  return <form action={f} onSubmit={semReset(f)} className="grid gap-6 border border-linha bg-carvao p-6 sm:grid-cols-2 sm:p-10">
    <label className={l}>Nome<input className="campo" name="nome" required minLength={2} maxLength={100} autoComplete="name" /></label><label className={l}>E-mail<input className="campo" name="email" type="email" required maxLength={160} autoComplete="email" /></label>
    <label className={`${l} sm:col-span-2`}>Assunto<select className="campo" name="assunto" defaultValue={ASSUNTOS.some(([k]) => k === assunto) ? assunto : "pedido"}>{ASSUNTOS.map(([k, n]) => <option key={k} value={k}>{n}</option>)}</select></label>
    <label className={`${l} sm:col-span-2`}>Mensagem<textarea className="campo" name="texto" rows={7} required minLength={10} maxLength={4000} defaultValue={bot ? `Bot: @${bot}\n` : ""} /></label>
    <div className="absolute -left-[9999px]" aria-hidden="true"><label>Não preencha<input name="site" tabIndex={-1} autoComplete="off" /></label></div>
    <label className="flex gap-3 text-[15px] sm:col-span-2"><input type="checkbox" name="aceite" required className="mt-1 size-5 shrink-0 accent-[#fd5b38]" /><span>Li a <Link href="/legal/privacidade" className="underline">Política de Privacidade</Link>. O nome e o e-mail servem só para responder e são apagados em 12 meses.</span></label>
    {r?.erro && <p role="alert" className="border-l-4 border-brasa bg-[#241512] p-4 sm:col-span-2">{r.erro}</p>}
    <button className="bot sm:col-span-2 sm:justify-self-start" disabled={p}>{p ? "Enviando" : "Enviar"}</button>
  </form>;
}
