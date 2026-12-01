# Arquitectura

## Princípios

1. Determinismo primeiro: a mesma entrada e os mesmos parâmetros produzem a mesma saída.
2. Offline por defeito: não há CDN, analytics, upload ou API de IA no caminho base.
3. Capacidades opcionais: IA, ferramentas nativas e hardware serão adaptadores separados.
4. Falha fechada: `unsupported`, `needs-permission`, `failed` e `not-verified` são estados válidos.
5. Proveniência: resultados devem conservar versão, parâmetros, duração e origem.

## Camadas

```text
UI acessível / Workbench
  ├─ agentes, inspector, actividade e status
  ├─ editor 2D e visualizadores futuros
  └─ exportação/importação

Orquestrador local
  ├─ routing por schema e palavras-chave controladas
  ├─ estados queued/running/succeeded/failed
  └─ auditoria e persistência

Agentes determinísticos
  ├─ io-agent
  ├─ text-code-agent
  ├─ image-agent
  ├─ vector-agent
  ├─ mesh-agent
  └─ print-agent

Adaptadores futuros
  ├─ ONNX/WebGPU ou processo local para IA
  ├─ Tauri com capabilities mínimas
  └─ CuraEngine, Blender, serial/USB e hardware
```

O catálogo de agentes vive em `src/modules/agents.js`. Cada agente deverá evoluir para um `AgentSpec` versionado com schemas, permissões, timeout, política de retry e handler.

## Dados

A versão actual usa `localStorage` para o protótipo. A evolução prevista é IndexedDB para catálogo/histórico e OPFS para assets grandes, com exportação obrigatória de backup.

## Distribuição

- Web: Vite produz `dist/`, servido por GitHub Pages.
- Desktop: Tauri carrega o mesmo `dist/` e produz NSIS/MSI no runner Windows.
- O Rust não expõe shell, filesystem, serial ou comandos ao renderer nesta fase.
