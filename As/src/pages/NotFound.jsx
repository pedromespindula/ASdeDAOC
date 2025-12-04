import React from 'react';
import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-black text-white p-6">
      <h1 className="text-6xl md:text-8xl font-bold text-yellow-400 mb-4">404</h1>
      <p className="text-xl md:text-2xl text-yellow-200 mb-6">
        Ops… página não encontrada
      </p>
      <Link
        to="/"
        className="bg-yellow-500 hover:bg-yellow-600 text-black font-semibold py-2 px-4 rounded transition-colors"
      >
        Voltar para Home
      </Link>
    </div>
  );
}
