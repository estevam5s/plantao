import { publicos, situ } from "@/lib/bots";
import { ESTADO, URL_SITE } from "@/lib/marca";
export const dynamic = "force-dynamic";
/** Estado público, só leitura. */
export async function GET() { return Response.json({ bots: (await publicos()).map((b) => ({ usuario: b.usuario, nome: b.nome, turma: b.grupo, estado: situ(b), texto: ESTADO[situ(b)], desde: b.estado_desde, medido_em: b.visto_em, no_ar_30_dias: b.disponivel, pagina: `${URL_SITE}/bots/${b.usuario}` })) }, { headers: { "access-control-allow-origin": "*", "cache-control": "public, max-age=60" } }); }
