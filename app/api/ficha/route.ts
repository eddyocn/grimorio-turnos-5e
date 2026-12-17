import { env } from "cloudflare:workers";
import type { D1Database } from "@cloudflare/workers-types";

const { DB } = env as unknown as { DB: D1Database };
const semCache = { "Cache-Control": "private, no-store" };
const idNovo = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
// Protege dados que uma aba de uma versão anterior não conhece.
const permiteEdicao = " AND (? = 1 OR COALESCE(json_array_length(dados, '$.multiclasse'), 0) = 0)" +
  " AND (? = 1 OR COALESCE(json_extract(dados, '$.edicao'), 0) != 2014)" +
  " AND (? = 1 OR COALESCE(json_array_length(dados, '$.diario'), 0) = 0)" +
  " AND (? = 1 OR json_type(dados, '$.livrosFicha') IS NOT 'array')" +
  " AND (? = 1 OR (COALESCE(json_array_length(dados, '$.inventario.itens'), 0) = 0" +
  " AND NOT EXISTS (SELECT 1 FROM json_each(dados, '$.inventario.moedas') WHERE value > 0)))" +
  " AND (? = 1 OR COALESCE(json_extract(dados, '$.inventario.versao'), 0) < 2)" +
  " AND (? = 1 OR json_type(dados, '$.raca') IS NOT 'object')";
type Linha = { id: string; revisao: string; dados: string };

function resposta(body: unknown, status = 200) {
  return Response.json(body, { status, headers: semCache });
}

export async function GET(request: Request) {
  const dono = request.headers.get("oai-authenticated-user-id");
  if (!dono) return resposta({ erro: "Entre na sua conta." }, 401);
  if (new URL(request.url).searchParams.get("lista") === "1") {
    const { results } = await DB.prepare(
      "SELECT 'principal' AS id, revisao, dados FROM fichas WHERE dono = ? UNION ALL SELECT id, revisao, dados FROM personagens WHERE dono = ?"
    ).bind(dono, dono).all<Linha>();
    return resposta({ personagens: results.map(({ id, revisao, dados }) => ({ id, revisao, ficha: JSON.parse(dados) })) });
  }
  const salvo = await DB.prepare("SELECT revisao, dados FROM fichas WHERE dono = ?").bind(dono)
    .first<{ revisao: string; dados: string }>();
  return resposta({ revisao: salvo?.revisao ?? null, ficha: salvo ? JSON.parse(salvo.dados) : null });
}

export async function PUT(request: Request) {
  return gravar(request);
}

export async function POST(request: Request) {
  return gravar(request);
}

async function gravar(request: Request) {
  const dono = request.headers.get("oai-authenticated-user-id");
  if (!dono) return resposta({ erro: "Entre na sua conta." }, 401);
  const id = new URL(request.url).searchParams.get("id") ?? "principal";
  const criando = request.method === "POST";
  if ((id !== "principal" && !idNovo.test(id)) || (criando && id === "principal")) return resposta({ erro: "Personagem inválido." }, 400);
  if (!request.headers.get("content-type")?.startsWith("application/json")) return resposta({ erro: "Formato inválido." }, 415);
  const texto = await request.text();
  if (texto.length > 1_048_576) return resposta({ erro: "Ficha muito grande." }, 413);
  let body;
  try { body = JSON.parse(texto); }
  catch { return resposta({ erro: "Ficha inválida." }, 400); }
  if (!body?.ficha || typeof body.ficha !== "object" || Array.isArray(body.ficha) ||
    (body.revisao !== null && typeof body.revisao !== "string")) {
    return resposta({ erro: "Ficha inválida." }, 400);
  }
  const revisao = crypto.randomUUID();
  const dados = JSON.stringify(body.ficha);
  const temMulticlasseNoFormato = Number(Array.isArray(body.ficha.multiclasse));
  const usaEdicao2014 = Number(body.ficha.edicao === 2014);
  const temDiarioNoFormato = Number(Array.isArray(body.ficha.diario));
  const temLivrosNoFormato = Number(body.ficha.livrosFicha === null || Array.isArray(body.ficha.livrosFicha));
  const inventario = body.ficha.inventario;
  const temInventarioNoFormato = Number(Array.isArray(inventario?.itens) &&
    typeof inventario.armaAtiva === "string" && inventario.moedas &&
    typeof inventario.moedas === "object" && !Array.isArray(inventario.moedas));
  const temEquipamentoAtual = Number(temInventarioNoFormato === 1 && inventario.versao === 2);
  const raca = body.ficha.raca;
  const temRacaNoFormato = Number(raca === null ||
    (typeof raca?.id === "string" && typeof raca.variante === "string"));
  if (id !== "principal") {
    if (criando && body.revisao === null) {
      const resultado = await DB.prepare("INSERT INTO personagens (dono, id, revisao, dados) VALUES (?, ?, ?, ?) ON CONFLICT(dono, id) DO NOTHING")
        .bind(dono, id, revisao, dados).run();
      if (resultado.meta.changes) return resposta({ revisao }, 201);
      const existente = await DB.prepare("SELECT revisao, dados FROM personagens WHERE dono = ? AND id = ?")
        .bind(dono, id).first<Linha>();
      if (existente?.dados === dados) return resposta({ revisao: existente.revisao });
    } else if (!criando && typeof body.revisao === "string") {
      const resultado = await DB.prepare("UPDATE personagens SET revisao = ?, dados = ? WHERE dono = ? AND id = ? AND revisao = ?" + permiteEdicao)
        .bind(revisao, dados, dono, id, body.revisao, temMulticlasseNoFormato, usaEdicao2014, temDiarioNoFormato, temLivrosNoFormato, temInventarioNoFormato, temEquipamentoAtual, temRacaNoFormato).run();
      if (resultado.meta.changes) return resposta({ revisao });
    }
    return resposta({ erro: "A ficha foi alterada em outro dispositivo." }, 409);
  }
  const gravacao = body.revisao === null
    ? DB.prepare("INSERT INTO fichas (dono, revisao, dados) VALUES (?, ?, ?) ON CONFLICT(dono) DO NOTHING")
      .bind(dono, revisao, dados)
    : DB.prepare("UPDATE fichas SET revisao = ?, dados = ? WHERE dono = ? AND revisao = ?" + permiteEdicao)
      .bind(revisao, dados, dono, body.revisao, temMulticlasseNoFormato, usaEdicao2014, temDiarioNoFormato, temLivrosNoFormato, temInventarioNoFormato, temEquipamentoAtual, temRacaNoFormato);
  const resultado = await gravacao.run();
  if (!resultado.meta.changes) return resposta({ erro: "A ficha foi alterada em outro dispositivo." }, 409);
  return resposta({ revisao });
}
