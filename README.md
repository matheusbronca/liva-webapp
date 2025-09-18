# 🚀 Liva - Desafio Frontend FEBACAPITAL

Este projeto tem como objetivo reproduzir a landing page fornecida no desafio da FEBACAPITAL, utilizando tecnologias modernas como **Next.js**, **React**, **HTML5**, **CSS3** e **JavaScript**.

## 📋 Requisitos do Desafio

- ✅ Utilizar **Next.js** como framework principal
- ✅ Layout responsivo (preferencialmente mobile-first)
- ✅ Estilização com **CSS moderno** (Flexbox, Grid, etc.)
- ✅ Componentes reutilizáveis com **React/Next.js**
- ✅ Formulário de contato com os campos:
  - Nome
  - Telefone
  - E-mail
  - Mensagem
- ✅ Simulação de envio dos dados (não funcional)
- ✅ Código limpo, semântico e bem organizado
- ✅ (Opcional) Endpoint em PHP para receber os dados do formulário

## 🛠️ Instalação e Execução

### ✅ Opção 1: Next.js + API PHP (via Docker)

Esta opção utiliza o frontend em Next.js e uma API em PHP para validar o envio do formulário.

#### 2. Suba os containers com Docker

Certifique-se de ter o Docker e Docker Compose instalados. Em seguida, execute:

```bash
docker-compose up --build -d
```

Isso irá iniciar os serviços do PHP (API) e da aplicação Next.js .

#### 3. Acesse a aplicação

- Frontend: [http://localhost:3000](http://localhost:3000)
- API PHP: [http://localhost:8080/api.php](http://localhost:8080/api.php)

> O formulário enviará os dados para a API PHP e exibirá a resposta real do backend.

### 🧪 Opção 2: Somente Next.js (Fallback no client)

Nesta alternativa, o projeto roda apenas o frontend e simula o envio dos dados diretamente no client, sem necessidade da API em PHP.

#### 1. Navegue até a pasta do cliente

```bash
cd ./client/app/
```

> Se o projeto estiver na raiz, pule este passo.

#### 2. Instale as dependências

```bash
npm install
# ou
yarn install
# ou
pnpm install
# ou
bun install
```

#### 3. Inicie o servidor de desenvolvimento

```bash
npm run dev
# ou
yarn dev
# ou
pnpm dev
# ou
bun dev
```

#### 4. Acesse no navegador

Abra [http://localhost:3000](http://localhost:3000) para visualizar o projeto em execução.

> O envio do formulário será simulado no frontend com um pequeno delay e log no console.

## 📁 Estrutura do Projeto

```
├── public/               # Arquivos estáticos públicos acessíveis diretamente (ex: imagens, fontes)
├── src/                  # Diretório principal do código-fonte
│   ├── app/              # Páginas e layouts definidos pelo Next.js (estrutura baseada em rotas)
│   ├── assets/           # Arquivos estáticos utilizados durante o build (ex: imagens internas, vídeos)
│   ├── components/       # Componentes reutilizáveis da interface
│   ├── icons/            # Ícones SVG organizados por tipo ou uso
│   ├── utils/            # Funções auxiliares e helpers
├── README.md             # Documentação do projeto
```

## 🎨 Layout de Referência

O layout pode ser visualizado no [Figma oficial do desafio](https://www.figma.com/design/AQot9nwf3LZO3YXUtj7WTv/FrontEnd-Test---FEBA?node-id=1-2&m=dev).
