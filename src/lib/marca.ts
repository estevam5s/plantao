export const MARCA = { id: "plantao", nome: "Plantão", curta: "Bots do Telegram", dono: "Estevam Souza", contato: "/contato" } as const;
export const URL_SITE = process.env.APP_URL || "https://plantao.77-216-203-35.sslip.io";
export const GRUPOS = ["Restaurante", "Estudo e trabalho", "Aparelhos e máquinas", "Servidor", "Assistentes", "Outros"] as const;
export const DESCRICAO_GRUPO: Record<string, string> = {
  "Restaurante": "Mesas, reservas, caixa e tarefas da equipe, sem sair da conversa.",
  "Estudo e trabalho": "Exercícios, sprints e números de sistemas usados todo dia.",
  "Aparelhos e máquinas": "Ar-condicionado, fita de luz e computadores que recebem ordem por mensagem.",
  "Servidor": "Processador, memória, banco, automações e repositórios, de onde você estiver.",
  "Assistentes": "Conversa com inteligência artificial, com memória e ferramentas.",
  "Outros": "O que não cabe nas outras turmas.",
};
export const ACESSO: Record<string, [string, string]> = { aberto: ["Aberto", "Qualquer pessoa pode começar uma conversa."], conta: ["Com conta", "Responde a quem tem conta no sistema e ligou o Telegram a ela."], dono: ["Só do dono", "Responde a uma pessoa só. Para as outras, fica calado."] };
export const ESTADO: Record<string, string> = { ok: "No ar", alerta: "Com atraso", fora: "Fora do ar", sem: "Sem medição", parado: "Parado" };
