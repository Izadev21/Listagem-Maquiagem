import { useState } from "react"
import "./Listagem.css"

function Listagem() {

  const [produtos, setProdutos] = useState([
    {
      nome: "Batom Vermelho",
      marca: "MAC",
      tipo: "Batom"
    },
    {
      nome: "Base Skin Tint",
      marca: "Rare Beauty",
      tipo: "Base"
    },
    {
      nome: "Blush Stick",
      marca: "NARS",
      tipo: "Blush"
    }
  ])

  const [nome, setNome] = useState("")
  const [marca, setMarca] = useState("")
  const [tipo, setTipo] = useState("")

  const [editando, setEditando] = useState(null)

  function adicionarProduto(e) {
    e.preventDefault()

    if (!nome || !marca || !tipo) {
      alert("Preencha todos os campos")
      return
    }

    if (editando !== null) {

      const listaAtualizada = produtos.map((produto, index) => {
        if (index === editando) {
          return { nome, marca, tipo }
        }
        return produto
      })

      setProdutos(listaAtualizada)
      setEditando(null)

    } else {

      const novoProduto = { nome, marca, tipo }
      setProdutos([...produtos, novoProduto])
    }

    setNome("")
    setMarca("")
    setTipo("")
  }

  function excluirProduto(index) {
    const novaLista = produtos.filter((_, i) => i !== index)
    setProdutos(novaLista)
  }

  function editarProduto(index) {
    setNome(produtos[index].nome)
    setMarca(produtos[index].marca)
    setTipo(produtos[index].tipo)
    setEditando(index)
  }

  return (
    <div className="container">

      <div className="tabela">

        <div className="tabela-header">
          <div className="tabela-header-icon">💄</div>
          <div>
            <h1>Minha Coleção</h1>
            <p>{produtos.length} {produtos.length === 1 ? "produto cadastrado" : "produtos cadastrados"}</p>
          </div>
        </div>

        <form className="formulario" onSubmit={adicionarProduto}>

          <input
            type="text"
            placeholder="Nome do produto"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
          />

          <input
            type="text"
            placeholder="Marca"
            value={marca}
            onChange={(e) => setMarca(e.target.value)}
          />

          <input
            type="text"
            placeholder="Tipo"
            value={tipo}
            onChange={(e) => setTipo(e.target.value)}
          />

          <button type="submit">
            {editando !== null ? "✓ Salvar" : "+ Adicionar"}
          </button>

        </form>

        <div className="table-wrapper">
          <table>

            <thead>
              <tr>
                <td>Nome</td>
                <td>Marca</td>
                <td>Tipo</td>
                <td>Editar</td>
                <td>Excluir</td>
              </tr>
            </thead>

            <tbody>

              {produtos.length === 0 && (
                <tr>
                  <td colSpan={5}>
                    <div className="empty-state">
                      <span>🪞</span>
                      <p>Nenhum produto cadastrado ainda.</p>
                    </div>
                  </td>
                </tr>
              )}

              {produtos.map((produto, index) => (
                <tr key={index}>

                  <td>{produto.nome}</td>

                  <td>{produto.marca}</td>

                  <td>
                    <span className="badge-ano">{produto.tipo}</span>
                  </td>

                  <td>
                    <button
                      className="editar"
                      onClick={() => editarProduto(index)}
                    >
                      📝
                    </button>
                  </td>

                  <td>
                    <button
                      className="excluir"
                      onClick={() => excluirProduto(index)}
                    >
                      🗑️
                    </button>
                  </td>

                </tr>
              ))}

            </tbody>

          </table>
        </div>

      </div>

    </div>
  )
}

export default Listagem