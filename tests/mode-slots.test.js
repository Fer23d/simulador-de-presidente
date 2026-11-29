import test from 'node:test';
import assert from 'node:assert/strict';
import { createGameState, trocarDeModo } from '../src/core/game-state.js';
import { clearSlot, isRunFinished, normalizeSlots, readSlots, saveToSlots, savedModeIds, writeSlots } from '../src/core/mode_slots.js';
import { modeSwitchBar, modeSwitchButtons } from '../src/ui/mode_switch_ui.js';
import { warScreenView } from '../src/ui/war_view.js';
import { startMissionMatch, revealMissionTurn } from '../src/core/mission_mode.js';

const base = () => createGameState('bra', { name: 'Ana', language: 'pt-BR' });
const memory = () => { const data = new Map(); return { getItem: (k) => data.get(k) ?? null, setItem: (k, v) => data.set(k, String(v)) }; };

test('a partida atual vai para o slot do seu modo e volta igual', () => {
  const vault = trocarDeModo(base(), 'vault');
  const slots = saveToSlots(null, vault);
  assert.deepEqual(savedModeIds(slots), ['vault']);
  const back = JSON.parse(slots.vault);
  assert.equal(back.is_wasteland, true);
  assert.equal(back.country.id, vault.country.id);
  assert.deepEqual(savedModeIds(clearSlot(slots, 'vault')), []);
});

test('partida encerrada nao e guardada e slots invalidos viram vazios', () => {
  const won = { ...base(), missionMode: { ...startMissionMatch(base(), 2, ['A', 'B'], () => 0.3).missionMode, finished: true } };
  assert.equal(isRunFinished(won), true);
  assert.deepEqual(savedModeIds(saveToSlots(null, won)), []);
  const ended = { ...trocarDeModo(base(), 'vault'), ending: { id: 'republic', month: 3 } };
  assert.deepEqual(savedModeIds(saveToSlots(null, ended)), []);
  assert.deepEqual(normalizeSlots({ vault: 5, city: '', presidency: 'x' }), { presidency: null, vault: null, city: null });
});

test('leitura e gravacao no armazenamento, inclusive quando ele recusa', () => {
  const storage = memory();
  const slots = saveToSlots(null, trocarDeModo(base(), 'city'));
  assert.equal(writeSlots(slots, storage), true);
  assert.deepEqual(savedModeIds(readSlots(storage)), ['city']);
  assert.equal(writeSlots(slots, { setItem() { throw new Error('cheio'); } }), false);
  assert.deepEqual(savedModeIds(readSlots({ getItem() { throw new Error('x'); } })), []);
});

test('botoes: sem slot um botao; com slot Continuar + Nova; faixa mostra a dica quando travada', () => {
  const vault = trocarDeModo(base(), 'vault');
  const plain = modeSwitchButtons(vault, { slots: normalizeSlots(null) });
  assert.equal((plain.match(/data-action="switch-mode"/g) ?? []).length, 2);
  assert.doesNotMatch(plain, /Continuar/);
  const saved = modeSwitchButtons(vault, { slots: saveToSlots(null, base()) });
  assert.match(saved, /Continuar War/);
  assert.match(saved, /data-fresh="1"/);
  assert.match(modeSwitchBar(vault, { disabled: true }), /disabled/);
  assert.match(modeSwitchBar(vault, { disabled: true }), /Zere um modo/);
});

test('War mostra a faixa de troca sempre (desativada ate zerar um modo), menos no online e depois da vitoria', () => {
  const state = revealMissionTurn(startMissionMatch(base(), 2, ['A', 'B'], () => 0.3));
  assert.match(warScreenView(state, { canSwitch: true }), /mode-switch-bar/);
  const locked = warScreenView(state, {});
  assert.match(locked, /mode-switch-bar/);
  assert.match(locked, /data-action="switch-mode"[^>]*disabled/);
  assert.doesNotMatch(warScreenView(state, { canSwitch: true }), /data-action="switch-mode"[^>]*disabled/);
  assert.doesNotMatch(warScreenView(state, { online: { status: 'connected', host: true, started: true, playerId: 'player-1', members: [] } }), /mode-switch-bar/);
});
