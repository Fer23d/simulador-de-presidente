import test from 'node:test';
import assert from 'node:assert/strict';

const store = () => { const map = new Map(); return { getItem: (k) => map.get(k) ?? null, setItem: (k, v) => map.set(k, String(v)), removeItem: (k) => map.delete(k) }; };
globalThis.location = { href: 'http://localhost/index.html', hash: '', search: '', pathname: '/index.html' };
globalThis.localStorage = store();
globalThis.sessionStorage = store();
const { createGameState } = await import('../src/core/game-state.js');
const { COMPETITIVE_COLORS, rematchMission, revealMissionTurn, startMissionMatch } = await import('../src/core/mission_mode.js');
const { WarRoom } = await import('../src/core/war_online.js');
const { connectWarRoom } = await import('../src/ui/war_network.js');
const { warScreenView } = await import('../src/ui/war_view.js');

const token = (n) => String(n).repeat(20);
const [GREEN, BLUE, PINK, YELLOW] = COMPETITIVE_COLORS;

test('sala: cada jogador entra com uma cor livre, pode trocar e nao pode pegar a de outro', () => {
  const room = new WarRoom(createGameState('bra'), 'Host', () => 0.3);
  room.join('Bia', token(1));
  room.join('Caio', token(2));
  assert.deepEqual(room.seats.map((seat) => seat.color), [GREEN, BLUE, PINK]);
  room.pickColor('player-2', YELLOW);
  assert.equal(room.seats[1].color, YELLOW);
  assert.throws(() => room.pickColor('player-3', YELLOW), /Bia já escolheu essa cor/);
  assert.throws(() => room.pickColor('player-3', '#123456'), /Cor inválida/);
  room.pickColor('player-3', BLUE);
  room.start();
  assert.deepEqual(room.state.missionMode.players.map((player) => player.color), [GREEN, YELLOW, BLUE]);
  assert.throws(() => room.pickColor('player-2', PINK), /já começou/);
  assert.deepEqual(room.snapshot('player-1').members.map((member) => member.color), [GREEN, YELLOW, BLUE]);
});

test('revanche da sala: mesma mesa e cores, missoes sorteadas de novo, so depois do fim', () => {
  const room = new WarRoom(createGameState('bra'), 'Host', () => 0.3);
  room.join('Bia', token(3));
  room.pickColor('player-2', PINK);
  assert.throws(() => room.rematch(), /ainda não terminou/);
  room.start();
  room.state = { ...room.state, missionMode: { ...room.state.missionMode, finished: true, winnerId: 'player-1' } };
  room.seats[1].connected = false;
  assert.throws(() => room.rematch(), /pelo menos 2/);
  room.seats[1].connected = true;
  const before = room.revision;
  room.rematch();
  const mode = room.state.missionMode;
  assert.equal(mode.finished, false);
  assert.equal(mode.active, true);
  assert.deepEqual(mode.players.map((player) => player.color), [GREEN, PINK]);
  assert.deepEqual(mode.players.map((player) => player.name), ['Host', 'Bia']);
  assert.ok(room.revision > before);
});

test('revanche local: mesmos nomes, cores, estilo e dificuldade; so quando a partida acabou', () => {
  const started = revealMissionTurn(startMissionMatch(createGameState('bra'), 3, ['Ana', 'Beto', 'Cida'], () => 0.4, { playStyle: 'bots', difficulty: 'hard', colors: [YELLOW, GREEN, BLUE] }));
  assert.equal(rematchMission(started), started, 'em andamento nao mexe');
  const finished = { ...started, missionMode: { ...started.missionMode, finished: true, winnerId: 'player-2' } };
  const again = rematchMission(finished);
  const mode = again.missionMode;
  assert.equal(mode.finished, false);
  assert.equal(mode.playStyle, 'bots');
  assert.equal(mode.difficulty, 'hard');
  assert.deepEqual(mode.players.map((player) => player.name), ['Ana', 'Beto', 'Cida']);
  assert.deepEqual(mode.players.map((player) => player.color), [YELLOW, GREEN, BLUE]);
  assert.equal(mode.turnNumber, 1);
  assert.match(again.notice, /Revanche/);
});

test('telas: lobby com seletor de cor (em uso desativada) e vitoria com Revanche so para o criador', () => {
  const base = createGameState('bra');
  const members = [{ id: 'player-1', name: 'Host', connected: true, color: GREEN }, { id: 'player-2', name: 'Bia', connected: true, color: BLUE }];
  const lobby = warScreenView(base, { online: { status: 'connected', host: true, started: false, playerId: 'player-1', members } });
  assert.equal((lobby.match(/data-action="war-online-color"/g) ?? []).length, 6);
  assert.match(lobby, /data-color="#35a7ff"[^>]*disabled/);
  assert.doesNotMatch(lobby, /data-color="#39ff14"[^>]*disabled/);
  const state = revealMissionTurn(startMissionMatch(base, 2, ['A', 'B'], () => 0.3));
  const finished = { ...state, missionMode: { ...state.missionMode, finished: true, winnerId: 'player-1' } };
  assert.match(warScreenView(finished, {}), /data-action="war-rematch"/);
  assert.match(warScreenView(finished, { online: { status: 'connected', host: true, started: true, playerId: 'player-1', members } }), /data-action="war-rematch"/);
  const guest = warScreenView(finished, { online: { status: 'connected', host: false, started: true, playerId: 'player-2', members } });
  assert.doesNotMatch(guest, /data-action="war-rematch"/);
  assert.match(guest, /Aguardando o criador/);
});

class FakeConnection {
  constructor() { this.handlers = {}; this.sent = []; this.open = true; }
  on(event, handler) { this.handlers[event] = handler; }
  send(message) { this.sent.push(message); }
  emit(event, payload) { this.handlers[event]?.(payload); }
}
const peers = [];
class FakePeer {
  constructor() { this.handlers = {}; this.destroyed = false; peers.push(this); queueMicrotask(() => this.handlers.open?.()); }
  on(event, handler) { this.handlers[event] = handler; }
  connect() { const connection = new FakeConnection(); this.last = connection; return connection; }
  destroy() { this.destroyed = true; }
}

test('rede: convidado escolhe cor pela conexao e o anfitriao confirma ou recusa', async () => {
  const session = await connectWarRoom({ name: 'Host', state: createGameState('bra'), onUpdate() {}, PeerClass: FakePeer });
  await new Promise((resolve) => setTimeout(resolve, 10));
  const peer = peers.at(-1);
  const connection = new FakeConnection();
  peer.handlers.connection(connection);
  connection.emit('data', { protocol: 3, type: 'hello', name: 'Bia', token: token(4) });
  assert.equal(connection.sent.at(-1).members.find((member) => member.id === 'player-2').color, BLUE);
  connection.emit('data', { protocol: 3, type: 'color', color: YELLOW });
  assert.equal(connection.sent.at(-1).members.find((member) => member.id === 'player-2').color, YELLOW);
  await new Promise((resolve) => setTimeout(resolve, 200));
  connection.emit('data', { protocol: 3, type: 'color', color: GREEN });
  assert.match(connection.sent.at(-1).message, /Host já escolheu essa cor/);
  session.pickColor(PINK);
  assert.equal(connection.sent.at(-1).members.find((member) => member.id === 'player-1').color, PINK);
  session.close();
});
