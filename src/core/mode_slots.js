// Uma partida guardada por modo: ao trocar de modo, a partida atual nao se perde e da para voltar a ela depois.
import { getGameMode } from './levels.js';

export const SLOTS_KEY = 'simulador-presidente-slots-v1';
const MODE_IDS = ['presidency', 'vault', 'city'];

// Partida encerrada (vitoria, final, epilogo): nao vale a pena guardar para "continuar".
export function isRunFinished(state) {
  const mode = getGameMode(state);
  if (mode === 'city') return Boolean(state?.city?.result);
  if (mode === 'vault') return Boolean(state?.ending);
  return Boolean(state?.missionMode?.finished) || Boolean(state?.regime?.gameOver);
}

// Cada slot e o JSON da partida (texto), ou nada.
export function normalizeSlots(value) {
  return Object.fromEntries(MODE_IDS.map((id) => [id, typeof value?.[id] === 'string' && value[id].length > 2 ? value[id] : null]));
}

// No War sem partida iniciada (so o setup) nao ha nada para guardar.
const isRunEmpty = (state) => getGameMode(state) === 'presidency' && !state?.missionMode?.active;

export function saveToSlots(slots, state) {
  if (!state || isRunFinished(state) || isRunEmpty(state)) return normalizeSlots(slots);
  return { ...normalizeSlots(slots), [getGameMode(state)]: JSON.stringify({ ...state, lastSeenAt: Date.now() }) };
}

export function clearSlot(slots, mode) {
  return { ...normalizeSlots(slots), [mode]: null };
}

export const savedModeIds = (slots) => MODE_IDS.filter((id) => normalizeSlots(slots)[id]);

export function readSlots(storage = globalThis.localStorage) {
  try { return normalizeSlots(JSON.parse(storage?.getItem(SLOTS_KEY) ?? 'null')); } catch { return normalizeSlots(null); }
}

// Devolve false se o navegador recusou gravar (a troca segue, mas a partida nao fica guardada).
export function writeSlots(slots, storage = globalThis.localStorage) {
  try { storage.setItem(SLOTS_KEY, JSON.stringify(normalizeSlots(slots))); return true; } catch { return false; }
}
