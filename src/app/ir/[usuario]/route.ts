import { contar, publico } from "@/lib/bots";
import { dentroDoLimite } from "@/lib/limite";
/** Conta o clique (só o total) e manda para o Telegram. */
export async function GET(r: Request, { params }: { params: Promise<{ usuario: string }> }) {
  const b = await publico((await params).usuario); if (!b) return new Response("Bot não encontrado.\n", { status: 404 });
  if (dentroDoLimite(`ir:${r.headers.get("x-forwarded-for")?.split(",")[0]}:${b.id}`, 1, 3600)) await contar("abrir", b.id).catch(() => {});
  return new Response(null, { status: 302, headers: { location: `https://t.me/${b.usuario}`, "cache-control": "no-store", "x-robots-tag": "noindex" } });
}
