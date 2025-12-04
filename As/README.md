Projeto com CRUD + Carrinho

Este projeto é uma aplicação front-end desenvolvida com React + Vite, utilizando React Router DOM para navegação, TailwindCSS para estilização e Context API para gerenciamento do carrinho.
Também foi implementado um CRUD completo de produtos, consumindo uma API externa (como JSON Server).

Tecnologias utilizadas

Frontend

React – Biblioteca principal da aplicação

Vite – Build rápido e ambiente de desenvolvimento

React Router DOM – Rotas e navegação entre páginas

TailwindCSS – Estilização com classes utilitárias

Context API – Gerenciamento global do carrinho de compras

Hooks: useState, useEffect, useContext, useRef, useNavigate, useParams

Fetch API / axios (dependendo da sua config do services/api) – Comunicação com API

Backend simulado

JSON Server (ou similar) – Para criar a API REST de produtos

Endpoints típicos:

GET /products

GET /products/:id

POST /products

PUT /products/:id

DELETE /products/:id


Funcionalidades da aplicação


Home

Lista todos os produtos

Exibe imagem, nome, preço, estoque

Botão “Ver detalhes”


Cadastrar Produto

Formulário completo com validação

Campos: nome, descrição, preço, imagem, estoque

Foco automático no primeiro campo com erro

Envio para a API e redirecionamento para a Home


Carrinho

Visualização dos itens adicionados

Ajuste de quantidade respeitando o estoque

Remover item

Cálculo automático do total


Editar Produto

Carrega dados existentes

Permite alterar todos os campos com validação

Envia atualização para a API


Detalhes do Produto

Informações completas

Controle de estoque máximo

Botão para adicionar ao carrinho

Bloqueio caso o estoque tenha acabado


Comandos a serem usados:

npm run dev + npm run server


obs: o forte não é o front mas juro que foi tentado e testado o maximo possivel, o video infelizmente n deu tempo de gravar estou terminando o projeto com o prazo quase esgotado.