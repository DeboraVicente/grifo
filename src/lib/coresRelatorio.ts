/**
 * Cores das séries dos relatórios de Projeção e Evolução.
 * As mesmas cores valem para a linha do gráfico, a legenda e a coluna da tabela.
 *  - linha: cor do traço no gráfico (e do ponto no cabeçalho da tabela)
 *  - texto: versão mais escura para os números em fundo claro (contraste de leitura)
 */
export const CORES_SERIE = {
  receitas: { linha: '#27AE60', texto: '#1E8449' },
  despesas: { linha: '#E74C3C', texto: '#C0392B' },
  saldo: { linha: '#C8A45A', texto: '#8A6A2B' },
  guardado: { linha: '#3498DB', texto: '#21618C' },
} as const
