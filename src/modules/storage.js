const CHAVE = 'forja2d3d:project:v1';

export const projectoVazio = () => ({
  schemaVersion: 1,
  name: 'Novo projecto',
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
  settings: { units: 'mm', offline: true },
  assets: [],
  operations: [],
  notes: ''
});

export function carregarProjecto() {
  try {
    const guardado = localStorage.getItem(CHAVE);
    return guardado ? { ...projectoVazio(), ...JSON.parse(guardado) } : projectoVazio();
  } catch (erro) {
    console.warn('Não foi possível ler o projecto local:', erro);
    return projectoVazio();
  }
}

export function guardarProjecto(projecto) {
  const actualizado = { ...projecto, updatedAt: new Date().toISOString() };
  localStorage.setItem(CHAVE, JSON.stringify(actualizado));
  return actualizado;
}

export function exportarJSON(projecto) {
  const blob = new Blob([JSON.stringify(projecto, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${nomeSeguro(projecto.name)}.forja.json`;
  link.click();
  URL.revokeObjectURL(url);
}

export function nomeSeguro(nome) {
  return String(nome || 'projecto').replace(/[^a-z0-9-_]+/gi, '-').replace(/^-|-$/g, '').toLowerCase() || 'projecto';
}
