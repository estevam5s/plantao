import type { Metadata } from "next";
import { requireAdmin } from "@/lib/auth";
import { one, q } from "@/lib/db";
import { Shell } from "@/components/painel/shell";
import { JanelaConfirmar } from "@/components/seguranca/confirmar";
export const metadata: Metadata = { title: { default: "Painel", template: "%s | Painel Plantão" }, robots: { index: false } };
export const dynamic = "force-dynamic";
export default async function PainelLayout({ children }: { children: React.ReactNode }) {
  const a = await requireAdmin(), [m, s, k] = await Promise.all([one<{ n: number }>("select count(*)::int n from mensagens where not lida"), q<{ id: number; titulo: string; slug: string }>("select id, nome titulo, '@'||usuario slug from bots order by nome"), one<{ n: number }>("select count(*)::int n from bots where estado='fora' and situacao<>'parado'")]);
  return <Shell admin={{ name: a.name, email: a.email }} avisos={{ "/painel/mensagens": m?.n ?? 0, "/painel/estado": k?.n ?? 0 }} itens={s.map((x) => ({ nome: x.titulo, sub: x.slug, href: `/painel/bots/${x.id}` }))}>{children}<JanelaConfirmar /></Shell>;
}
