import { z } from 'zod'

export const LivroSchema = z.object({
  titulo: z.string().min(3, 'Título deve ter pelo menos 3 caracteres'),
  autor: z.string().min(2, 'Autor deve ter pelo menos 2 caracteres'),
  categoria: z.string().min(2, 'Categoria deve ter pelo menos 2 caracteres')
})

export const LivroAtualizarSchema = LivroSchema.partial()
