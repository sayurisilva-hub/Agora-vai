function erroMiddleware(err, req, res, next) {
  console.error(err.stack)
  res.status(err.statusCode || 500).json({
    erro: err.message || 'Erro interno do servidor'
  })
}

export default erroMiddleware 
