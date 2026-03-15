# Catálogo Mobile - Produtos por Categoria

App em React Native (Expo) que lista produtos da API DummyJSON, separado em abas masculino/feminino. Tem login simulado, tela de detalhes e logout.

## Tecnologias

- React Native + Expo
- Axios (chamadas na API)
- Redux Toolkit (login/logout)
- React Navigation (telas e abas)

## Como rodar

```bash
cd my-app
npm install
npx expo start
```

Abre no navegador com `w` ou escaneia o QR code no Expo Go. Se aparecer tela errada, tenta `npx expo start --clear`.

**Login:** qualquer email com @ e senha com 6+ caracteres (ex: teste@email.com / 123456). Depois é só usar as abas e clicar no produto pra ver detalhes. Botão Sair no topo volta pro login.

## O que tem no app

- Login com validação (email e senha mínima), dados guardados no Redux
- Duas abas (Masculino e Feminino) com produtos da API por categoria
- Tela de detalhes com nome, foto, descrição, preço e desconto
- Logout que limpa e volta pro login

## Estrutura

- `src/screens` — LoginScreen, ProductListScreen, ProductDetailScreen
- `src/components` — ProductCard
- `src/services` — cliente Axios (dummyjson.com)
- `src/navigation` — AppNavigator (stack + tabs)
- `src/store` — Redux (authSlice + store)

## Prints

*(screenshots das telas)*

## API

DummyJSON: https://dummyjson.com  
Endpoints usados: `/products/category/{categoria}` e `/products/{id}`  
Categorias: mens-shirts, mens-shoes, mens-watches, womens-bags, womens-dresses, womens-jewellery, womens-shoes, womens-watches.
