// Pre-carregamento em segundo plano: baixa as imagens de outros modos (Vault) uma por vez e com prioridade baixa,
// sem atrapalhar o modo em que o jogador esta. Quem troca de modo encontra tudo em cache; se ainda faltar algo, o
// gerenciador de sprites do proprio modo carrega na hora (comportamento de sempre).
export function createAssetPrefetcher(urls, { ImageClass = globalThis.Image, saveData = () => globalThis.navigator?.connection?.saveData === true } = {}) {
  const queue = [...new Set(urls)];
  let started = false;
  const next = () => {
    const url = queue.shift();
    if (!url) return;
    const image = new ImageClass();
    if ('fetchPriority' in image) image.fetchPriority = 'low';
    image.decoding = 'async';
    image.onload = next;
    image.onerror = next;
    image.src = url;
  };
  return {
    // Idempotente. Em "economia de dados" do navegador nao baixa nada alem do que o jogo pedir.
    start() {
      if (started || typeof ImageClass !== 'function' || saveData()) return false;
      started = true;
      next();
      return true;
    },
    get pending() { return queue.length; },
  };
}
