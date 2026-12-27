// Cadastra os bots de um JSON recebido pela entrada padrão. Quem já existe não muda, a não ser com --comandos (só a lista de comandos).
// Uso: docker exec -i plantao node scripts/semear.mjs < semente.json
import { pool, migrate } from "./_lib.mjs";
let t = ""; for await (const c of process.stdin) t += c; await migrate(); let n = 0;
for (const b of JSON.parse(t)) {
  const r = await pool.query(`insert into bots (usuario,nome,resumo,sobre,grupo,situacao,acesso,sistema,sistema_url,entrada,roda,fonte,nota,url_saude,comandos,conversa,publicado,destaque,ordem) values ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,true,$17,$18) on conflict (lower(usuario)) do nothing`,
    [b.usuario, b.nome, b.resumo, b.sobre, b.grupo, b.situacao, b.acesso, b.sistema, b.sistema_url, b.entrada, b.roda, b.fonte, b.nota, b.url_saude, JSON.stringify(b.comandos), JSON.stringify(b.conversa), b.destaque, b.ordem]);
  if (r.rowCount) n++; else if (process.argv.includes("--comandos")) await pool.query("update bots set comandos=$2 where lower(usuario)=lower($1)", [b.usuario, JSON.stringify(b.comandos)]);
}
console.log(`${n} bots novos`); await pool.end();
