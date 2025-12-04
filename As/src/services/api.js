const API_URL = 'http://localhost:3001'; 

export async function getProdutos() {
  const res = await fetch(`${API_URL}/produtos`);
  return res.json();
}

export async function getProdutoById(id) {
  const res = await fetch(`${API_URL}/produtos/${id}`);
  return res.json();
}

export async function createProduto(produto) {
  const res = await fetch(`${API_URL}/produtos`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(produto),
  });
  return res.json();
}

export async function updateProduto(id, produto) {
  const res = await fetch(`${API_URL}/produtos/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(produto),
  });
  return res.json();
}

export async function deleteProduto(id) {
  const res = await fetch(`${API_URL}/produtos/${id}`, {
    method: 'DELETE',
  });
  return res.json();
}
