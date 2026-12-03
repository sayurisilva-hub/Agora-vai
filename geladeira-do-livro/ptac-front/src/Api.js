const BASE_URL = 'http://localhost:3000/api/v1/livros'

async function requisitar(url, opcoes = {}) {
  const resposta = await fetch(url, {
    headers: { 'Content-Type': 'application/json', ...opcoes.headers },
    ...opcoes
  })

  if (!resposta.ok) {
    const erro = await resposta.json()
    throw new Error(erro.message || 'Erro na requisição')
  }

  return resposta.json()
}

export async function listarLivros(pagina = 1, limite = 10) {
  return requisitar(`${BASE_URL}?page=${pagina}&limit=${limite}`)
}

export async function cadastrarLivro(dados) {
  return requisitar(BASE_URL, {
    method: 'POST',
    body: JSON.stringify(dados)
  })
}

export async function atualizarLivro(id, dados) {
  return requisitar(`${BASE_URL}/${id}`, {
    method: 'PUT',
    body: JSON.stringify(dados)
  })
}

export async function excluirLivro(id) {
  await requisitar(`${BASE_URL}/${id}`, { method: 'DELETE' })
}
