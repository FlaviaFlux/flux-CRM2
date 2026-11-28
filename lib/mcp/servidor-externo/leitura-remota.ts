/**
 * Quais ferramentas do turno são LEITURA de um servidor MCP externo (#2147).
 *
 * A prévia (teste do agente e rascunho do modo assistido, `preview.ts`) só
 * reconhece o catálogo compilado; a remota chega com o nome que o servidor
 * anuncia. Decidir pelo NOME — ou só pela marca `mcp_externo:leitura:<nome>`
 * do `tool_ids` — deixaria passar uma remota que o servidor não declarou
 * `readOnlyHint`, ou uma ferramenta nativa com o mesmo nome. Por isso a marca
 * vai no OBJETO que `pickToolsFromMcp` montou, e só quando a definição saiu com
 * `category: "read"` (as duas metades de `lib/mcp/tools/externo.ts` — a marca
 * do administrador E `declarouSomenteLeitura`, de `./chamada.ts`).
 *
 * A marca é por IDENTIDADE: uma cópia do objeto (`{ ...ferramenta }`) não está
 * no conjunto e continua recusada, e a política só a consulta quando o nome não
 * existe no catálogo nativo (`!catalog`). #4317 usa o mesmo contrato no laço dos
 * servidores MCP do PRÓPRIO agente (migration 9095).
 */
const leituras = new WeakSet<object>();

export function marcarLeituraRemota<T extends object>(ferramenta: T): T {
  leituras.add(ferramenta);
  return ferramenta;
}

export function ehLeituraRemota(ferramenta: unknown): boolean {
  return typeof ferramenta === "object" && ferramenta !== null && leituras.has(ferramenta);
}

/**
 * ESCRITA remota LIBERADA pelo administrador (#4445) — a mesma marca por
 * identidade, para a prévia.
 *
 * A prévia nunca EXECUTA escrita: ela registra uma proposta (como faz com as
 * nativas) e devolve "nada foi executado". Sem esta marca, uma escrita remota
 * que o administrador liberou em "Ferramentas de escrita liberadas" caía em
 * `unknown_preview_tool` no Testar, e o agente concluía que não conseguia
 * reservar e passava para a pessoa — o oposto do que a produção faz.
 *
 * A marca só entra quando a definição saiu com `remotoExterno.escritaLiberada`
 * verdadeiro (nome liberado POR conexão, sem curinga). Escrita NÃO liberada, ou
 * cópia do objeto, continua recusada.
 */
const escritasLiberadas = new WeakSet<object>();

export function marcarEscritaRemotaLiberada<T extends object>(ferramenta: T): T {
  escritasLiberadas.add(ferramenta);
  return ferramenta;
}

export function ehEscritaRemotaLiberada(ferramenta: unknown): boolean {
  return typeof ferramenta === "object" && ferramenta !== null && escritasLiberadas.has(ferramenta);
}
