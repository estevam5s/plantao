import "server-only";
/** Chamada à API do Telegram. O token nunca aparece em erro nem em registro. */
export class ErroTelegram extends Error { constructor(m: string, public codigo = 0) { super(m); } }
export async function telegram<T>(token: string, metodo: string, corpo?: object): Promise<T> {
  let r: Response;
  try { r = await fetch(`https://api.telegram.org/bot${token}/${metodo}`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(corpo ?? {}), signal: AbortSignal.timeout(10_000), cache: "no-store" }); }
  catch { throw new ErroTelegram("O Telegram não respondeu."); }
  const j = (await r.json().catch(() => null)) as { ok: boolean; result: T; description?: string } | null;
  if (!j?.ok) throw new ErroTelegram(r.status === 401 || r.status === 404 ? "O Telegram recusou o token." : `O Telegram respondeu: ${(j?.description ?? `erro ${r.status}`).slice(0, 120)}`, r.status);
  return j.result;
}
export const formatoToken = (t: string) => /^\d{8,12}:[\w-]{30,60}$/.test(t);
export type Webhook = { url: string; pending_update_count: number; last_error_date?: number; last_error_message?: string };
export type Comando = { command: string; description: string };
