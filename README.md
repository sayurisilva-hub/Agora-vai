# Geladeira do Livro e Afeto

> 
> Minibiblioteca comunitária — gestão de livros disponíveis para troca e leitura livre.

---

## API Utilizada

Tabela

| Item | Informação |
| --- | --- |
| **Base URL** | `http://localhost:3000/api/v1/livros` |
| **Projeto** | API Express — PTAS3 |
| **Recurso** | Livros — campos: `id`, `titulo`, `autor`, `categoria` |

---

## Endpoints

Tabela

| Método | Rota | Descrição |
| --- | --- | --- |
| **GET** | `/api/v1/livros` | Listar todos os livros |
| **POST** | `/api/v1/livros` | Cadastrar novo livro |
| **PUT** | `/api/v1/livros/:id` | Atualizar dados de um livro |
| **DELETE** | `/api/v1/livros/:id` | Remover um livro |

---

## Como rodar o projeto

```
# Instala as dependências (apenas na primeira vez)
npm install

# Inicia a API e o site juntos
npm run dev
```
> Este comando fará automaticamente o seguinte:
> 
> 
> - 🟢 Inicia o **Back-end (API)** na porta **3000** → [http://localhost:3000/api/v1/livros](http://localhost:3000/api/v1/livros)
> - 🟡 Inicia o **Front-end (Interface)** na porta **5173** → [http://localhost:5173](http://localhost:5173)
> - 🎉 Os dois funcionam ao mesmo tempo em uma única janela do terminal!

#### 4️⃣ — Para acessar a aplicação

Abra o navegador e acesse: **[http://localhost:5173](http://localhost:5173)**

#### 5️⃣ — Para encerrar tudo

No terminal, aperte: **`Ctrl + C`**
---

## ✅ Funcionalidades

- 📖 Listar todos os livros do acervo
- ➕ Cadastrar novos livros
- ✏️ Editar informações dos livros
- 🗑️ Excluir livros do acervo