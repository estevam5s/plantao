-- Plantão: bots, checagens, quedas, contagens e mensagens. Idempotente: roda a cada início.
create table if not exists bots (
  id serial primary key, usuario text not null check (usuario ~ '^[A-Za-z][A-Za-z0-9_]{3,31}$'),
  nome text not null, resumo text not null default '', sobre text not null default '', grupo text not null default 'Outros',
  situacao text not null default 'ar' check (situacao in ('ar','mac','parado')),
  acesso text not null default 'dono' check (acesso in ('aberto','conta','dono')),
  sistema text, sistema_url text, entrada text not null default 'webhook' check (entrada in ('webhook','consulta','nenhuma')),
  -- só no painel: onde roda por dentro, de onde vem o código e recados
  roda text not null default '', fonte text not null default '', nota text not null default '',
  url_saude text, token_cifrado text, token_em timestamptz,
  comandos jsonb not null default '[]', conversa jsonb not null default '[]',
  publicado boolean not null default false, destaque boolean not null default false, ordem int not null default 100,
  estado text not null default 'sem' check (estado in ('ok','alerta','fora','sem')), estado_texto text not null default '', estado_desde timestamptz, visto_em timestamptz, falhas int not null default 0,
  criado_em timestamptz not null default now(), atualizado_em timestamptz not null default now()
);
create unique index if not exists bots_usuario on bots (lower(usuario));
create table if not exists checagens (id bigserial primary key, bot_id int not null references bots(id) on delete cascade, em timestamptz not null default now(), estado text not null, ms int, fila int, texto text not null default '');
create index if not exists checagens_bot on checagens (bot_id, em desc);
create index if not exists checagens_em on checagens (em);
create table if not exists quedas (id serial primary key, bot_id int not null references bots(id) on delete cascade, inicio timestamptz not null default now(), fim timestamptz, motivo text not null default '', recado text not null default '');
create unique index if not exists quedas_aberta on quedas (bot_id) where fim is null;
-- Só totais: nunca quem viu ou abriu. bot_id 0 é o site inteiro.
create table if not exists contagens (dia date not null, bot_id int not null, tipo text not null, n int not null default 0, primary key (dia, bot_id, tipo));
create table if not exists horas (hora timestamptz primary key, n int not null default 0);
create table if not exists mensagens (
  id serial primary key, nome text not null, email text not null, assunto text not null, texto text not null,
  lida boolean not null default false, em timestamptz not null default now()
);
create table if not exists ajustes (chave text primary key, valor jsonb not null, em timestamptz not null default now());
