import test from 'node:test';
import assert from 'node:assert/strict';
import { createGameState } from '../src/core/game-state.js';
import { COMPETITIVE_COLORS, assignPlayerColors, revealMissionTurn, startMissionMatch } from '../src/core/mission_mode.js';
import { WarRoom } from '../src/core/war_online.js';
import { warScreenView } from '../src/ui/war_view.js';

test('cor escolhida vale; repetida ou invalida cai nas cores livres, sem repetir', () => {
  const [a, b, c] = COMPETITIVE_COLORS;
  assert.deepEqual(assignPlayerColors(3, []), [a, b, c]);
  assert.deepEqual(assignPlayerColors(3, [c, a, b]), [c, a, b]);
  assert.deepEqual(assignPlayerColors(3, [c, c, 'x']), [c, a, b]);
  assert.equal(new Set(assignPlayerColors(6, ['#FF4D6D', '#ff4d6d'])).size, 6);
  const state = startMissionMatch(createGameState('bra'), 2, ['Ana', 'Beto'], () => 0.3, { colors: [COMPETITIVE_COLORS[4], COMPETITIVE_COLORS[0]] });
  assert.deepEqual(state.missionMode.players.map((player) => player.color), [COMPETITIVE_COLORS[4], COMPETITIVE_COLORS[0]]);
});

test('setup tem um seletor de cor por jogador, com a cor padrao marcada', () => {
  const html = warScreenView(createGameState('bra'), {});
  assert.equal((html.match(/data-war-colors="/g) ?? []).length, 6);
  assert.equal((html.match(/data-action="war-color"/g) ?? []).length, 36);
  assert.equal((html.match(/aria-pressed="true"/g) ?? []).length >= 6, true);
});

test('vitoria revela a missao e o progresso de cada jogador', () => {
  const state = revealMissionTurn(startMissionMatch(createGameState('bra'), 3, ['Ana', 'Beto', 'Cida'], () => 0.3));
  const finished = { ...state, missionMode: { ...state.missionMode, finished: true, winnerId: 'player-2' } };
  const html = warScreenView(finished, {});
  assert.match(html, /Missões reveladas/);
  assert.equal((html.match(/<li class="[^"]*" style="--command-color/g) ?? []).length >= 3, true);
  assert.match(html, /Beto · venceu/);
  assert.doesNotMatch(warScreenView(state, {}), /Missões reveladas/);
});

test('online: missoes ficam secretas durante a partida e abertas no fim', () => {
  const room = new WarRoom(createGameState('bra'), 'Host', () => 0.3);
  room.join('Guest', 'b'.repeat(20));
  room.start();
  const secret = room.snapshot('player-2').mode.players.find((player) => player.id !== 'player-2');
  assert.equal(secret.mission.kind, 'secret');
  room.state = { ...room.state, missionMode: { ...room.state.missionMode, finished: true, winnerId: room.state.missionMode.players[0].id } };
  const open = room.snapshot('player-2').mode.players.find((player) => player.id !== 'player-2');
  assert.notEqual(open.mission.kind, 'secret');
});
