<p align="center"><img src="public/brand/logo.svg" width="96" alt="Plantão"></p>

# Plantão

Site dos bots de Telegram de Estevam Souza: o que cada um faz, os comandos, uma conversa de exemplo e o estado, medido a cada cinco minutos. Com painel para cuidar de tudo.

No ar: https://plantao.77-216-203-35.sslip.io

## O que faz

| Parte | O que tem |
|---|---|
| Site | `/bots` com busca, turma e acesso, página de cada bot, `/estado` com 60 dias e quedas, `/como-funciona`, contato e nove documentos em `/legal` |
| Painel `/painel` | visão geral, bots (um a um e em lote), vigia, números, mensagens, segurança (chave física, biometria, autenticador), ajustes |
| Público por máquina | `/api/estado` (JSON) e `/ir/<usuario>` (conta o clique e abre o Telegram) |

## O vigia

Roda dentro do próprio servidor (`src/lib/vigia.ts`). Abre o endereço de saúde do sistema e, se o token estiver guardado, pergunta ao Telegram o tamanho da fila e o último erro (`getWebhookInfo`). Não lê mensagens e não muda o webhook. Duas falhas seguidas viram queda. Bot sem token e sem endereço aparece como "sem medição", nunca como "no ar". Em Ajustes dá para escolher um bot que avisa das quedas.

O token é cifrado com AES-256-GCM (`CRED_KEY`), conferido com `getMe` antes de guardar e não volta para a tela. Onde o bot roda, o código e os recados internos só aparecem no painel.

O PyTrack não tem endereço de saúde de propósito: a consulta de 5 em 5 minutos manteria o Render grátis acordado e gastaria as horas da conta. Com o token, ele é medido sem acordar o servidor.

## Como roda

Next.js 16 em um contêiner na VPS, banco `plantao` com usuário próprio no Postgres do Supabase. As tabelas (`sql/`) são criadas na partida. `.env` em `/opt/plantao/.env`: `DATABASE_URL`, `APP_URL`, `CRED_KEY`; `VIGIA=0` desliga o vigia.

```bash
npm install && npm run dev
deploy/deploy.sh
docker exec -i plantao node scripts/semear.mjs < semente.json      # só bots novos
docker exec -e ADMIN_EMAIL=... -e ADMIN_NAME=... -e ADMIN_PASSWORD=... plantao node scripts/criar-admin.mjs
docker exec -e ADMIN_EMAIL=... plantao node scripts/tirar-camadas.mjs
node testes/uso.mjs http://localhost:4502                          # uso completo, só em banco local
```

## Marca

O balão com rosto que já era dos bots: um olho é a barra que começa todo comando, o outro é o ponto. Aqui em brasa `#FD5B38` sobre `#0F0F0F`, com Plus Jakarta Sans. Geist no painel.

O código dos bots fica em [telegram-bots](https://github.com/estevam5s/telegram-bots) e nos sistemas de origem.
