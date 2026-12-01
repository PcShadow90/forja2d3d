import './styles.css';
import { AGENTS, routeTask } from './modules/agents.js';
import { aplicarGrayscale, aplicarThreshold } from './modules/image.js';
import { carregarProjecto, guardarProjecto, exportarJSON, projectoVazio } from './modules/storage.js';

const estado = { projecto: carregarProjecto(), imagem: null, agenteSelecionado: AGENTS[0], eventos: [] };
const app = document.querySelector('#app');

function escapar(texto) {
  return String(texto).replace(/[&<>"']/g, caracter => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;' }[caracter]));
}

function registar(mensagem) {
  estado.eventos.unshift({ hora: new Date().toLocaleTimeString('pt-PT'), mensagem });
  renderizarEventos();
}

function renderizar() {
  app.innerHTML = `
    <div class="app-shell">
      <header class="topbar" role="banner">
        <div class="brand"><span class="brand-mark" aria-hidden="true"></span><div><div class="eyebrow">Local-first / v0.1</div><h1>Forja2D3D</h1></div></div>
        <div class="top-actions"><span class="badge"><span aria-hidden="true">●</span> offline por defeito</span><button class="btn" id="novo-projecto" type="button">Novo</button><button class="btn primary" id="guardar-projecto" type="button">Guardar</button></div>
      </header>
      <div class="workspace">
        <aside class="sidebar" aria-label="Catálogo de agentes">
          <div class="section-title"><h2>Agentes locais</h2><span class="eyebrow">${AGENTS.length}</span></div>
          <div class="agent-list">${AGENTS.map(agent => `<button class="agent-card" data-agent="${agent.id}" type="button"><strong>${escapar(agent.name)}</strong><small>${escapar(agent.description)}</small><span class="status"><span>${escapar(agent.category)}</span><span>${escapar(agent.status)}</span></span></button>`).join('')}</div>
        </aside>
        <main class="main" id="conteudo" tabindex="-1">
          <section class="hero"><div><div class="eyebrow">Workbench de competências</div><h2>Coordenar, criar e preparar — sem enviar os seus ficheiros.</h2><p>O núcleo executa regras e transformações no dispositivo. IA, hardware e ferramentas externas aparecem como adaptadores opcionais, nunca como dependências escondidas.</p></div></section>
          <section class="grid" aria-label="Painéis principais">
            <article class="panel"><h3>Pedido para o agente principal</h3><p class="muted">Escreva uma intenção. O routing local sugere os agentes adequados, sem LLM.</p><label for="pedido">Pedido</label><textarea id="pedido" placeholder="Ex.: preparar uma fotografia para fotogravação e exportar uma pré-visualização"></textarea><div class="form-row"><button class="btn primary" id="encaminhar" type="button">Encaminhar</button><button class="btn ghost" id="limpar-pedido" type="button">Limpar</button></div><div class="command-result" id="resultado-routing" aria-live="polite">À espera de um pedido.</div></article>
            <article class="panel"><h3>Projecto activo</h3><label for="nome-projecto">Nome do projecto</label><input id="nome-projecto" value="${escapar(estado.projecto.name)}" /><label for="notas-projecto">Notas</label><textarea id="notas-projecto" placeholder="Decisões, materiais, perfis e observações...">${escapar(estado.projecto.notes || '')}</textarea><div class="stat-grid"><div class="stat"><strong>${estado.projecto.assets.length}</strong><span>assets locais</span></div><div class="stat"><strong>${estado.projecto.operations.length}</strong><span>operações</span></div><div class="stat"><strong>0</strong><span>tokens pagos</span></div></div><div class="form-row"><button class="btn" id="exportar-projecto" type="button">Exportar .forja.json</button><button class="btn" id="importar-projecto" type="button">Importar</button><input id="ficheiro-projecto" type="file" accept="application/json,.json,.forja.json" hidden /></div></article>
            <article class="panel"><h3>Imagem 2D local</h3><p class="muted">Carregue uma imagem e aplique operações determinísticas. O ficheiro não sai do dispositivo.</p><label for="ficheiro-imagem">Imagem de entrada</label><input id="ficheiro-imagem" type="file" accept="image/*" /><div class="form-row"><button class="btn" id="grayscale" type="button">Grayscale</button><button class="btn" id="threshold" type="button">Threshold</button><button class="btn" id="exportar-imagem" type="button">Exportar PNG</button></div><div class="canvas-wrap"><canvas id="preview-canvas" width="640" height="300" aria-label="Pré-visualização da imagem processada"></canvas></div></article>
            <article class="panel"><h3>Próximas capacidades</h3><p class="muted">Estas capacidades estão visíveis para planeamento, mas permanecem bloqueadas no MVP.</p><div class="agent-list">${AGENTS.filter(a => a.status !== 'ativo').map(a => `<div class="agent-card"><strong>${escapar(a.name)} <span class="badge">${escapar(a.mode)}</span></strong><small>${escapar(a.description)}</small></div>`).join('')}</div></article>
          </section>
          <section class="panel" style="margin-top:1rem"><div class="section-title"><h2>Actividade local</h2><span class="eyebrow">auditável</span></div><div class="activity" id="activity" aria-live="polite"></div></section>
        </main>
        <aside class="inspector" aria-label="Inspector do agente"><div class="section-title"><h2>Inspector</h2><span class="badge">${escapar(estado.agenteSelecionado.status)}</span></div><h3>${escapar(estado.agenteSelecionado.name)}</h3><p class="muted">${escapar(estado.agenteSelecionado.description)}</p><dl><dt>Identificador</dt><dd><code>${escapar(estado.agenteSelecionado.id)}</code></dd><dt>Modo</dt><dd>${escapar(estado.agenteSelecionado.mode)}</dd><dt>Permissões</dt><dd>nenhuma rede; sem execução nativa</dd></dl><p class="muted">Os agentes recebem dados validados e devolvem resultados estruturados. A aplicação falha fechado quando uma capacidade não está disponível.</p></aside>
      </div>
      <footer class="footer"><span>Dados guardados localmente no browser</span><span>Forja2D3D · licença e segurança em /docs</span></footer>
    </div>`;
  ligarEventos(); renderizarEventos();
}

function renderizarEventos() {
  const alvo = document.querySelector('#activity');
  if (!alvo) return;
  alvo.innerHTML = (estado.eventos.length ? estado.eventos : [{ hora: '--:--', mensagem: 'Aplicação iniciada sem rede.' }]).slice(0, 12).map(evento => `<div class="event"><time>${escapar(evento.hora)}</time><span>${escapar(evento.mensagem)}</span></div>`).join('');
}

function actualizarProjecto() {
  estado.projecto.name = document.querySelector('#nome-projecto').value || 'Novo projecto';
  estado.projecto.notes = document.querySelector('#notas-projecto').value;
}

function ligarEventos() {
  document.querySelectorAll('[data-agent]').forEach(botao => botao.addEventListener('click', () => { estado.agenteSelecionado = AGENTS.find(agent => agent.id === botao.dataset.agent); renderizar(); registar(`Agente seleccionado: ${estado.agenteSelecionado.name}`); }));
  document.querySelector('#guardar-projecto').addEventListener('click', () => { actualizarProjecto(); estado.projecto = guardarProjecto(estado.projecto); registar('Projecto guardado no armazenamento local.'); });
  document.querySelector('#novo-projecto').addEventListener('click', () => { estado.projecto = projectoVazio(); estado.eventos = []; renderizar(); registar('Novo projecto criado em memória.'); });
  document.querySelector('#exportar-projecto').addEventListener('click', () => { actualizarProjecto(); exportarJSON(estado.projecto); registar('Projecto exportado para um ficheiro local.'); });
  document.querySelector('#importar-projecto').addEventListener('click', () => document.querySelector('#ficheiro-projecto').click());
  document.querySelector('#ficheiro-projecto').addEventListener('change', async event => { const ficheiro = event.target.files[0]; if (!ficheiro) return; try { const importado = JSON.parse(await ficheiro.text()); if (importado.schemaVersion !== 1) throw new Error('schema não suportado'); estado.projecto = { ...projectoVazio(), ...importado }; guardarProjecto(estado.projecto); renderizar(); registar('Projecto importado e validado localmente.'); } catch (erro) { registar(`Importação recusada: ${erro.message}`); } });
  document.querySelector('#encaminhar').addEventListener('click', () => { const pedido = document.querySelector('#pedido').value; const agentes = routeTask(pedido); document.querySelector('#resultado-routing').textContent = agentes.map(agent => `${agent.name} (${agent.mode})`).join(' · '); registar(`Routing local: ${agentes.map(agent => agent.id).join(', ')}`); });
  document.querySelector('#limpar-pedido').addEventListener('click', () => { document.querySelector('#pedido').value = ''; document.querySelector('#resultado-routing').textContent = 'À espera de um pedido.'; });
  document.querySelector('#ficheiro-imagem').addEventListener('change', carregarImagem);
  document.querySelector('#grayscale').addEventListener('click', () => processarImagem('grayscale'));
  document.querySelector('#threshold').addEventListener('click', () => processarImagem('threshold'));
  document.querySelector('#exportar-imagem').addEventListener('click', () => { const canvas = document.querySelector('#preview-canvas'); canvas.toBlob(blob => { if (!blob) return; const url = URL.createObjectURL(blob); const link = document.createElement('a'); link.href = url; link.download = 'forja2d3d-imagem.png'; link.click(); URL.revokeObjectURL(url); registar('Pré-visualização PNG exportada.'); }, 'image/png'); });
}

function carregarImagem(event) {
  const ficheiro = event.target.files[0]; if (!ficheiro) return;
  const imagem = new Image(); imagem.onload = () => { const canvas = document.querySelector('#preview-canvas'); const escala = Math.min(640 / imagem.width, 300 / imagem.height, 1); canvas.width = Math.max(1, Math.round(imagem.width * escala)); canvas.height = Math.max(1, Math.round(imagem.height * escala)); canvas.getContext('2d').drawImage(imagem, 0, 0, canvas.width, canvas.height); estado.imagem = canvas; registar(`Imagem carregada localmente: ${ficheiro.name}`); URL.revokeObjectURL(imagem.src); }; imagem.src = URL.createObjectURL(ficheiro);
}

function processarImagem(tipo) { const canvas = estado.imagem || document.querySelector('#preview-canvas'); const contexto = canvas.getContext('2d'); const dados = contexto.getImageData(0, 0, canvas.width, canvas.height); contexto.putImageData(tipo === 'grayscale' ? aplicarGrayscale(dados) : aplicarThreshold(aplicarGrayscale(dados)), 0, 0); registar(`Operação de imagem concluída: ${tipo}.`); }

renderizar();
