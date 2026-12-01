# Segurança e privacidade

## Modelo de ameaças

Assumimos que qualquer imagem, SVG, JSON, Markdown, nome de ficheiro ou texto colado pode ser malicioso. Os activos são os projectos locais, a integridade da aplicação e a privacidade dos dados.

A aplicação deve ser considerada uma ferramenta de processamento local, não um antivírus. Não garante que um ficheiro é seguro.

## Controlos actuais

- Sem `eval`, `Function`, `document.write` ou `innerHTML` com dados do utilizador.
- Sem `fetch`, WebSocket, analytics, fontes remotas ou upload no caminho base.
- Sem tokens de API no bundle.
- Conteúdo textual é inserido com `textContent`/escape explícito.
- Projectos importados exigem JSON válido e `schemaVersion` suportado.
- O Tauri não expõe comandos nativos, shell ou filesystem ao frontend.
- O workflow usa dependências bloqueadas pelo lockfile e permissões mínimas.
- A CSP publicada bloqueia `connect-src` e conteúdo activo.

## Regras para futuras integrações

1. Nunca executar macros, shell, scripts ou binários importados.
2. Sanitizar SVG/HTML/Markdown antes de qualquer preview.
3. Limitar tamanho, profundidade e número de entradas de ZIP/XML.
4. Usar allowlists de formatos e versões, não extensões isoladas.
5. Pedir permissões de ficheiro apenas após gesto explícito.
6. Serializar qualquer efeito secundário e exigir confirmação contextual.
7. Para Tauri, manter capabilities mínimas e scopes estreitos.
8. Para IA, mostrar claramente se os dados saem do dispositivo.
9. Para impressoras/lasers, exportar e rever antes de enviar; nunca activar hardware por defeito.
10. Rever dependências, licenças e CVEs antes de releases.

## Relato

Não incluir dados sensíveis em issues públicas. Para problemas de segurança, contactar o proprietário do repositório através de um canal privado e fornecer passos de reprodução mínimos.
