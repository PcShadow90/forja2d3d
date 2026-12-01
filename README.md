# Forja2D3D

Workbench local-first para programação, design 2D, design 3D e preparação de fabrico. O núcleo funciona no navegador sem servidor, sem credenciais e sem chamadas a modelos de IA.

## Estado actual

Esta versão MVP inclui catálogo e routing determinístico de agentes, criação/edição/armazenamento/exportação de projectos `.forja.json`, processamento de imagem local com grayscale e threshold, workbench responsivo com foco visível, PWA preparada para localhost/HTTPS, configuração Tauri para instalador Windows e publicação por GitHub Pages.

Não inclui controlo de impressoras/lasers, execução de shell, slicing de produção ou IA generativa. Essas integrações estão documentadas como adaptadores futuros.

## Desenvolvimento local

Requisitos: Node.js 22+, pnpm 11+ e, apenas para a versão desktop local, Rust/Cargo e dependências Tauri do sistema.

```bash
pnpm install
pnpm dev
pnpm test
pnpm build
```

Abra `http://127.0.0.1:5173`. O modo `localhost` é preferido ao duplo clique de `index.html` porque permite service workers e APIs web com origem consistente.

## Windows

A compilação Windows é executada no runner Windows do GitHub Actions. Cada execução publica artefactos `.msi`, `.exe` e um ZIP de distribuição. O workflow é `.github/workflows/release-windows.yml`.

Para uma compilação nativa no Windows:

```powershell
corepack enable
pnpm install
pnpm tauri:build
```

## GitHub Pages

A branch `main` executa `.github/workflows/deploy-pages.yml`. Em **Settings → Pages**, seleccionar **GitHub Actions** como source. O endereço esperado é `https://pcshadow90.github.io/forja2d3d/` depois da primeira publicação concluída.

## Estrutura

`src/` contém a interface e os módulos determinísticos; `src-tauri/` é o shell desktop seguro, sem comandos nativos expostos; `docs/` contém arquitectura, segurança, roadmap e licenças; `tests/` contém testes unitários sem rede; `.github/workflows/` contém publicação online e build Windows.

## Princípio de segurança

Dados importados são tratados como não confiáveis. A aplicação não usa `eval`, não executa scripts importados, não envia ficheiros para a rede e não guarda tokens de API. Para a política completa, ler [`docs/SECURITY.md`](docs/SECURITY.md).

## Licença

O código deste repositório é distribuído sob MIT. Bibliotecas e modelos opcionais mantêm as suas próprias licenças; consultar [`docs/LICENCES.md`](docs/LICENCES.md).
