# EXTREMAMENTE IMPORTANTE: fazer a sequência correta para não executar comandas que não são necessárias
ARG NODE_VERSION=24.18.0 
FROM node:${NODE_VERSION}
# args funciona apenas no build da imagem
# FROM node:${NODE_VERSION}-slim
# FROM node:${NODE_VERSION}-alpine
# existe também a slim (que é menos otimizada que a alpine e tem mais ferramentas)
# Distribuição mais leve com poucas ferramentas (otimizada)

RUN apt-get update && \
    apt-get install -y vim && \
    rm -rf /var/lib/apt/lists/*

ENV PORT=3001
ENV MESSAGE="Hello Docker!"


WORKDIR /app 
# quando criar o build dessa image, dentro do container, essa é a pasta principal 

COPY package*.json ./
RUN npm install
COPY . .
# tudo de pastas e arquivos locais será lançado para a pasta /app
# RUN useradd -m mynode
# RUN chown -R mynode /app
# USER mynode
# USER 1001
# root é user 0

HEALTHCHECK --interval=10s --timeout=5s --start-period=5s --retries=3 \
    CMD [ "curl", "-f", "http://localhost:3001" ] || exit 1

VOLUME [ "/data" ]

EXPOSE 3001
# expor uma porta (funciona mais como uma doc)
CMD ["node", "index.js"]
# Define o comando padrão que será executado quando um container
# for iniciado a partir desta imagem.
