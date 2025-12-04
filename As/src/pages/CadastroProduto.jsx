import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { createProduto } from '../services/api';

export default function CadastroProduto() {
  const [form, setForm] = useState({
    nome: '',
    descricao: '',
    preco: '',
    imagem: '',
    estoque: '',
  });
  const [errors, setErrors] = useState({});
  const nomeRef = useRef(null);
  const navigate = useNavigate();

  const handleChange = e => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const validate = () => {
    const errs = {};
    if (!form.nome) errs.nome = 'Nome obrigatório';
    if (!form.descricao) errs.descricao = 'Descrição obrigatória';
    if (form.preco === '' || Number(form.preco) < 0) errs.preco = 'Preço inválido';
    if (!form.imagem) errs.imagem = 'URL da imagem obrigatório';
    if (form.estoque === '' || Number(form.estoque) < 0) errs.estoque = 'Estoque inválido';

    setErrors(errs);

    if (Object.keys(errs).length > 0) {
      const first = Object.keys(errs)[0];
      if (first === 'nome') nomeRef.current.focus();
      return false;
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    await createProduto({
      nome: form.nome,
      descricao: form.descricao,
      preco: Number(form.preco),
      imagem: form.imagem,
      estoque: Number(form.estoque),
    });
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-black text-white p-6 flex items-center justify-center">
      <div className="bg-gray-900 border border-yellow-500 rounded-lg shadow-lg p-6 w-full max-w-lg">
        <h1 className="text-2xl font-bold text-yellow-400 mb-4">Cadastrar Produto</h1>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div>
            <label className="block text-yellow-300 mb-1">Nome</label>
            <input
              ref={nomeRef}
              name="nome"
              value={form.nome}
              onChange={handleChange}
              className="w-full px-3 py-2 bg-gray-800 border border-yellow-500 rounded text-white focus:outline-yellow-400"
            />
            {errors.nome && <p className="text-red-500 mt-1">{errors.nome}</p>}
          </div>

          <div>
            <label className="block text-yellow-300 mb-1">Descrição</label>
            <textarea
              name="descricao"
              value={form.descricao}
              onChange={handleChange}
              className="w-full px-3 py-2 bg-gray-800 border border-yellow-500 rounded text-white focus:outline-yellow-400"
            />
            {errors.descricao && <p className="text-red-500 mt-1">{errors.descricao}</p>}
          </div>

          <div>
            <label className="block text-yellow-300 mb-1">Preço</label>
            <input
              name="preco"
              type="number"
              step="0.01"
              value={form.preco}
              onChange={handleChange}
              className="w-full px-3 py-2 bg-gray-800 border border-yellow-500 rounded text-white focus:outline-yellow-400"
            />
            {errors.preco && <p className="text-red-500 mt-1">{errors.preco}</p>}
          </div>

          <div>
            <label className="block text-yellow-300 mb-1">URL da imagem</label>
            <input
              name="imagem"
              value={form.imagem}
              onChange={handleChange}
              className="w-full px-3 py-2 bg-gray-800 border border-yellow-500 rounded text-white focus:outline-yellow-400"
            />
            {errors.imagem && <p className="text-red-500 mt-1">{errors.imagem}</p>}
          </div>

          <div>
            <label className="block text-yellow-300 mb-1">Estoque</label>
            <input
              name="estoque"
              type="number"
              value={form.estoque}
              onChange={handleChange}
              className="w-full px-3 py-2 bg-gray-800 border border-yellow-500 rounded text-white focus:outline-yellow-400"
            />
            {errors.estoque && <p className="text-red-500 mt-1">{errors.estoque}</p>}
          </div>

          <button
            type="submit"
            className="w-full bg-yellow-500 hover:bg-yellow-600 text-black font-bold py-2 px-4 rounded transition-colors"
          >
            Salvar
          </button>
        </form>
      </div>
    </div>
  );
}
