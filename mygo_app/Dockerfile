FROM golang:latest AS builder

LABEL maintainer="Vinicius"
LABEL env="production"
LABEL traefik.enable="true"

WORKDIR /app
COPY . .
RUN CGO_ENABLED=0 go build -ldflags="-s -w" -o server main.go
ENTRYPOINT ["./server"]
CMD [ "8080" ]
# CMD é variável
# multistage build

# Final stage
# FROM scratch
# COPY --from=builder /app/server /server
# CMD ["./server"] 
# ENTRYPOINT (SEMPRE FIXO independente de qualquer argumento enviado via comando docker)