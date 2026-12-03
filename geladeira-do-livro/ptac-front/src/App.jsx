import { useState, useEffect } from 'react'
import { listarLivros, cadastrarLivro, atualizarLivro, excluirLivro } from './Api'
import './App.css'

function App() {
  const [livros, setLivros] = useState([])
  const [pagina, setPagina] = useState(1)
  const [meta, setMeta] = useState({})
  const [carregando, setCarregando] = useState(false)
  const [erro, setErro] = useState(null)
  const [form, setForm] = useState({ titulo: '', autor: '', categoria: '' })
  const [editando, setEditando] = useState(null)

  useEffect(() => {
    carregarLivros()
  }, [pagina])

  async function carregarLivros() {
    setCarregando(true)
    setErro(null)
    try {
      const resposta = await listarLivros(pagina)
      setLivros(resposta.data)
      setMeta(resposta.meta)
    } catch (err) {
      setErro('Não foi possível carregar os livros. Verifique se a API está rodando.')
      console.error(err)
    } finally {
      setCarregando(false)
    }
  }

  async function enviarFormulario(e) {
    e.preventDefault()
    setErro(null)
    try {
      if (editando) {
        await atualizarLivro(editando, form)
      } else {
        await cadastrarLivro(form)
      }
      setForm({ titulo: '', autor: '', categoria: '' })
      setEditando(null)
      carregarLivros()
    } catch (err) {
      setErro(err.message || 'Erro ao salvar livro')
    }
  }

  function editar(livro) {
    setEditando(livro.id)
    setForm({ titulo: livro.titulo, autor: livro.autor, categoria: livro.categoria })
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  async function removerLivro(id) {
    if (!window.confirm('Tem certeza que deseja remover este livro?')) return
    try {
      await excluirLivro(id)
      carregarLivros()
    } catch (err) {
      setErro('Erro ao excluir livro')
    }
  }

  return (
    <div className="container">
      <header>
        <h1> Geladeira do Livro e Afeto</h1>
        <p>Espalhando histórias, compartilhando afetos 💚</p>
      </header>

      {erro && <div className="erro">⚠️ {erro}</div>}

      <form onSubmit={enviarFormulario} className="formulario">
        <h2>{editando ? ' Editar Livro' : 'Cadastrar Novo Livro'}</h2>
        
        <div className="grupo-form">
          <label>Título:</label>
          <input
            type="text"
            placeholder="Digite o título do livro"
            value={form.titulo}
            onChange={(e) => setForm({ ...form, titulo: e.target.value })}
            required
          />
        </div>

        <div className="grupo-form">
          <label>Autor:</label>
          <input
            type="text"
            placeholder="Nome do autor"
            value={form.autor}
            onChange={(e) => setForm({ ...form, autor: e.target.value })}
            required
          />
        </div>

        <div className="grupo-form">
          <label>Categoria:</label>
          <input
            type="text"
            placeholder="Ex: Infantil, Romance, Clássico"
            value={form.categoria}
            onChange={(e) => setForm({ ...form, categoria: e.target.value })}
            required
          />
        </div>

        <div className="botoes">
          <button type="submit" className="btn-principal">
            {editando ? ' Salvar Alterações' : 'Cadastrar Livro'}
          </button>
          {editando && (
            <button
              type="button"
              className="btn-cancelar"
              onClick={() => {
                setEditando(null)
                setForm({ titulo: '', autor: '', categoria: '' })
              }}
            >
              Cancelar
            </button>
          )}
        </div>
      </form>

      <section className="secao-livros">
        <h2> Acervo de Livros {meta.total ? `(${meta.total})` : ''}</h2>

        {carregando ? (
          <p className="carregando"> Carregando livros...</p>
        ) : livros.length === 0 ? (
          <p className="estado-vazio"> Nenhum livro cadastrado ainda. Seja o primeiro a compartilhar uma história! </p>
        ) : (
          <>
            {livros.map((livro) => (
              <div key={livro.id} className="livro-card">
                <h3 className="livro-titulo">{livro.titulo}</h3>
                <p className="livro-info">👤 Autor: {livro.autor}</p>
                <span className="livro-categoria"> {livro.categoria}</span>
                <div className="livro-acoes">
                  <button className="btn-editar" onClick={() => editar(livro)}> Editar</button>
                  <button className="btn-excluir" onClick={() => removerLivro(livro.id)}> Excluir</button>
                </div>
              </div>
            ))}

            {meta.totalPages > 1 && (
              <div className="paginacao">
                <button onClick={() => setPagina(p => Math.max(1, p - 1))} disabled={pagina === 1}>
                  ← Anterior
                </button>
                <span>Página {pagina} de {meta.totalPages}</span>
                <button onClick={() => setPagina(p => Math.min(meta.totalPages, p + 1))} disabled={pagina >= meta.totalPages}>
                  Próxima →
                </button>
              </div>
            )}
          </>
        )}
      </section>

      <footer>
        💚 Geladeira do Livro e Afeto — Projeto Comunitário | PTAC4 + PTAS3
      </footer>
    </div>
  )
}

export default App
