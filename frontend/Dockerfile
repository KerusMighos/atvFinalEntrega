# Dockerfile para build e preview do frontend Svelte com Bun
FROM oven/bun:1
WORKDIR /app
COPY . .
RUN bun install
RUN bun run build
EXPOSE 4173
CMD ["bun", "run", "preview", "--host"]
