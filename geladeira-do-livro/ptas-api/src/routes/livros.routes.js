import { Router } from 'express'
import * as controller from '../controllers/livros.controller.js'
import { validar } from '../middleware/validacao.middleware.js'
import { LivroSchema, LivroAtualizarSchema } from '../dtos/livro.dto.js'

const router = Router()

router.get('/', controller.listar)
router.get('/:id', controller.buscar)
router.post('/', validar(LivroSchema), controller.criar)
router.put('/:id', validar(LivroSchema), controller.atualizar)
router.patch('/:id', validar(LivroAtualizarSchema), controller.atualizar)
router.delete('/:id', controller.excluir)

export default router
