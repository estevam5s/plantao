export async function register() {
  if (process.env.NEXT_RUNTIME !== "nodejs" || !process.env.DATABASE_URL) return;
  const { migrate, q } = await import("./lib/db");
  try { await migrate(); } catch (e) { console.error("[plantao] migração falhou", e); return; }
  // Descarte prometido em /legal/retencao
  const limpar = () => Promise.all([
    q("delete from mensagens where em < now() - interval '12 months'"), q("delete from login_attempts where at < now() - interval '6 months'"), q("delete from audit_log where at < now() - interval '12 months'"),
    q("delete from sessions where expires_at < now() - interval '6 months'"), q("delete from horas where hora < now() - interval '30 days'"), q("delete from checagens where em < now() - interval '90 days'"),
  ]).catch((e) => console.error("[plantao] limpeza", e));
  setTimeout(limpar, 60_000).unref(); setInterval(limpar, 86_400_000).unref();
  if (process.env.VIGIA === "0") return;
  const { ronda } = await import("./lib/vigia"), gira = () => ronda().catch((e) => console.error("[plantao] ronda", e.message));
  setTimeout(gira, 20_000).unref(); setInterval(gira, 300_000).unref();
}
