# Forja2D3D — estado técnico

## Estado
Workbench local-first para programação, design 2D/3D e preparação de fabrico. O núcleo web funciona no navegador sem servidor e sem credenciais.

## Comandos
- Instalar: npm ci
- Desenvolvimento: npm run dev
- Testes: npm test
- Compilação web: npm run build
- Desktop: npm run tauri:dev / npm run tauri:build

## Publicação
GitHub Pages publica a versão web. O workflow de publicação executa agora instalação reproduzível, testes e build antes de carregar o artefacto. O workflow Windows executa testes e build antes de gerar instaladores.

## Limitações
Não controla impressoras ou lasers, não executa shell, não faz slicing de produção e não gera G-code. Os adaptadores de IA e conversão 3D são opcionais e experimentais.

## Documentação
Consultar README.md, TODO.md, CONTRIBUTING.md, docs/ARCHITECTURE.md, docs/SECURITY.md e docs/LICENCES.md.
