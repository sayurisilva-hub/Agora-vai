import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const ARQUIVO = path.join(__dirname, '../../data/livros.json')

function lerArquivo() {
  const dados = fs.readFileSync(ARQUIVO, 'utf-8')
  return JSON.parse(dados)
}

function salvarArquivo(dados) {
  fs.writeFileSync(ARQUIVO, JSON.stringify(dados, null, 2))
}

function gerarId(livros) {
  const maxId = livros.reduce((max, l) => (parseInt(l.id) > max ? parseInt(l.id) : max), 0)
  return String(maxId + 1)
}

export async function listarTodos({ page = 1, limit = 10, sort = 'createdAt', ordem = 'desc' }) {
  let livros = lerArquivo().filter(l => !l.deletedAt)
  
  livros.sort((a, b) => {
    if (ordem === 'asc') return a[sort] > b[sort] ? 1 : -1
    return a[sort] < b[sort] ? 1 : -1
  })

  page = Number(page)
  limit = Number(limit)
  const inicio = (page - 1) * limit
  const fim = inicio + limit
  const paginados = livros.slice(inicio, fim)

  return {
    data: paginados,
    meta: { total: livros.length, page, limit, totalPages: Math.ceil(livros.length / limit) || 1 }
  }
}

export async function buscarPorId(id) {
  return lerArquivo().find(l => l.id === id && !l.deletedAt)
}

export async function criar(dados) {
  const livros = lerArquivo()
  const agora = new Date().toISOString()
  const novo = {
    id: gerarId(livros),
    ...dados,
    createdAt: agora,
    updatedAt: agora,
    deletedAt: null
  }
  livros.push(novo)
  salvarArquivo(livros)
  return novo
}

export async function atualizar(id, dados) {
  const livros = lerArquivo()
  const indice = livros.findIndex(l => l.id === id)
  if (indice === -1) return null
  livros[indice] = { ...livros[indice], ...dados, updatedAt: new Date().toISOString() }
  salvarArquivo(livros)
  return livros[indice]
}

export async function remover(id) {
  const livros = lerArquivo()
  const indice = livros.findIndex(l => l.id === id && !l.deletedAt)
  if (indice === -1) return null
  livros[indice].deletedAt = new Date().toISOString()
  salvarArquivo(livros)
  return livros[indice]
}
