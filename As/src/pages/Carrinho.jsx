import React, { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { CartContext } from '../context/CartContext';

export default function Carrinho() {
  const navigate = useNavigate();
  const { cartItems, updateQuantity, removeFromCart } = useContext(CartContext);

  const total = cartItems.reduce((sum, item) => sum + item.preco * item.quantity, 0);

  const alterarQtd = (item, novaQtd) => {
    if (novaQtd < 1) return;
    if (novaQtd > item.estoque) return;
    updateQuantity(item.id, novaQtd);
  };

  return (
    <div className="min-h-screen bg-black text-white p-6">

      {/* BOTÃO VOLTAR */}
      <button
        onClick={() => navigate('/')}
        className="text-yellow-400 hover:text-yellow-300 mb-4 text-lg"
      >
        ← Voltar para Home
      </button>

      <h1 className="text-3xl font-bold text-yellow-400 mb-6">Carrinho</h1>

      {cartItems.length === 0 && (
        <p className="text-yellow-200">Carrinho vazio</p>
      )}

      {cartItems.map(item => (
        <div
          key={item.id}
          className="bg-gray-900 border border-yellow-500 rounded-lg p-4 mb-4 flex flex-col md:flex-row items-start md:items-center justify-between gap-4"
        >
          <div className="flex-1">
            <h2 className="text-xl font-semibold text-yellow-300">{item.nome}</h2>
            <p className="text-gray-300">Preço unitário: R$ {item.preco.toFixed(2)}</p>
            <p className="text-gray-500">Estoque máximo: {item.estoque}</p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => alterarQtd(item, item.quantity - 1)}
              className="bg-yellow-500 hover:bg-yellow-600 text-black font-bold p-2 rounded disabled:opacity-50 disabled:cursor-not-allowed"
            >
              -
            </button>
            <span className="px-3 text-yellow-200">{item.quantity}</span>
            <button
              onClick={() => alterarQtd(item, item.quantity + 1)}
              className="bg-yellow-500 hover:bg-yellow-600 text-black font-bold p-2 rounded disabled:opacity-50 disabled:cursor-not-allowed"
            >
              +
            </button>
          </div>

          <div className="flex-1 text-right">
            <p className="text-yellow-300 font-medium">Subtotal: R$ {(item.preco * item.quantity).toFixed(2)}</p>
            <button
              onClick={() => removeFromCart(item.id)}
              className="mt-2 bg-red-600 hover:bg-red-700 text-white font-bold py-1 px-3 rounded"
            >
              Remover
            </button>
          </div>
        </div>
      ))}

      {cartItems.length > 0 && (
        <div className="mt-6 p-4 bg-gray-800 border border-yellow-500 rounded-lg">
          <h2 className="text-2xl font-bold text-yellow-400">Total: R$ {total.toFixed(2)}</h2>
        </div>
      )}
    </div>
  );
}
