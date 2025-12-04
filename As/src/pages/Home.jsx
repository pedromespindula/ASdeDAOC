import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getProdutos } from '../services/api';

export default function Home() {
  const [produtos, setProdutos] = useState([]);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    getProdutos().then(setProdutos);
  }, []);

  return (
    <div className="min-h-screen bg-black text-yellow-400 p-0 m-0">
      <header className="bg-yellow-200 text-black shadow-md">
        <div className="container mx-auto flex justify-between items-center p-4">
          <Link to="/" className="text-2xl font-bold">
            Minha Loja
          </Link>

          <nav className="hidden md:flex gap-6">
            <Link to="/" className="hover:text-yellow-300">Home</Link>
            <Link to="/carrinho" className="hover:text-yellow-300">Carrinho</Link>
            <Link to="/cadastro" className="hover:text-yellow-300">Cadastrar produto</Link>
          </nav>

          <button
            className="md:hidden text-yellow-400 hover:text-yellow-300"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            ☰
          </button>
        </div>

        {menuOpen && (
          <nav className="bg-black text-yellow-400 border-t border-yellow-700 md:hidden">
            <ul className="flex flex-col gap-4 p-4">
              <li><Link to="/" onClick={() => setMenuOpen(false)}>Home</Link></li>
              <li><Link to="/carrinho" onClick={() => setMenuOpen(false)}>Carrinho</Link></li>
              <li><Link to="/cadastro" onClick={() => setMenuOpen(false)}>Cadastrar produto</Link></li>
            </ul>
          </nav>
        )}
      </header>

      <main className="container mx-auto p-6">
        <h1 className="text-4xl font-bold text-yellow-300 mb-6">Produtos</h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {produtos.map(p => (
            <div
              key={p.id}
              className="bg-white border border-yellow-500 rounded-lg overflow-hidden shadow-md hover:shadow-xl flex flex-col"
            >
              <img
                src={p.imagem}
                alt={p.nome}
                className="w-full h-48 object-cover mb-4"
              />

              <div className="flex-1 p-4 flex flex-col">
                <h2 className="text-xl font-semibold text-black mb-2">{p.nome}</h2>
                <p className="text-yellow-600 mb-4">R$ {p.preco.toFixed(2)}</p>

                {p.estoque === 0 ? (
                  <span className="text-red-500 font-bold">Esgotado</span>
                ) : (
                  <>
                    <Link to={`/produto/${p.id}`} className="mt-auto mb-2">
                      <button className="w-full bg-yellow-500 hover:bg-yellow-400 text-black font-bold py-2 px-4 rounded transition-colors">
                        Ver Detalhes
                      </button>
                    </Link>

                    {/* 👉 Botão EDITAR PRODUTO */}
                    <Link to={`/editar/${p.id}`}>
                      <button className="w-full bg-yellow-500  text-black font-bold py-2 px-4 rounded transition-colors">
                        Editar Produto
                      </button>
                    </Link>
                  </>
                )}
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
