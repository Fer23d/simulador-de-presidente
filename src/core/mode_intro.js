// "Como funciona": explicacao curta de cada modo, mostrada quando o jogador troca para ele.
export const MODE_INTRO_OFF_PREF = 'modeIntroOff';

export const MODE_INTROS = Object.freeze({
  presidency: Object.freeze({
    icon: '🌍', title: 'WAR', subtitle: 'O mundo é o tabuleiro.',
    goal: 'Cumpra a sua missão secreta antes dos rivais. Quem conseguir primeiro vence.',
    steps: Object.freeze([
      ['Reforce', 'No começo do turno você recebe tropas para posicionar nos seus territórios.'],
      ['Ataque', 'Escolha um território seu com 2 ou mais tropas e um vizinho rival. Você decide quantas tropas enviar e quantos dados rolar (1 a 3), e vê a chance de conquista antes.'],
      ['Passe a vez', 'O turno tem tempo limitado. Quando acabar, a vez passa sozinha.'],
    ]),
    tip: 'Empate nos dados favorece a defesa. Fortificar custa 2 reforços e dá +1 ao melhor dado de quem defende. Dá para jogar neste aparelho, contra a IA ou online por link.',
  }),
  vault: Object.freeze({
    icon: '☢️', title: 'VAULT', subtitle: 'A vida depois da bomba.',
    goal: 'Comande a colônia subterrânea, mantenha todos vivos e conduza o abrigo até um dos finais.',
    steps: Object.freeze([
      ['Escolha o presidente do abrigo', 'Defina a profissão e a aparência de quem assume o comando.'],
      ['Mantenha o abrigo funcionando', 'Gere energia, comida, oxigênio e ciência com geradores, estufas, laboratório e suporte de vida. Cada morador consome oxigênio.'],
      ['Melhore as salas', 'Gaste sucata e ciência para subir as salas até o nível 5 e produzir mais.'],
      ['Avance os dias', 'Eventos e decisões surgem com o tempo e levam a um dos finais do Vault.'],
    ]),
    tip: 'Se o oxigênio ou a comida acabar, a colônia sofre. Equilibre os recursos antes de expandir.',
  }),
  city: Object.freeze({
    icon: '🏙️', title: 'CIDADE', subtitle: 'Reconstruir o mundo, construção por construção.',
    goal: 'Em 10 anos, faça a cidade crescer até a meta de população sem deixar os moradores se revoltarem.',
    steps: Object.freeze([
      ['Parta da Porta do Vault', 'Estradas ligam tudo à porta. Um prédio só funciona com estrada, energia e gente.'],
      ['Limpe o terreno', 'O solo começa contaminado. Purificadores limpam a área ao redor.'],
      ['Alimente e satisfaça', 'Cada cidadão consome comida e água. Com a felicidade muito baixa por muito tempo, vem a revolta.'],
      ['Controle o tempo', 'Pause ou acelere o calendário. Ao fim dos 10 anos você recebe o epílogo da cidade.'],
    ]),
    tip: 'Construa a economia antes de crescer: prédios têm custo de manutenção todo mês.',
  }),
});

export const getModeIntro = (modeId) => MODE_INTROS[modeId] ?? null;
export const modeIntroEnabled = (prefs) => prefs?.[MODE_INTRO_OFF_PREF] !== true;
