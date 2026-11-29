// Janela "Como funciona" do modo: abre depois de trocar de modo e pode ser reaberta pela faixa de troca.
import { getModeIntro } from '../core/mode_intro.js';

const escape = (value) => String(value ?? '').replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);

export function modeIntroView(modeId, { off = false } = {}) {
  const intro = getModeIntro(modeId);
  if (!intro) return '';
  const steps = intro.steps.map(([title, text], index) => `<li><b>${index + 1}</b><div><strong>${escape(title)}</strong><span>${escape(text)}</span></div></li>`).join('');
  return `<section class="mode-intro-card" role="dialog" aria-modal="true" aria-labelledby="mode-intro-title">
    <p class="mode-intro-eyebrow">COMO FUNCIONA</p>
    <h2 id="mode-intro-title"><span aria-hidden="true">${intro.icon}</span> ${escape(intro.title)}</h2>
    <p class="mode-intro-sub">${escape(intro.subtitle)}</p>
    <p class="mode-intro-goal"><strong>Objetivo:</strong> ${escape(intro.goal)}</p>
    <ol class="mode-intro-steps">${steps}</ol>
    <p class="mode-intro-tip">💡 ${escape(intro.tip)}</p>
    <label class="mode-intro-off"><input type="checkbox" data-mode-intro-off ${off ? 'checked' : ''}> Não mostrar ao trocar de modo</label>
    <button type="button" class="primary-action" data-mode-intro-close autofocus>ENTENDI, VAMOS JOGAR</button>
  </section>`;
}

// Cria a camada na pagina uma vez. isOff/setOff leem e gravam a preferencia "nao mostrar de novo".
export function mountModeIntro({ isOff, setOff }) {
  let layer = document.getElementById('mode-intro-layer');
  if (!layer) {
    layer = document.createElement('div');
    layer.id = 'mode-intro-layer';
    layer.className = 'mode-intro-layer';
    layer.hidden = true;
    document.body.append(layer);
  }
  const close = () => {
    const checkbox = layer.querySelector('[data-mode-intro-off]');
    if (checkbox) setOff(checkbox.checked);
    layer.hidden = true;
    layer.innerHTML = '';
  };
  const open = (modeId, { force = false } = {}) => {
    if (!force && isOff()) return;
    const html = modeIntroView(modeId, { off: isOff() });
    if (!html) return;
    layer.innerHTML = html;
    layer.hidden = false;
    layer.querySelector('[data-mode-intro-close]')?.focus();
  };
  layer.addEventListener('click', (event) => { if (event.target.closest('[data-mode-intro-close]') || event.target === layer) close(); });
  document.addEventListener('keydown', (event) => { if (!layer.hidden && event.key === 'Escape') close(); });
  document.addEventListener('click', (event) => {
    const button = event.target.closest?.('[data-action="mode-intro-open"]');
    if (button) open(button.dataset.mode, { force: true });
  });
  return { open, close };
}
