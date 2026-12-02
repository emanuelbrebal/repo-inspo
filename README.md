<img src="public/logo.svg" width="40" height="40" alt="Repo Inspo" />

# Repo Inspo

Repo Inspo é um sistema que guarda inspirações de design e guarda seus prompts para reutilização em outros sistemas. Roda sem backend, é json simples.

## Comandos do Claude Code

- `/analisar` transforma screenshots de `inbox/` em entradas de `data/acervo.json`.
- `/salvar-repo <url ou dono/repo> [-- motivo]` salva repositórios do GitHub em `data/repositorios.json`, com licença, estrelas e último commit lidos no dia. Valide com `npm run validar:repos`.
