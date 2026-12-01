# Contribuir

## Antes de criar um commit

```bash
pnpm install
pnpm test
pnpm build
```

Os comentários e a documentação do código novo devem ser escritos em português de Portugal. Usar nomes técnicos em inglês apenas quando correspondem a uma API ou protocolo.

## Regras

- Não adicionar chamadas de rede ao núcleo sem decisão documentada.
- Não guardar segredos, tokens ou ficheiros de utilizadores no repositório.
- Não executar input importado.
- Escrever testes para routing, formatos e transformações determinísticas.
- Marcar funções incompletas como `planeado` ou `unsupported`; não simular uma capacidade.
- Manter a branch `main` compilável.

## Pull requests

Descrever o comportamento alterado, riscos de segurança, impacto em acessibilidade, dependências novas e comandos de verificação executados.
