import React, { useEffect, useState, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getProdutoById } from '../services/api';
import { CartContext } from '../context/CartContext';

export default function DetalhesProduto() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [produto, setProduto] = useState(null);
  const { cartItems, addToCart } = useContext(CartContext);

  useEffect(() => {
    getProdutoById(id).then(setProduto);
  }, [id]);

  if (!produto) return (
    <div className="flex justify-center items-center min-h-screen bg-black text-white">
      <p>Carregando...</p>
    </div>
  );

  const inCart = cartItems.find(item => item.id === produto.id);
  const qtdNoCarrinho = inCart ? inCart.quantity : 0;
  const podeAdicionar = produto.estoque > 0 && qtdNoCarrinho < produto.estoque;

  return (
    <div className="min-h-screen bg-black text-white p-6">
      <button
        onClick={() => navigate(-1)}
        className="text-yellow-400 hover:text-yellow-300 mb-4"
      >
        &larr; Voltar
      </button>

      <div className="max-w-3xl mx-auto bg-black border border-yellow-500 rounded-lg shadow-lg overflow-hidden">
        <div className="flex flex-col md:flex-row">
          <img
            src={produto.imagem}
            alt={produto.nome}
            className="w-full md:w-1/2 h-auto object-cover"
          />

          <div className="p-6 flex flex-col flex-1">
            <h1 className="text-3xl font-bold text-yellow-400 mb-4">
              {produto.nome}
            </h1>
            <p className="text-gray-300 mb-4">{produto.descricao}</p>
            <p className="text-xl font-semibold text-yellow-300 mb-2">
              Preço: R$ {produto.preco.toFixed(2)}
            </p>
            <p className="text-gray-400 mb-6">Estoque: {produto.estoque}</p>

            <button
              disabled={!podeAdicionar}
              onClick={() => addToCart(produto)}
              className={`w-full py-2 px-4 font-bold rounded transition-colors
                ${podeAdicionar
                  ? 'bg-yellow-500 hover:bg-yellow-600 text-black'
                  : 'bg-gray-700 text-gray-400 cursor-not-allowed'}`}
            >
              {podeAdicionar ? 'Adicionar ao Carrinho' : 'Estoque máximo atingido / Esgotado'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
