import test from 'node:test';
import assert from 'node:assert/strict';
import { createGameState, trocarDeModo } from '../src/core/game-state.js';
import { ALL_MODES } from '../src/core/mode_switch.js';
import { MODE_INTROS, MODE_INTRO_OFF_PREF, getModeIntro, modeIntroEnabled } from '../src/core/mode_intro.js';
import { modeIntroView } from '../src/ui/mode_intro_ui.js';
import { modeSwitchBar } from '../src/ui/mode_switch_ui.js';

test('todo modo tem explicacao com objetivo, passos e dica', () => {
  for (const mode of ALL_MODES) {
    const intro = getModeIntro(mode.id);
    assert.ok(intro, `modo ${mode.id} sem explicacao`);
    assert.ok(intro.goal.length > 20 && intro.tip.length > 20);
    assert.ok(intro.steps.length >= 3);
    assert.ok(intro.steps.every(([title, text]) => title && text.length > 20));
  }
  assert.equal(getModeIntro('nada'), null);
  assert.equal(Object.keys(MODE_INTROS).length, ALL_MODES.length, 'a explicacao da Cidade fica guardada');
});

test('preferencia de nao mostrar mais e respeitada', () => {
  assert.equal(modeIntroEnabled({}), true);
  assert.equal(modeIntroEnabled(null), true);
  assert.equal(modeIntroEnabled({ [MODE_INTRO_OFF_PREF]: true }), false);
  assert.equal(modeIntroEnabled({ [MODE_INTRO_OFF_PREF]: false }), true);
});

test('janela mostra passos numerados, caixa de nao mostrar e botao de fechar', () => {
  const html = modeIntroView('vault', { off: false });
  assert.match(html, /VAULT/);
  assert.match(html, /Objetivo:/);
  assert.equal((html.match(/<li>/g) ?? []).length, MODE_INTROS.vault.steps.length);
  assert.match(html, /data-mode-intro-off(?! checked)/);
  assert.match(modeIntroView('city', { off: true }), /data-mode-intro-off checked/);
  assert.match(html, /data-mode-intro-close/);
  assert.equal(modeIntroView('x'), '');
});

test('faixa de troca tem o botao de reabrir a explicacao do modo atual', () => {
  const base = createGameState('bra');
  assert.match(modeSwitchBar(trocarDeModo(base, 'vault')), /data-action="mode-intro-open" data-mode="vault"/);
  assert.match(modeSwitchBar(trocarDeModo(base, 'city')), /data-action="mode-intro-open" data-mode="city"/);
  assert.match(modeSwitchBar(base), /data-mode="presidency"/);
});
