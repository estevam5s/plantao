import ChatSistema from "@/components/chat-sistema";
import { Cabeca, Pe } from "@/components/site/casca";
import { contar } from "@/lib/bots";
export const dynamic = "force-dynamic";
export default async function Site({ children }: { children: React.ReactNode }) {
  await contar("visita").catch(() => {});
  return <div className="site"><Cabeca /><main id="conteudo" tabIndex={-1} className="outline-none">{children}</main><Pe /><ChatSistema /></div>;
}
