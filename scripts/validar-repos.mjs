// Valida data/repositorios.json contra data/schema-repositorios.json.
// Sem dependencias: cobre o que o schema declara (campos obrigatorios, enums,
// padroes, tamanhos de lista, tipos) e a unicidade de id e repo.
import { readFileSync } from "node:fs";

const schema = JSON.parse(readFileSync(new URL("../data/schema-repositorios.json", import.meta.url), "utf8"));
const dados = JSON.parse(readFileSync(new URL("../data/repositorios.json", import.meta.url), "utf8"));

const erros = [];
const tipoDe = (v) => (v === null ? "null" : Array.isArray(v) ? "array" : Number.isInteger(v) ? "integer" : typeof v);

function checar(valor, regra, caminho) {
  const tipos = [].concat(regra.type ?? []);
  if (tipos.length) {
    const t = tipoDe(valor);
    const ok = tipos.some((x) => x === t || (x === "number" && t === "integer"));
    if (!ok) return void erros.push(`${caminho}: esperado ${tipos.join("|")}, veio ${t}`);
  }
  if (valor === null) return;
  if (regra.enum && !regra.enum.includes(valor)) erros.push(`${caminho}: "${valor}" fora de [${regra.enum.join(", ")}]`);
  if (regra.pattern && typeof valor === "string" && !new RegExp(regra.pattern).test(valor)) erros.push(`${caminho}: "${valor}" nao casa com ${regra.pattern}`);
  if (regra.format === "date" && typeof valor === "string" && !/^\d{4}-\d{2}-\d{2}$/.test(valor)) erros.push(`${caminho}: data invalida "${valor}"`);
  if (regra.minimum !== undefined && typeof valor === "number" && valor < regra.minimum) erros.push(`${caminho}: menor que ${regra.minimum}`);
  if (Array.isArray(valor)) {
    if (regra.minItems !== undefined && valor.length < regra.minItems) erros.push(`${caminho}: minimo ${regra.minItems} itens`);
    if (regra.maxItems !== undefined && valor.length > regra.maxItems) erros.push(`${caminho}: maximo ${regra.maxItems} itens`);
    if (regra.items) valor.forEach((v, i) => checar(v, regra.items, `${caminho}[${i}]`));
  } else if (typeof valor === "object" && regra.properties) {
    for (const k of regra.required ?? []) if (!(k in valor)) erros.push(`${caminho}.${k}: obrigatorio`);
    for (const [k, v] of Object.entries(valor)) {
      if (!(k in regra.properties)) erros.push(`${caminho}.${k}: campo nao previsto`);
      else checar(v, regra.properties[k], `${caminho}.${k}`);
    }
  }
}

if (!Array.isArray(dados)) erros.push("repositorios.json precisa ser um array");
else {
  const ids = new Set(), repos = new Set();
  dados.forEach((e, i) => {
    checar(e, schema, `[${i}]`);
    if (ids.has(e.id)) erros.push(`[${i}].id: duplicado "${e.id}"`);
    ids.add(e.id);
    const chave = String(e.repo).toLowerCase();
    if (repos.has(chave)) erros.push(`[${i}].repo: duplicado "${e.repo}"`);
    repos.add(chave);
    if (e.url && e.repo && e.url.toLowerCase() !== `https://github.com/${e.repo}`.toLowerCase()) erros.push(`[${i}].url: nao corresponde a repo "${e.repo}"`);
    if (["copiar-codigo", "dependencia"].includes(e.uso) && !e.licenca) erros.push(`[${i}].uso: "${e.uso}" exige licenca conhecida`);
  });
}

// O exemplo do proprio schema tambem precisa passar.
(schema.examples ?? []).forEach((e, i) => checar(e, schema, `examples[${i}]`));

if (erros.length) {
  console.error(erros.join("\n"));
  process.exit(1);
}
console.log(`ok: ${dados.length} repositorio(s) valido(s)`);
