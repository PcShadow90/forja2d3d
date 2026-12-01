import test from 'node:test';
import assert from 'node:assert/strict';
import { routeTask } from '../src/modules/agents.js';

test('routing local escolhe o agente de imagem', () => {
  const resultado = routeTask('preparar fotografia para fotogravação');
  assert.equal(resultado[0].id, 'image-agent');
});

test('routing local usa I/O quando não há domínio conhecido', () => {
  const resultado = routeTask('guardar este projecto');
  assert.equal(resultado[0].id, 'io-agent');
});
