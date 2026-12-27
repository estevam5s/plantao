import type { MetadataRoute } from "next";
import { LEGAL, LEGAL_ISO } from "@/lib/legal";
import { GRUPOS, URL_SITE } from "@/lib/marca";
import { publicos } from "@/lib/bots";
export const dynamic = "force-dynamic";
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const l = await publicos().catch(() => []);
  return [{ url: URL_SITE, priority: 1 }, ...["/bots", "/estado", "/como-funciona", "/sobre", "/contato"].map((p) => ({ url: URL_SITE + p, priority: 0.8 })), ...GRUPOS.filter((g) => l.some((b) => b.grupo === g)).map((g) => ({ url: `${URL_SITE}/bots?turma=${encodeURIComponent(g)}` })), ...l.map((b) => ({ url: `${URL_SITE}/bots/${b.usuario}`, lastModified: b.atualizado_em, priority: 0.9 })), ...["/legal", ...LEGAL.map((d) => `/legal/${d.slug}`)].map((p) => ({ url: URL_SITE + p, lastModified: LEGAL_ISO, priority: 0.3 }))];
}
