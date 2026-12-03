import test from 'node:test';
import assert from 'node:assert/strict';
import { createAssetPrefetcher } from '../src/core/asset_prefetch.js';

class FakeImage {
  static created = [];
  constructor() { FakeImage.created.push(this); this.fetchPriority = 'auto'; }
  set src(value) { this._src = value; }
  get src() { return this._src; }
}
const loaded = (image) => image.onload();

test('baixa uma imagem por vez, com prioridade baixa, na ordem e sem repetir', () => {
  FakeImage.created = [];
  const prefetch = createAssetPrefetcher(['a.webp', 'b.webp', 'a.webp', 'c.webp'], { ImageClass: FakeImage, saveData: () => false });
  assert.equal(prefetch.pending, 3, 'a repetida conta uma vez');
  assert.equal(prefetch.start(), true);
  assert.equal(FakeImage.created.length, 1, 'so a primeira comeca');
  assert.equal(FakeImage.created[0].src, 'a.webp');
  assert.equal(FakeImage.created[0].fetchPriority, 'low');
  loaded(FakeImage.created[0]);
  assert.equal(FakeImage.created[1].src, 'b.webp');
  FakeImage.created[1].onerror();
  assert.equal(FakeImage.created[2].src, 'c.webp', 'uma falha nao trava a fila');
  loaded(FakeImage.created[2]);
  assert.equal(FakeImage.created.length, 3);
  assert.equal(prefetch.pending, 0);
});

test('e idempotente e respeita a economia de dados do navegador', () => {
  FakeImage.created = [];
  const once = createAssetPrefetcher(['x.webp'], { ImageClass: FakeImage, saveData: () => false });
  assert.equal(once.start(), true);
  assert.equal(once.start(), false);
  assert.equal(FakeImage.created.length, 1);
  const economy = createAssetPrefetcher(['y.webp'], { ImageClass: FakeImage, saveData: () => true });
  assert.equal(economy.start(), false);
  assert.equal(FakeImage.created.length, 1, 'nada baixado em economia de dados');
  const semImagem = createAssetPrefetcher(['z.webp'], { ImageClass: undefined, saveData: () => false });
  assert.equal(semImagem.start(), false, 'ambiente sem Image nao quebra');
});

test('a abertura do War so espera a capa e o resto vem em segundo plano', async () => {
  const { readFile } = await import('node:fs/promises');
  const source = await readFile(new URL('../src/ui/dashboard.js', import.meta.url), 'utf8');
  assert.match(source, /getGameMode\(state\) === 'presidency' \? \[DEFAULT_ASSETS\.cover_art\]/);
  assert.match(source, /createAssetPrefetcher\(Object\.values\(DEFAULT_ASSETS\)\)/);
  assert.doesNotMatch(source, /Object\.assign\(new Image\(\), \{ src: DEFAULT_ASSETS\.(npc_walk_sheet|surface_fort)/, 'imagens do Vault so sao criadas sob demanda');
});
