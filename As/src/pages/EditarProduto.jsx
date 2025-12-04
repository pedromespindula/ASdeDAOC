import React, { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { getProdutoById, updateProduto } from "../services/api";

export default function EditarProduto() {
  const { id } = useParams();
  const navegar = useNavigate();

  const [form, setForm] = useState({
    nome: "",
    preco: "",
    descricao: "",
    imagem: "",
    estoque: ""
  });

  useEffect(() => {
    getProdutoById(id).then(data => setForm(data));
  }, [id]);

  function alterarCampo(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function salvar(e) {
    e.preventDefault();
    await updateProduto(id, form);
    navegar("/");
  }

  return (
    <div className="min-h-screen bg-black text-yellow-400 p-6">
      
      {/* Seta Voltar */}
      <Link 
        to="/"  
        className="text-yellow-300 text-2xl font-bold hover:text-yellow-500"
      >
        ← Voltar
      </Link>

      <div className="max-w-2xl mx-auto mt-6 bg-white border border-yellow-500 p-6 rounded-xl shadow-lg">

        <h1 className="text-3xl font-bold text-yellow-300 mb-6 text-center">
          Editar Produto
        </h1>

        <form onSubmit={salvar} className="flex flex-col gap-5">

          {/* Nome */}
          <div className="flex flex-col">
            <label className="font-semibold mb-1 text-yellow-300">Nome</label>
            <input
              type="text"
              name="nome"
              value={form.nome}
              onChange={alterarCampo}
              className="p-3 rounded bg-white text-black border border-yellow-500 focus:ring-2 focus:ring-yellow-400"
              required
            />
          </div>

          {/* Preço */}
          <div className="flex flex-col">
            <label className="font-semibold mb-1 text-yellow-300">Preço</label>
            <input
              type="number"
              name="preco"
              step="0.01"
              value={form.preco}
              onChange={alterarCampo}
              className="p-3 rounded bg-white text-black border border-yellow-500 focus:ring-2 focus:ring-yellow-400"
              required
            />
          </div>

          {/* Estoque */}
          <div className="flex flex-col">
            <label className="font-semibold mb-1 text-yellow-300">Estoque</label>
            <input
              type="number"
              name="estoque"
              value={form.estoque}
              onChange={alterarCampo}
              className="p-3 rounded bg-white text-black border border-yellow-500 focus:ring-2 focus:ring-yellow-400"
              required
            />
          </div>

          {/* Imagem */}
          <div className="flex flex-col">
            <label className="font-semibold mb-1 text-yellow-300">URL da Imagem</label>
            <input
              type="text"
              name="imagem"
              value={form.imagem}
              onChange={alterarCampo}
              className="p-3 rounded bg-white text-black border border-yellow-500 focus:ring-2 focus:ring-yellow-400"
            />
          </div>

          {/* Descrição */}
          <div className="flex flex-col">
            <label className="font-semibold mb-1 text-yellow-300">Descrição</label>
            <textarea
              name="descricao"
              value={form.descricao}
              onChange={alterarCampo}
              className="p-3 rounded bg-white text-black border border-yellow-500 h-24 focus:ring-2 focus:ring-yellow-400"
            />
          </div>

          {/* Botão salvar */}
          <button
            type="submit"
            className="bg-yellow-500 hover:bg-yellow-400 text-black font-bold py-3 rounded-lg transition-all shadow-md"
          >
            Salvar Alterações
          </button>
        </form>
      </div>
    </div>
  );
}
