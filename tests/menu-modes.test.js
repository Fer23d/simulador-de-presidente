import test from 'node:test';
import assert from 'node:assert/strict';
import { createGameState } from '../src/core/game-state.js';
import { canSwitchMode } from '../src/core/mode_switch.js';
import { savedModeIds, saveToSlots } from '../src/core/mode_slots.js';
import { revealMissionTurn, startMissionMatch } from '../src/core/mission_mode.js';
import { titleScreenView } from '../src/ui/dashboard.js';

test('menu principal tem o item MODOS entre Novo jogo e Historia', () => {
  const html = titleScreenView({ view: 'main', hasSave: true });
  assert.match(html, /data-title-action="modes">MODOS</);
  assert.ok(html.indexOf('NOVO JOGO') < html.indexOf('>MODOS<') && html.indexOf('>MODOS<') < html.indexOf('HISTÓRIA'));
});

test('tela MODOS lista War e Vault (Cidade escondida), marca o atual e oferece Continuar e Nova nos guardados', () => {
  const html = titleScreenView({ view: 'modes', hasSave: true, currentMode: 'presidency', savedModes: ['vault'] });
  for (const label of ['War', 'Vault']) assert.match(html, new RegExp(label));
  assert.doesNotMatch(html, /Cidade|data-title-switch="city"/);
  assert.match(html, /Modo atual/);
  assert.match(html, /Partida guardada/);
  assert.match(html, /data-title-action="continue">CONTINUAR/);
  assert.match(html, /data-title-switch="vault">CONTINUAR/);
  assert.match(html, /data-title-switch="vault" data-fresh="1">NOVA/);
  assert.doesNotMatch(html, /data-title-switch="presidency"/);
  assert.match(html, /data-title-action="main"/);
  const semSave = titleScreenView({ view: 'modes', hasSave: false, currentMode: 'presidency', savedModes: [] });
  assert.match(semSave, /data-title-action="new-game">JOGAR/);
});

test('conta nova ja pode trocar e um War sem partida iniciada nao vira slot', () => {
  const novo = createGameState('bra');
  assert.equal(canSwitchMode(novo, {}), true);
  assert.deepEqual(savedModeIds(saveToSlots(null, novo)), []);
  const rodando = revealMissionTurn(startMissionMatch(novo, 2, ['A', 'B'], () => 0.3));
  assert.deepEqual(savedModeIds(saveToSlots(null, rodando)), ['presidency']);
});
