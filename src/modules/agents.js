// Catálogo inicial: estes agentes não usam LLM nem rede.
// Cada agente declara a capacidade, o estado e o tipo de saída esperado.
export const AGENTS = [
  { id: 'io-agent', name: 'I/O e projectos', category: 'Fundação', mode: 'determinístico', status: 'ativo', description: 'Importa, valida, guarda e exporta projectos locais.' },
  { id: 'text-code-agent', name: 'Código e testes', category: 'Programação', mode: 'determinístico', status: 'ativo', description: 'Organiza snippets, valida JSON e cria relatórios de execução.' },
  { id: 'image-agent', name: 'Imagem 2D', category: 'Design 2D', mode: 'determinístico', status: 'ativo', description: 'Grayscale, contraste, threshold e dithering no browser.' },
  { id: 'vector-agent', name: 'Vector e laser', category: 'Corte laser', mode: 'determinístico', status: 'planeado', description: 'SVG/DXF, camadas, kerf e preview para perfis conhecidos.' },
  { id: 'mesh-agent', name: 'Malha 3D', category: 'Design 3D', mode: 'determinístico', status: 'ativo', description: 'Catálogo e validação inicial de GLB, OBJ e STL.' },
  { id: 'print-agent', name: 'Impressão 3D', category: 'Fabrico', mode: 'determinístico', status: 'planeado', description: 'Diagnóstico de malha e viewer de G-code; não envia à máquina.' },
  { id: 'semantic-agent', name: 'Semântica / IA', category: 'Opcional', mode: 'modelo opcional', status: 'desligado', description: 'Requer modelo local ou serviço externo; não faz parte do núcleo.' },
  { id: 'native-agent', name: 'Ferramentas nativas', category: 'Opcional', mode: 'ponte nativa', status: 'desligado', description: 'Requer permissões explícitas e companion instalado.' }
];

export function routeTask(texto) {
  const pedido = texto.toLocaleLowerCase('pt-PT');
  const regras = [
    { termos: ['imagem', 'foto', 'dither', 'grayscale', 'fotograv'], id: 'image-agent' },
    { termos: ['3d', 'stl', 'obj', 'glb', 'malha', 'mesh'], id: 'mesh-agent' },
    { termos: ['laser', 'dxf', 'svg', 'kerf', 'gravação'], id: 'vector-agent' },
    { termos: ['impress', 'g-code', 'gcode', 'suporte'], id: 'print-agent' },
    { termos: ['código', 'javascript', 'json', 'teste', 'program'], id: 'text-code-agent' }
  ];
  const correspondencias = regras.filter(regra => regra.termos.some(termo => pedido.includes(termo)));
  return correspondencias.length
    ? correspondencias.map(regra => AGENTS.find(agente => agente.id === regra.id))
    : [AGENTS.find(agente => agente.id === 'io-agent')];
}
