import app from './app.js'

const PORTA = process.env.PORT || 3000

app.listen(PORTA, '0.0.0.0', () => {
  console.log('='.repeat(50))
  console.log(`🚀 Servidor rodando na porta ${PORTA}`)
  console.log(`📚 API: http://localhost:${PORTA}/api/v1/livros`)
  console.log('='.repeat(50))
})
