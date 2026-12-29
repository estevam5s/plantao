/** Documentos legais Plantão. Texto simples; [nome](endereço) vira link e `isto` vira código.
 *  Só descreve o que o sistema faz hoje: mudou o sistema, mude aqui. Revise com um advogado antes de vender o serviço. */
export type Secao = { h: string; p?: string[]; l?: string[] };
export type DocLegal = { slug: string; titulo: string; resumo: string; endereco?: string; secoes?: Secao[] };
export const LEGAL_DATA = "29 de dezembro de 2026";
export const LEGAL_ISO = "2026-12-26";
export const LEGAL: DocLegal[] = [
  {
    slug: "termos",
    titulo: "Termos de Uso",
    resumo: "O que você pode e não pode fazer, e o que esperar do sistema.",
    secoes: [
      {
        h: "1. O que é",
        p: [
          "O Plantão é o site dos bots de Telegram feitos por Estevam Souza. Ele mostra o que cada bot faz, os comandos e se está no ar. Não há cadastro. O painel é só do administrador.",
          "O Plantão é um projeto independente, sem ligação com o Telegram. Telegram é marca da Telegram FZ-LLC."
        ]
      },
      {
        h: "2. Quem pode usar",
        p: [
          "O site é aberto. Não existe cadastro para o público, e nenhuma compra é feita por aqui.",
          "Quem tem acesso responde pela própria senha ou código e avisa se desconfiar de uso por outra pessoa."
        ]
      },
      {
        h: "3. O que não pode",
        p: [
          "Tentar entrar sem autorização, testar senhas, derrubar o serviço ou procurar falhas sem combinar antes. Se achou uma falha, avise pelo formulário de contato.",
          "Criar um bot que se passe por um destes ou usar a marca do site para divulgar outro serviço."
        ]
      },
      {
        h: "4. Limites",
        p: [
          "A conversa com um bot acontece no Telegram e no sistema por trás dele, que tem termos próprios. Este site só apresenta os bots e mede se eles respondem. Não mande senha para bot nenhum.",
          "O sistema é oferecido como está. O responsável responde por danos causados por dolo ou culpa e nos casos em que a lei não permite afastar a responsabilidade, inclusive o Código de Defesa do Consumidor quando ele se aplicar."
        ]
      },
      {
        h: "5. Preço",
        p: [
          "Usar este site é gratuito. Um sistema ligado a um bot pode ter plano pago, com preço e regras no site dele."
        ]
      },
      {
        h: "6. Mudanças, lei e foro",
        p: [
          "Se estes termos mudarem, a data no topo da página muda junto.",
          "Vale a lei brasileira. O foro é o da comarca de Florianópolis, Santa Catarina, sem tirar do consumidor o direito de usar o foro da própria cidade."
        ]
      }
    ]
  },
  {
    slug: "privacidade",
    titulo: "Política de Privacidade",
    resumo: "Quais dados são tratados, para quê e com quem.",
    secoes: [
      {
        h: "1. Quem é responsável",
        p: [
          "O responsável pelo Plantão é Estevam Souza, desenvolvedor, pessoa física, no Brasil. Fale por aqui: [formulário de contato](/contato)."
        ]
      },
      {
        h: "2. Dados de quem visita o site",
        p: [
          "Contagem própria, sem cookie: só o total de páginas vistas por hora e por dia. Não há medidor de outra empresa, e nada identifica você.",
          "O servidor também registra IP, horário e endereço pedido, para segurança e para resolver defeitos.",
          "Conversa do chat: o que você escrever, os arquivos que mandar e o e-mail, se você deixar. Serve para responder e retomar o assunto, e fica no servidor de atendimento do responsável (Chatwoot, na Contabo). Não mande senha nem documento.",
          "Base legal: legítimo interesse (LGPD, art. 7º, IX)."
        ]
      },
      {
        h: "3. Dados do site e do painel",
        l: [
          "Conta do administrador: nome, e-mail e senha (só o resumo). Serve para entrar no painel. Base legal: execução do uso contratado e legítimo interesse.",
          "Sessões e tentativas de login: IP, navegador, e-mail digitado, data e hora. Serve para barrar invasão e cumprir o Marco Civil da Internet (Lei 12.965/2014, art. 15).",
          "Auditoria: o que foi feito, quando e de qual IP. Serve para investigar uso indevido.",
          "Visitas e cliques em abrir no Telegram: só o total por dia, sem identificar quem fez.",
          "Formulário de contato: nome, e-mail, assunto e mensagem. Serve para responder. Base legal: atender ao seu pedido (LGPD, art. 7º, V) e legítimo interesse. Fica guardado o texto que você escreveu; não mande senha nem documento.",
                    "Crianças e adolescentes: o site não é feito para menores de 18 anos e não pede dado deles. Se um menor escreveu pelo formulário, o responsável pode pedir a exclusão."
        ]
      },
      {
        h: "4. Com quem os dados passam",
        l: [
          "Contabo, empresa alemã: servidor onde o sistema roda, fora do Brasil (Europa).",
                    "Telegram: recebe a consulta do vigia sobre o estado dos bots, sem nenhum dado de visitante. Quando você abre um bot, a conversa passa a ser com o Telegram e vale a política dele."
        ],
        p: [
          "Nada é vendido, usado para anúncio ou usado para treinar inteligência artificial. Pode haver entrega por ordem judicial."
        ]
      },
      {
        h: "5. Fora do Brasil",
        p: [
          "Parte desses fornecedores fica fora do Brasil, e a transferência segue os contratos de tratamento de dados que cada um oferece (LGPD, arts. 33 a 36)."
        ]
      },
      {
        h: "6. Por quanto tempo",
        p: [
          "Os prazos estão na [Política de Retenção e Descarte](/legal/retencao)."
        ]
      },
      {
        h: "7. Seus direitos",
        p: [
          "Você pode pedir confirmação, acesso, correção, cópia ou eliminação dos seus dados, e se opor ao tratamento, pelo [formulário de contato](/contato). A resposta sai em até 15 dias. Se não ficar satisfeito, procure a [ANPD](https://www.gov.br/anpd)."
        ]
      }
    ]
  },
  {
    slug: "cookies",
    titulo: "Política de Cookies",
    resumo: "O que fica guardado no seu navegador.",
    secoes: [
      {
        h: "1. Visitando o site",
        p: [
          "As páginas públicas não gravam cookie. Por isso não há aviso pedindo permissão.",
          "Se você mandar mensagem no chat, o navegador guarda o código da conversa, para você continuar de onde parou. Sem mensagem, nada é guardado pelo chat.",
          "Contagem própria, sem cookie: só o total de páginas vistas por hora e por dia. Não há medidor de outra empresa, e nada identifica você."
        ]
      },
      {
        h: "2. Entrando no painel",
        l: [
          "`plantao_sessao`: mantém o administrador conectado por 12 horas.",
          "`plantao_sessao_etapa`: guarda a segunda etapa do login por 10 minutos."
        ],
        p: [
          "São cookies necessários: sem eles não dá para ficar conectado. Nenhum é de publicidade nem de outra empresa."
        ]
      },
      {
        h: "3. Como apagar",
        p: [
          "Limpe os dados do site nas configurações do navegador. Quem estiver conectado precisará entrar de novo."
        ]
      }
    ]
  },
  {
    slug: "lgpd",
    titulo: "LGPD: como cumprimos",
    resumo: "Como a Lei Geral de Proteção de Dados é seguida na prática.",
    secoes: [
      {
        h: "1. Papéis",
        p: [
          "O responsável pelo Plantão é Estevam Souza, desenvolvedor, pessoa física, no Brasil. Fale por aqui: [formulário de contato](/contato).",
          "Ele é o controlador dos dados de acesso, de visita e do formulário de contato."
        ]
      },
      {
        h: "2. Princípios na prática",
        l: [
          "Necessidade: download é contado por total do dia, sem identificar pessoa.",
          "Transparência: estas páginas dizem o que é tratado e onde fica.",
          "Segurança: medidas descritas na [Política de Segurança da Informação](/legal/seguranca-informacao).",
          "Prevenção: a medição de audiência foi feita sem cookie e sem guardar IP."
        ]
      },
      {
        h: "3. Bases legais usadas",
        l: [
          "Legítimo interesse: segurança, auditoria e medição de audiência.",
          "Obrigação legal: guarda dos registros de acesso (Marco Civil da Internet).",
          "Execução do uso: manter conectado quem tem acesso."
        ]
      },
      {
        h: "4. Fornecedores que tratam dados",
        l: [
          "Contabo, empresa alemã: servidor onde o sistema roda, fora do Brasil (Europa).",
                    "Telegram: recebe a consulta do vigia sobre o estado dos bots, sem nenhum dado de visitante. Quando você abre um bot, a conversa passa a ser com o Telegram e vale a política dele."
        ]
      },
      {
        h: "5. Encarregado e pedidos",
        p: [
          "Estevam Souza recebe os pedidos sobre dados pessoais pelo [formulário de contato](/contato). Diga qual sistema e qual pedido; não mande senha nem documento na primeira mensagem.",
          "A resposta sai em até 15 dias."
        ]
      },
      {
        h: "6. Incidente",
        p: [
          "Se um incidente puder causar risco ou dano relevante, a ANPD e as pessoas afetadas são avisadas em até 3 dias úteis, como pede a Resolução CD/ANPD nº 15/2024."
        ]
      }
    ]
  },
  {
    slug: "licenca",
    titulo: "Licença de Uso do Software",
    resumo: "O que a licença permite.",
    secoes: [
      {
        h: "1. O site",
        p: [
          "O código do site, a marca e as telas são de Estevam Souza, com todos os direitos reservados (Leis 9.609/1998 e 9.610/1998). Usar o site não transfere nenhum desses direitos."
        ]
      },
      {
        h: "2. Os bots",
        p: [
          "Os textos, o desenho e a marca deste site são de Estevam Souza. É essa licença que diz se você pode copiar, mudar ou redistribuir.",
          "Você pode conversar com os bots abertos e indicar o endereço deles. O código de cada um segue a licença do sistema de origem."
        ]
      },
      {
        h: "3. Programas de terceiros",
        p: [
          "O site usa programas de código aberto, como Next.js, React, PostgreSQL, Tailwind CSS e as fontes Plus Jakarta Sans e Geist, cada um com a própria licença."
        ]
      },
      {
        h: "4. Sem garantia",
        p: [
          "Os bots são oferecidos como estão, nos limites da lei."
        ]
      }
    ]
  },
  {
    slug: "dados",
    titulo: "Acordo de Tratamento de Dados",
    resumo: "Regras para quando o sistema tratar dados em nome de outra pessoa ou empresa.",
    secoes: [
      {
        h: "1. Quando vale",
        p: [
          "Hoje o site não trata dados em nome de terceiros. Este acordo passa a valer se outra pessoa ou empresa publicar bots por ele."
        ]
      },
      {
        h: "2. Papéis",
        p: [
          "O cliente é o controlador: decide quais dados entram e por quê. Estevam Souza é o operador: trata os dados só para prestar o serviço e seguindo as instruções do cliente (LGPD, art. 39)."
        ]
      },
      {
        h: "3. Obrigações do operador",
        l: [
          "Usar os dados só para a finalidade combinada.",
          "Manter sigilo e dar acesso só a quem precisa.",
          "Aplicar as medidas da [Política de Segurança da Informação](/legal/seguranca-informacao).",
          "Avisar o cliente em até 48 horas depois de confirmar um incidente com os dados dele.",
          "Ajudar o cliente a responder pedidos de titulares e da ANPD."
        ]
      },
      {
        h: "4. Suboperadores",
        l: [
          "Contabo, empresa alemã: servidor onde o sistema roda, fora do Brasil (Europa).",
                    "Telegram: recebe a consulta do vigia sobre o estado dos bots, sem nenhum dado de visitante. Quando você abre um bot, a conversa passa a ser com o Telegram e vale a política dele."
        ],
        p: [
          "Um fornecedor novo é informado nesta página antes de começar a tratar dados do cliente."
        ]
      },
      {
        h: "5. Obrigações do cliente",
        p: [
          "Ter base legal para os dados, informar as pessoas e não enviar dado sensível que o serviço não peça."
        ]
      },
      {
        h: "6. Fim do serviço",
        p: [
          "Os dados do cliente são devolvidos ou apagados em até 30 dias, salvo o que a lei mandar guardar."
        ]
      }
    ]
  },
  {
    slug: "retencao",
    titulo: "Política de Retenção e Descarte de Dados",
    resumo: "Por quanto tempo cada dado fica e como é apagado.",
    secoes: [
      {
        h: "1. Prazos",
        l: [
          "Mensagens do chat: até serem apagadas pelo responsável ou a pedido.",
          "Mensagens do formulário de contato: 12 meses, ou antes se você pedir.",
          "Sessões e tentativas de login: 6 meses.",
          "Auditoria do painel: 12 meses.",
          "Movimento por hora: 30 dias.",
          "Medições do estado dos bots: 90 dias. Não têm dado pessoal.",
          "Totais por dia: enquanto o bot estiver no site."
        ]
      },
      {
        h: "2. Como é apagado",
        p: [
          "Uma limpeza roda todo dia e apaga o que passou do prazo. O resto é apagado do banco pelo responsável, por limpeza manual ou a pedido do titular."
        ]
      },
      {
        h: "3. Cópias de segurança",
        p: [
          "Um dado apagado pode continuar em uma cópia de segurança até ela ser substituída. Se a cópia for restaurada, a exclusão é refeita."
        ]
      },
      {
        h: "4. Quando não apagamos na hora",
        p: [
          "Quando a lei manda guardar (registros de acesso, por 6 meses) ou quando o dado é prova em uma disputa."
        ]
      },
      {
        h: "5. Como pedir",
        p: [
          "Pelo [formulário de contato](/contato), com resposta em até 15 dias."
        ]
      }
    ]
  },
  {
    slug: "sla",
    titulo: "Acordo de Nível de Serviço (SLA)",
    resumo: "O que esperar de disponibilidade e atendimento.",
    secoes: [
      {
        h: "1. O que este acordo cobre",
        p: [
          "O site e o painel do Plantão. Como é gratuito, não existe porcentagem de disponibilidade prometida nem crédito por parada."
        ]
      },
      {
        h: "2. Objetivo",
        p: [
          "Manter no ar o dia todo e corrigir parada assim que ela for vista. É um objetivo, não uma garantia."
        ]
      },
      {
        h: "3. Atendimento",
        l: [
          "Falha de segurança ou suspeita de vazamento: tratada antes de tudo.",
          "Sistema fora do ar: correção no mesmo dia, sempre que possível.",
          "Defeito que não impede o uso e sugestão: sem prazo fixo."
        ],
        p: [
          "Canal: [formulário de contato](/contato)."
        ]
      },
      {
        h: "4. Manutenção",
        p: [
          "Uma atualização pode deixar o sistema fora do ar por alguns segundos, sem aviso."
        ]
      },
      {
        h: "5. Fora deste acordo",
        p: [
          "Internet de quem acessa e parada de fornecedores: Contabo e Telegram."
        ]
      },
      {
        h: "6. Prazos contratados",
        p: [
          "Quem precisar de prazo garantido precisa de um contrato próprio, por escrito."
        ]
      }
    ]
  },
  {
    slug: "seguranca-informacao",
    titulo: "Política de Segurança da Informação",
    resumo: "Como o sistema e os dados são protegidos.",
    secoes: [
      {
        h: "1. Objetivo",
        p: [
          "Proteger a confidencialidade, a integridade e a disponibilidade das informações, com medidas proporcionais ao risco de cada dado."
        ]
      },
      {
        h: "2. Medidas em vigor",
        l: [
          "Senha guardada só como resumo (scrypt), nunca em texto. Bloqueio depois de 5 erros por e-mail ou 20 por IP em 15 minutos.",
          "Segunda etapa com chave de segurança, biometria, aplicativo autenticador ou código de recuperação, quando o administrador liga.",
          "Sessão de 12 horas em cookie que o JavaScript não lê, com lista de sessões abertas e encerramento à distância.",
          "HTTPS em todos os endereços, HSTS e política de conteúdo (CSP) que recusa origens desconhecidas e impede abrir o painel em moldura.",
          "Registro de auditoria com ação, alvo, data e IP. Banco sem porta aberta para a internet.",
          "O token de cada bot, quando cadastrado, fica cifrado com AES-256-GCM, não volta a aparecer no painel e não entra em registro.",
          "O vigia só pergunta ao Telegram o tamanho da fila e o último erro. Ele não lê mensagens nem muda para onde elas vão."
        ]
      },
      {
        h: "3. Acesso",
        p: [
          "Cada pessoa tem só o acesso de que precisa. Entrada no servidor apenas por chave, sem senha.",
          "Senhas e chaves não ficam no código nem no navegador."
        ]
      },
      {
        h: "4. Mudanças no sistema",
        p: [
          "O código fica em repositório com histórico. A versão anterior é mantida para voltar atrás se uma atualização falhar."
        ]
      },
      {
        h: "5. Incidentes",
        l: [
          "Conter: tirar o acesso e trocar as chaves afetadas.",
          "Investigar pelos registros disponíveis.",
          "Corrigir e registrar a causa.",
          "Avisar a ANPD e as pessoas afetadas quando houver risco ou dano relevante."
        ]
      },
      {
        h: "6. Achou uma falha?",
        p: [
          "Avise pelo [formulário de contato](/contato), sem publicar antes. Não acesse dados de outras pessoas nem derrube o serviço para provar."
        ]
      },
      {
        h: "7. Revisão",
        p: [
          "Esta política é revista uma vez por ano e depois de qualquer incidente relevante."
        ]
      }
    ]
  }
];
export const enderecoLegal = (d: DocLegal) => d.endereco ?? `/legal/${d.slug}`;
export const docLegal = (slug: string) => LEGAL.find((d) => d.slug === slug && d.secoes);
