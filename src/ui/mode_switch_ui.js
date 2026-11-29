// Botoes de troca de modo: finais (War, Vault, Cidade), Meu Perfil e a faixa do topo de Vault e Cidade.
import { getOtherModes } from '../core/mode_switch.js';
import { readSlots } from '../core/mode_slots.js';
import { getGameMode } from '../core/levels.js';

// Com partida guardada no modo, o botao principal continua nela e um segundo botao comeca outra do zero.
export function modeSwitchButtons(state, { disabled = false, slots = readSlots() } = {}) {
  return getOtherModes(state)
    .map((mode) => {
      const off = disabled ? 'disabled' : '';
      if (!slots?.[mode.id]) return `<button type="button" class="quiet-action mode-switch-button" data-action="switch-mode" data-mode="${mode.id}" ${off} title="${mode.text}">${mode.icon} Jogar no modo ${mode.label}</button>`;
      return `<button type="button" class="quiet-action mode-switch-button is-saved" data-action="switch-mode" data-mode="${mode.id}" ${off} title="Volta para a partida guardada em ${mode.label}">${mode.icon} Continuar ${mode.label}</button>`
        + `<button type="button" class="quiet-action mode-switch-button" data-action="switch-mode" data-mode="${mode.id}" data-fresh="1" ${off} title="Começa uma partida nova em ${mode.label} e descarta a guardada">Nova em ${mode.label}</button>`;
    })
    .join('');
}

export function modeSwitchRow(state) {
  return `<div class="action-row mode-switch-row"><span class="mode-switch-label">TROCAR DE MODO</span>${modeSwitchButtons(state)}</div>`;
}

// Faixa fina no topo de Vault e Cidade: a troca nao fica escondida em Meu Perfil.
export function modeSwitchBar(state, { disabled = false } = {}) {
  const hint = disabled ? 'Zere um modo para liberar a troca (final do Vault, epílogo da Cidade ou missão cumprida no War).' : 'A partida atual fica guardada neste modo.';
  return `<div class="action-row mode-switch-row mode-switch-bar"><span class="mode-switch-label" title="${hint}">TROCAR DE MODO</span>${modeSwitchButtons(state, { disabled })}<button type="button" class="quiet-action mode-intro-button" data-action="mode-intro-open" data-mode="${getGameMode(state)}" title="Explica como o modo atual funciona">? Como funciona</button><small class="mode-switch-hint">${hint}</small></div>`;
}
