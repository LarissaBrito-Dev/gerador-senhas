export const TIPOS = [
  { id: 'maiusculas', rotulo: 'Letras maiúsculas (A-Z)', caracteres: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ' },
  { id: 'minusculas', rotulo: 'Letras minúsculas (a-z)', caracteres: 'abcdefghijklmnopqrstuvwxyz' },
  { id: 'numeros', rotulo: 'Números (0-9)', caracteres: '0123456789' },
  { id: 'simbolos', rotulo: 'Símbolos (!@#$...)', caracteres: '!@#$%&*()-_=+[]{};:,.?' },
]

export const MINIMO = 8
export const MAXIMO = 64

export function validar(tamanho, selecionados) {
  const erros = {}
  const numero = Number(tamanho)

  if (!Number.isInteger(numero) || numero < MINIMO || numero > MAXIMO) {
    erros.tamanho = `Informe um número inteiro de ${MINIMO} a ${MAXIMO}.`
  }
  if (selecionados.length === 0) {
    erros.tipos = 'Marque pelo menos um tipo de caractere.'
  }
  return erros
}

// Número aleatório seguro entre 0 e limite - 1, usando a Web Crypto API.
// Valores acima do maior múltiplo de "limite" são descartados para não favorecer nenhum resultado.
function sortear(limite) {
  const corte = Math.floor(2 ** 32 / limite) * limite
  const numeros = new Uint32Array(1)
  do {
    crypto.getRandomValues(numeros)
  } while (numeros[0] >= corte)
  return numeros[0] % limite
}

export function gerarSenha(tamanho, selecionados) {
  const grupos = TIPOS.filter((tipo) => selecionados.includes(tipo.id))
  const todos = grupos.map((grupo) => grupo.caracteres).join('')

  // Garante pelo menos um caractere de cada tipo marcado
  const senha = grupos.map((grupo) => grupo.caracteres[sortear(grupo.caracteres.length)])

  while (senha.length < tamanho) {
    senha.push(todos[sortear(todos.length)])
  }

  // Embaralha (Fisher-Yates) para os obrigatórios não ficarem sempre no início
  for (let i = senha.length - 1; i > 0; i--) {
    const j = sortear(i + 1)
    ;[senha[i], senha[j]] = [senha[j], senha[i]]
  }
  return senha.join('')
}

// Estimativa simples: bits = tamanho x log2(quantidade de caracteres possíveis)
export function avaliarForca(tamanho, selecionados) {
  const total = TIPOS.filter((tipo) => selecionados.includes(tipo.id)).reduce(
    (soma, tipo) => soma + tipo.caracteres.length,
    0,
  )
  const bits = tamanho * Math.log2(total)

  if (bits < 50) return { nivel: 'fraca', texto: 'Fraca', valor: 1 }
  if (bits < 75) return { nivel: 'media', texto: 'Média', valor: 2 }
  return { nivel: 'forte', texto: 'Forte', valor: 3 }
}
