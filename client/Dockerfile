FROM node:18

WORKDIR /app

# Copia os arquivos de dependência
COPY app/package*.json ./

# Instala as dependências
RUN npm install

# Copia o restante da aplicação
COPY app/ .

# Gera o build de produção
RUN npm run build

EXPOSE 3000
CMD ["npm", "start"]
