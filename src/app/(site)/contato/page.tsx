import type { Metadata } from "next";
import { Titulo } from "@/components/site/casca";
import { Formulario } from "./formulario";
export const metadata: Metadata = { title: "Contato", description: "Peça um bot, avise de um problema ou de uma falha de segurança, ou faça um pedido sobre os seus dados.", alternates: { canonical: "/contato" } };
export default async function Contato({ searchParams }: { searchParams: Promise<{ assunto?: string; bot?: string }> }) {
  const p = await searchParams, b = typeof p.bot === "string" && /^\w{4,32}$/.test(p.bot) ? p.bot : "";
  return <><Titulo t="Contato" s={<p>Aqui quem responde é uma pessoa, por e-mail.</p>} /><section className="py-16 lg:py-24"><div className="caixa max-w-[900px]"><Formulario assunto={typeof p.assunto === "string" ? p.assunto : ""} bot={b} /></div></section></>;
}
