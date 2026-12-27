import { GRUPOS } from "@/lib/marca";
import { Campo, Enviar, Form, PageTitle, Pane } from "@/components/painel/ui";
import { novoBot } from "../acoes";
export const metadata = { title: "Novo bot" };
export default function Novo() { return <><PageTitle title="Novo bot" sub="O bot já precisa existir no Telegram, criado no @BotFather. Aqui ele nasce fora do site." /><Pane className="max-w-[680px]"><Form action={novoBot} className="grid gap-4 sm:grid-cols-2"><Campo rotulo="Usuário"><input name="usuario" className="cb-input font-mono" required placeholder="@meu_bot" maxLength={40} /></Campo><Campo rotulo="Nome"><input name="nome" className="cb-input" required maxLength={60} /></Campo><Campo rotulo="Turma" className="sm:col-span-2"><select name="grupo" className="cb-input">{GRUPOS.map((g) => <option key={g}>{g}</option>)}</select></Campo><div className="sm:col-span-2"><Enviar className="cb-btn cb-btn-ac">Criar</Enviar></div></Form></Pane></>; }
