import * as service from '../services/livros.service.js'

export async function listar(req, res, next) {
  try {
    const { page, limit, sort, ordem } = req.query
    const resultado = await service.listarTodos({ page, limit, sort, ordem })
    res.json(resultado)
  } catch (erro) { next(erro) }
}

export async function buscar(req, res, next) {
  try {
    const { id } = req.params
    const livro = await service.buscarPorId(id)
    if (!livro) {
      return res.status(404).json({
        type: 'Não Encontrado',
        message: 'Livro não encontrado',
        details: `ID: ${id}`
      })
    }
    res.json({ data: livro })
  } catch (erro) { next(erro) }
}

export async function criar(req, res, next) {
  try {
    const novoLivro = await service.criar(req.body)
    res.status(201).json({ data: novoLivro })
  } catch (erro) { next(erro) }
}

export async function atualizar(req, res, next) {
  try {
    const { id } = req.params
    const livro = await service.buscarPorId(id)
    if (!livro) {
      return res.status(404).json({
        type: 'Não Encontrado',
        message: 'Livro não encontrado',
        details: `ID: ${id}`
      })
    }
    const atualizado = await service.atualizar(id, req.body)
    res.json({ data: atualizado })
  } catch (erro) { next(erro) }
}

export async function excluir(req, res, next) {
  try {
    const { id } = req.params
    const livro = await service.buscarPorId(id)
    if (!livro) {
      return res.status(404).json({
        type: 'Não Encontrado',
        message: 'Livro não encontrado',
        details: `ID: ${id}`
      })
    }
    await service.remover(id)
    res.status(204).send()
  } catch (erro) { next(erro) }
}
