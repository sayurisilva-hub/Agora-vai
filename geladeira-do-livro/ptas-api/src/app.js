import express from 'express'
import cors from 'cors'
import livrosRoutes from './routes/livros.routes.js'
import erroMiddleware from './middleware/erro.middleware.js'

const app = express()

app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type']
}))

app.use(express.json())

app.use('/api/v1/livros', livrosRoutes)

app.use(erroMiddleware)

export default app  
