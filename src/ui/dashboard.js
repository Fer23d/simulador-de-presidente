import { COUNTRIES } from '../data/countries.js';
import { battleOddsHtml, isWarPhase, warScreenView } from './war_view.js';
import { getVoteForecast } from '../core/congress.js';
import { BUDGET_LIMITS, NEUTRAL_INTEREST_RATE, getDebtStatus, projectBudget, summarizeInflation } from '../core/economy.js';
import { UNREST_ACTIONS, getUnrestActionStatus } from '../core/unrest_actions.js';
import { ACHIEVEMENTS, ACHIEVEMENTS_KEY, createAchievementStore, findNewAchievements, recordAchievements } from '../core/achievements.js';
import { COUNTRY_PATHS, COUNTRY_POINTS, LAND_BACKGROUND, MAP_REGIONS } from '../data/world_map.js';
import { evaluateGoals, normalizeYearGoals, normalizeYearReports } from '../core/year_report.js';
import { TITLES, TITLE_ORDER, getActiveTitles, ORG_NAME_MAX, ORG_MIN_ANNEXED, getAnnexedCount, getOrgNameSuggestions, getOriginalName, getRenameStatus, normalizeReputation } from '../core/identity.js';
import { SPECIALTIES, SPECIALTY_ORDER, accessLabel, describeMonthly, getAccess, getSpecialties, getSupply } from '../core/specialties.js';
import { EQUIPMENT_BRANCHES, EQUIPMENT_LIST, isLandlocked } from '../data/military_equipment.js';
import { EQUIPMENT_BY_BRANCH, getAbroad, getAbroadTotal, getBuyStatus, getOwned, listDestinations } from '../core/equipment.js';
import { describeThreat, getAttackChance, getDefenseScore } from '../core/territory_defense.js';
import { getCapitalStatus } from '../core/capital.js';
import { describePressure, getPlayerNuclearPressure, getPrograms, getRaceActionStatus, normalizeNuclearRace } from '../core/nuclear_race.js';
import { MIN_ATTACK_SHARE, describeOdds, getAttackStatus, getBaseForce, getReinforcementStatus, normalizeOffensives } from '../core/offensives.js';
import { getCapitalId } from '../core/deployments.js';
import { CITY_MODE_ENABLED, MODES, MODES_DONE_PREF, canSwitchMode, markModeDone, normalizeModesDone } from '../core/mode_switch.js';
import { modeSwitchBar, modeSwitchButtons, modeSwitchRow } from './mode_switch_ui.js';
import { clearSlot, readSlots, savedModeIds, saveToSlots, writeSlots } from '../core/mode_slots.js';
import { MODE_INTRO_OFF_PREF, modeIntroEnabled } from '../core/mode_intro.js';
import { mountModeIntro } from './mode_intro_ui.js';
import { createAssetPrefetcher } from '../core/asset_prefetch.js';
import { QUALITY_LEVELS, SCALE_MAX, SCALE_MIN, SCALE_STEP, normalizeImageSettings } from '../core/image_settings.js';
import { RANKING_KEY, addRankingEntry, computeScore, makeRankingEntry, normalizeRanking } from '../core/score.js';
import { LEVEL_NAMES, OPS, canInstallAgain, getInstallStatus, getIntel, getLevel as getSpyLevel, getOpStatus, listNetworks } from '../core/spy_network.js';
import { MAX_EMBASSIES, getHireStatus, getUpkeep, hasEmbassy, listEmbassies } from '../core/embassies.js';
import { DIFFICULTY_LIST, getDifficulty } from '../core/difficulty.js';
import { CHALLENGE_LIST, MAX_ACTIVE_CHALLENGES, getChallengeStatus, getChallengeValue, normalizeChallenges } from '../core/challenges.js';
import { NEWS_KINDS, normalizeWorldNews } from '../core/world_news.js';
import { DONATION_ONU_BONUS, DONATION_RELATION_BONUS, PUPPET_ONU_BONUS, getDonationTargets, getReleaseStatus } from '../core/territory_release.js';
import { MAX_PROXY_ORDERS, getProxyContractors, getProxyStatus, PLEDGE_MONTHS, getContractWarnings, normalizeContracts, ONU_PENALTY, SPONSOR_RELATION_BONUS } from '../core/war_contracts.js';
import { MISSION_LIST, MISSIONS } from '../data/historical_missions.js';
import { describeMissionTime, getMissionStatus, getProgress, getTargets, normalizeMissions } from '../core/historical_missions.js';
import { COALITION_MAX_MEMBERS, MAX_ACTIVE_PACTS, PACT_YEARS, AWAKEN_ANNEXATIONS, coalitionColor, getAnnexedByRivals, getCoalitionOf, getPact, getPactChance, getPactStatus, isAwake, listPacts, normalizeWorldOrder, getBribeStatus, getInviteStatus, getPlayerBloc, getLiberationStatus, getRenewStatus, getRivalTargets, getPactTradeBonus, PLAYER_BLOC_MAX_ALLIES } from '../core/world_order.js';
import { LOAN_MONTHS, REINFORCEMENT_CAP, getAlliedForcesPower, getContingent, getDeployStatus, getDeployed, getDeploymentKind, getRequestStatus, getTerritoryLoyalty, normalizeDeployments, troopsPower, UPKEEP_RATE } from '../core/deployments.js';
import { CONCESSIONS, DIVERSIFY_CAP, describeRisk, getAppealChance, getMonthlyTradeWarLoss, getNegotiationChance, getTradeWarActionStatus, getTradeWarMitigation, getTradeWarRisk, normalizeTradeWar } from '../core/trade_war.js';
import { SUMMITS, getSummitChance, normalizeDiplomacyLife } from '../core/diplomacy_life.js';
import { OPPOSITION_BILLS, getBlocLoyalty, normalizeCongressLife } from '../core/congress_life.js';
import { CAMPAIGN_ACTIONS, getCampaignActionStatus, getPollingShare, hasElections, isCampaign, monthsToElection, normalizeElection } from '../core/elections.js';
import { LAWS } from '../core/laws.js';
import { TECHNOLOGIES } from '../core/technology.js';
import { MILITARY_TECHNOLOGIES } from '../core/tech_tree.js';
import { NUCLEAR_PLAN_COST, calculateMilitaryMaintenance } from '../core/military.js';
import { calculateInternalMaintenance } from '../core/infrastructure.js';
import { MINISTERS } from '../core/ministers.js';
import { getRoomEconomyProfile, getRoomStorageCapacity, getRoomUpgradeCosts } from '../core/bunker_economy.js';
import { getFactionSupport } from '../core/factions.js';
import { SECTOR_DEFS, SECTOR_IDS, getEmploymentShares, normalizeSectors } from '../core/sectors.js';
import { canPromulgarConstituicao } from '../core/constitution.js';
import { RESOLUTIONS } from '../core/un_assembly.js';
import { getStoryEvent } from '../core/story_engine.js';
import { resolvePresidentialBriefing } from '../core/presidential_briefing.js';
import { getUiLanguage, languageOptionLabel, monthName, translateDom, translateUiText, uiText } from '../core/i18n.js';
import { getLeaderName, getPlayerDisplayName, SUPPORTED_LANGUAGES } from '../core/player_profile.js';
import { COUNCIL_LEADERS } from '../core/vault_council.js';
import { checkStoryChapters, LORE_CHAPTERS, STORY_NOTICE } from '../core/story_lore.js';
import { INTERNAL_PROJECTS } from '../core/infrastructure.js';
import { broadcastShelterSignal, buildShelterRoom, calculateShelterCapacity, equipShelterGuard, findBuildSlots, getRoom, getShelterBuildCost, INITIAL_SHELTER_GRID, repairShelterGenerator, SHELTER_TYPES, upgradeShelterRoom, useShelterMedkit } from '../core/shelter_engine.js';
import { createRpgBunkerEngine } from '../core/rpg_bunker.js';
import { adoptLayd, hasLayd, isLaydVisible } from '../core/companion.js';
import { advanceLaydEscape, ESCAPE_STAGES, applyVaccine, buyRation, divertFood, DOSE_SCRAP_COST, getLaydStatus, RATION_SCRAP_COST, resolveLaydDiscovery, SUSPICION_LIMIT, toggleHideLayd } from '../core/layd_care.js';
import { canTrade, describeOffer, getMarketTier, getStock, hasMarketSuit, isMarketOpen, MARKET_GOODS, MARKET_PRICE_STEP, tradeAtMarket } from '../core/market.js';
import { playBark } from '../core/dog_sound.js';
import { calculateSuppression, canResolveWastelandEvent, detainRebel, dismissExpeditionReport, getWastelandEvent, resolveWastelandEvent, startExpedition } from '../core/game_mechanics.js';
import { advanceEnvironmentCycle } from '../core/environment.js';
import { advanceLootboxClick, collectExpeditionLoot, createExpeditionLocation, openExpeditionLootbox, resolveExpeditionLocation } from '../core/expeditions.js';
import { playLootboxSound } from '../core/lootbox_renderer.js';
import { createPresidentSelectionMenu } from '../core/menu.js';
import { getWeather } from '../core/weather.js';
import { applyOfflineProgress, dismissOfflineReport } from '../core/offline.js';
import { arriveAtMission, getMissionReward, getMissionStory, isMissionPending } from '../core/missions.js';
import { DAYS_PER_MONTH, getVaultDay, getVaultDayOfMonth } from '../core/vault_time.js';
import { CITY_OBJECTIVES, getCityObjective, startCity, CITY_ORIGINS } from '../core/city.js';
import { transicionarParaWasteland } from '../core/wasteland.js';
import { cityEpilogueView, cityView, createCityController } from './city_ui.js';
import { awardXp, describeLevelGate, getGameMode, getLevel, getNewLevelEntries } from '../core/levels.js';
import { levelTabView, levelToastParts, levelTrackView } from './level_ui.js';
import { DOOR_OPENS_AT_MONTH } from '../core/endings.js';
import { getGeneratorFuelPlan, getOilSaleOffer, sellOil, toggleGeneratorFuel } from '../core/oil_economy.js';
import { getLightingGenerators, getPowerBudget, ROOM_ENERGY_DRAW } from '../core/power.js';
import { buildOilDerrick, collectOil, formatDuration, getDerrickBuildCost, getDerrickStatus, normalizeOilField, OIL_LEVELS, OIL_MAX_LEVEL, upgradeOilDerrick } from '../core/oil.js';
import { drawOilDerrickPreview } from '../core/oil_renderer.js';
import { assignGarrison, buildFort, dismissRaid, FORT_LEVELS, FORT_MAX_LEVEL, getArmySoldiers, getFortStatus, getThreatEstimate, RECRUIT_BATCH, RECRUIT_COST, recruitSoldiers, upgradeFort } from '../core/defense.js';
import { drawFortPreview, drawRaidBattle, RAID_ANIMATION_MS } from '../core/defense_renderer.js';
import { getIntroScenes } from '../core/intro_story.js';
import { completeTutorialStep, createTutorial, getContextTip, getTutorialPhase, getTutorialStep, markTipSeen, restartTutorial, setTutorialEnabled, syncTutorial } from '../core/tutorial.js';
import { createAudioEngine, getMusicMood, isStormWeather, normalizeAudioSettings } from '../core/audio.js';
import { chooseEnding, createTrophies, ENDINGS, getEndingOptions, getEndingStory, getForcedEnding, isDoorOpen, recordTrophy } from '../core/endings.js';
import { createSurfaceSectors, getExplorationPercent, getSectorExpedition, getSurfaceMap, SECTOR_TYPES } from '../core/surface_map.js';
import { createEncyclopedia, detectDiscoveries, ENCYCLOPEDIA_CATEGORIES, ENCYCLOPEDIA_ENTRIES, getEncyclopediaProgress, recordDiscoveries } from '../core/encyclopedia.js';
import { applyDialoguePacification } from '../core/dialogues.js';
import { DIALOGUE_CHAR_INTERVAL_MS, isDialogueTextComplete, renderDialogueView } from './dialogue_renderer.js';
import { equipSkin, getPresidentClassModifiers, getSkin, isSkinAvailableForClass, isSkinRequirementMet, PRESIDENT_CLASSES, PRESIDENT_SKINS, purchaseSkin, SKIN_RARITIES, startGame } from '../core/player_state.js';
import { createEntitlements, getActiveTrial, startSkinTrial } from '../core/store.js';
import { AssetManager, DEFAULT_ASSETS, drawSkinPreview } from '../core/sprite_engine.js?v=2026-11-06-life-support-static';
import { createOnboarding, getBootTips, getStoryScenes, guessLanguage, MIN_BOOT_MS, onboardingText, ONBOARDING_KEY } from '../core/onboarding.js';
import { bootScreenView, profileOnboardingView, storyOnboardingView } from './onboarding_ui.js';
import { drawCoverArt } from '../core/cover_art.js';
import { expireMissionTurn, extendMissionDeadline, renewMissionDeadline, advanceMissionTurn, canAttackTerritory, conquerTerritory, continueBattle, exitMissionMatch, fortifyTerritory, getCompetitivePlayer, getCompetitivePlayerColor, getCountryOwner, getCurrentMissionPlayer, getMissionProgress, getRegionLabel, mobilizeTroops, retreatBattle, revealMissionTurn, rematchMission, startMissionMatch } from '../core/mission_mode.js';
import { createBotRunner } from '../core/war_ai.js';
import { applyWarSnapshot } from '../core/war_online.js';
import { connectWarRoom, getRoomFromUrl } from './war_network.js';
import {
  advanceMonth,
  advanceDay,
  absorverPaisParaUniao,
  dismissMinister,
  comprarBlindado,
  comprarCaca,
  comprarMaterialMilitar,
  comprarNavio,
  attemptAutogolpe,
  executarAutoGolpe,
  resolverAutoGolpe,
  answerCongressDemand,
  answerOppositionBill,
  answerInspection,
  acaoGuerraComercial,
  enviarTropas,
  retirarTropas,
  comprarItem,
  enviarEquipamento,
  retirarEquipamento,
  pedirTropas,
  atacarDaBase,
  proporNaoProliferacao,
  proporPacto,
  romperPacto,
  responderPacto,
  responderContrato,
  encomendarAtaque,
  aceitarMissao,
  abandonarMissao,
  fecharEpilogoMissao,
  renovarPacto,
  subornarMembro,
  convidarParaBloco,
  tirarDoBloco,
  dissolverBloco,
  libertarPais,
  soltarComoFantoche,
  aceitarDesafio,
  instalarAgente,
  operacaoEspionagem,
  contratarEmbaixador,
  demitirEmbaixador,
  abandonarDesafio,
  doarTerritorio,
  sabotarProgramaNuclear,
  suspenderOfensiva,
  pedirReforcos,
  mudarSedeDoGoverno,
  renomearOrganizacao,
  restaurarNomeOriginal,
  answerSummit,
  applyElectionAction,
  applyUnrestAction,
  changeTax,
  createGameState,
  decretarRevolucaoSocialista,
  financiarRebeldes,
  fundNuclear,
  iniciarPlanoNuclear,
  importarRecursos,
  insultarNacao,
  dispensarAlertaHostil,
  hireMinister,
  resolvePeaceTreaty,
  createLeague,
  inviteToLeague,
  exigirAnexacao,
  hydrateGameState,
  negotiate,
  criarLiga,
  proposeTreaty,
  researchTechnology,
  respondArticle5,
  resolveEvent,
  recrutarSoldado,
  imporSancao,
  lancarAtaqueNuclear,
  sabotar,
  setBudget,
  startWar,
  voteLaborLaw,
  confirmarVotoSim as confirmarVotoLei,
  votarNaONU,
  lancarCiberataque,
  automatizarIndustria,
  construirProjetoInterno,
  construirMegaVault,
  construirProjetoWasteland,
  enviarBatedoresWasteland,
  executarFalsaBandeira,
  iniciarProjetoMaoMorta,
  lancarVirusSintetico,
  promulgarNovaConstituicao,
  autorizarAniquilacaoNuclear,
  canAutorizarAniquilacaoNuclear,
  candidatarJogosMundiais,
  estatizarMegacorporacoes,
  recusarJogosMundiais,
  desviarFundosParaCaixa2,
  destruirDoHelicoptero,
  fugirEmSilencio,
  afundarComONavio,
  infiltrarSosiaLider,
  reivindicarSitioNegro,
  escolherSitioNegro,
  pesquisarTecnologiaMilitar,
  dispensarHistoria,
  registrarEventoHistorico,
  updatePlayerProfile,
  trocarDeModo,
} from '../core/game-state.js?v=2026-11-24-war-online';

const STORAGE_KEY = 'simulador-presidente-state-v1';
// A enciclopedia fica fora do save da partida para sobreviver a uma Nova Partida.
const ENCYCLOPEDIA_KEY = 'simulador-presidente-enciclopedia-v1';
// Direitos de uso da Loja do Vault (skins premium); também ficam fora do save da partida.
const STORE_KEY = 'simulador-presidente-loja-v1';
// Finais já vistos (trofeus), guardados na conta para sobreviver a Nova Partida.
const TROPHIES_KEY = 'simulador-presidente-trofeus-v1';
const AUDIO_KEY = 'simulador-presidente-audio-v1';
// O progresso do tutorial fica fora do save: quem já aprendeu não repete a cada Nova Partida.
const TUTORIAL_KEY = 'simulador-presidente-tutorial-v1';
const UI_PREFS_KEY = 'simulador-presidente-ui-v1';
function readUiPrefs() {
  try { const value = JSON.parse(localStorage.getItem(UI_PREFS_KEY) ?? '{}'); return value && typeof value === 'object' ? value : {}; } catch { return {}; }
}
function writeUiPref(key, value) {
  try { localStorage.setItem(UI_PREFS_KEY, JSON.stringify({ ...readUiPrefs(), [key]: value })); } catch { /* so nesta sessao */ }
}

function oilStatRow(label, value, max, nextValue = null, unit = '') {
  const percent = max > 0 ? Math.round(Math.min(1, value / max) * 100) : 0;
  const gain = nextValue !== null && nextValue > max ? `<span class="oil-stat-gain">→ ${formatNumber.format(nextValue)}${unit} (+${formatNumber.format(nextValue - max)})</span>` : '';
  return `<div class="oil-stat"><span class="oil-stat-label">${label}</span><span class="oil-stat-bar"><span style="width:${percent}%"></span></span><span class="oil-stat-value">${formatNumber.format(value)}${unit}${max !== value ? ` / ${formatNumber.format(max)}${unit}` : ''}</span>${gain}</div>`;
}

// Parte do painel que muda com o tempo (tanque enchendo, obra correndo); o dashboard a redesenha a cada segundo.
export function oilDerrickLiveView(state, slot, now = Date.now()) {
  const field = normalizeOilField(state.oil_derricks);
  const status = getDerrickStatus(field[slot], now);
  if (!status) {
    const cost = getDerrickBuildCost(state);
    const first = OIL_LEVELS[1];
    return `<div class="oil-stats">${oilStatRow('PRODUÇÃO', first.ratePerMinute, first.ratePerMinute, null, '/min')}${oilStatRow('TANQUE', first.capacity, first.capacity)}</div><p class="oil-status">&gt; Montagem: ${formatDuration(first.buildMs)}. Depois disso a sonda bombeia sozinha, mesmo com você longe.</p><div class="action-row oil-actions"><button type="button" class="primary-action" data-action="oil-build" data-slot="${slot}" ${cost !== null && state.scrap >= cost ? '' : 'disabled'}>[ PERFURAR: ${cost === null ? '—' : formatNumber.format(cost)} SUCATAS ]</button><button type="button" class="quiet-action" data-action="close-bunker-modal">[ VOLTAR AO VAULT ]</button></div>`;
  }
  const next = status.next;
  const stats = `<div class="oil-stats">${oilStatRow('PRODUÇÃO', status.ratePerMinute, status.ratePerMinute, next?.ratePerMinute ?? null, '/min')}${oilStatRow('TANQUE', status.stored, status.capacity, next?.capacity ?? null)}</div>`;
  const line = status.upgrading
    ? `<p class="oil-status is-working">&gt; ${status.building ? 'MONTANDO A SONDA' : `OBRA PARA O NÍVEL ${status.level}`} · FALTAM ${formatDuration(status.upgradeRemainingMs)}</p><span class="oil-progress"><span style="width:${Math.round(status.upgradeProgress * 100)}%"></span></span>`
    : status.full ? '<p class="oil-status is-full">&gt; TANQUE CHEIO. A sonda parou: recolha o petróleo.</p>'
      : `<p class="oil-status">&gt; Bombeando ${status.ratePerMinute} barris por minuto.</p>`;
  const oilAvailable = (Number(state.oil) || 0) + status.stored;
  const upgrade = next
    ? `<button type="button" class="primary-action oil-upgrade" data-action="oil-upgrade" data-slot="${slot}" ${state.scrap >= next.scrap && oilAvailable >= next.oil ? '' : 'disabled'}>[ MELHORAR P/ NÍVEL ${next.level} ]<small>${formatNumber.format(next.scrap)} sucatas${next.oil ? ` · ${formatNumber.format(next.oil)} barris` : ''} · ⏱ ${formatDuration(next.buildMs)}</small></button>`
    : status.upgrading ? '' : '<span class="oil-max">★ NÍVEL MÁXIMO ★</span>';
  const collect = status.stored > 0 ? `<button type="button" class="primary-action" data-action="oil-collect" data-slot="${slot}">[ RECOLHER ${formatNumber.format(status.stored)} BARRIS ]</button>` : '';
  return `${stats}${line}<div class="action-row oil-actions">${collect}${upgrade}<button type="button" class="quiet-action" data-action="close-bunker-modal">[ VOLTAR AO VAULT ]</button></div>`;
}

// Cuidados com Layd: saúde, ração, vacinas e a desconfianca do povo do Vault.
export function laydCareView(state, inClinic = false) {
  const status = getLaydStatus(state);
  if (!status || status.phase === 'dead' || status.phase === 'gone') return '';
  const bar = (label, value, max, tone) => `<div class="layd-stat"><span>${label}</span><span class="layd-bar ${tone}"><span style="width:${Math.round(Math.max(0, Math.min(1, value / max)) * 100)}%"></span></span><b>${Math.round(value)}${max === 100 ? '%' : '/' + max}</b></div>`;
  const phaseText = {
    healthy: status.monthsToSick > 0 ? `Saudável. Ela passou muito tempo lá fora: os sintomas devem aparecer em ${status.monthsToSick} ${status.monthsToSick === 1 ? 'mês' : 'meses'}.` : 'Saudável por enquanto.',
    sick: 'DOENTE: radiação. Ela precisa de 4 doses de vacina, uma por mês.',
    cured: 'Curada. A radiação perdeu.',
  }[status.phase];
  const clinicButton = status.phase === 'sick'
    ? `<button type="button" class="primary-action" data-action="layd-vaccine" data-clinic="${inClinic ? 1 : 0}" ${inClinic && status.canDose ? '' : 'disabled'}>[ APLICAR VACINA: ${DOSE_SCRAP_COST} SUCATAS ]<small>${inClinic ? (status.vaccines ? `tem ${status.vaccines} vacina(s)` : 'sem vacinas: procure no laboratório') : 'só na Sala de Tratamento'}</small></button>` : '';
  const suspicionTone = status.suspicion >= 70 ? 'is-danger' : status.suspicion >= 40 ? 'is-warn' : '';
  return `<div class="layd-care" data-layd-care><p class="eyebrow">/// 🐕 LAYD ///</p><p class="oil-status">&gt; ${phaseText}</p><div class="layd-stats">${bar('SAÚDE', status.health, 100, status.health < 40 ? 'is-danger' : '')}${bar('RAÇÃO', status.ration, 12, status.ration <= 1 ? 'is-danger' : '')}${status.phase === 'cured' ? '' : bar('VACINAS', status.doses, status.dosesNeeded, '')}${bar('DESCONFIANÇA DO VAULT', status.suspicion, SUSPICION_LIMIT, suspicionTone)}</div><p class="fort-last">Escolhas: ${status.choices.layd} por Layd · ${status.choices.vault} pelo Vault${status.hidden ? ' · ESCONDIDA' : ''}</p><div class="action-row oil-actions">${clinicButton}<button type="button" class="quiet-action" data-action="layd-buy-ration" ${state.scrap >= RATION_SCRAP_COST ? '' : 'disabled'}>[ COMPRAR RAÇÃO: ${RATION_SCRAP_COST} SUCATAS ]</button><button type="button" class="quiet-action" data-action="layd-divert-food">[ DESVIAR COMIDA DO VAULT ]<small>+desconfiança</small></button><button type="button" class="quiet-action" data-action="layd-hide">[ ${status.hidden ? 'TIRAR LAYD DO ESCONDERIJO' : 'ESCONDER LAYD NA SUÍTE'} ]</button></div></div>`;
}

// O povo descobriu Layd: fugir com ela pela Porta ou entrega-la ao Vault.
export function laydDiscoveryView(state) {
  const status = getLaydStatus(state);
  const health = status ? ` Ela está com ${Math.round(status.health)}% de saúde.` : '';
  return `<section class="door-dialog" role="dialog" aria-modal="true" aria-labelledby="layd-discovery-title"><p class="story-classification">/// A DESCOBERTA ///</p><h2 id="layd-discovery-title">ELES SABEM</h2><p class="door-intro">Era para ser uma noite comum. Uma voz bateu na porta da suíte, depois outra, depois dezenas. Alguém tinha contado as latas, alguém tinha contado as ampolas, e todos tinham contado as mentiras. Layd, atrás das suas pernas, não rosnou. Do corredor vem uma única pergunta: "Você escolheu ela em vez de nós?"</p><div class="door-choices"><button type="button" class="door-choice" data-action="layd-flee"><span class="door-choice-icon">🚪</span><strong>[ PEGAR LAYD E FUGIR PELA PORTA ]</strong><small>O Vault te perde. Você e ela abrem a Porta e vão embora para o Ermo.</small></button><button type="button" class="door-choice" data-action="layd-surrender"><span class="door-choice-icon">🐕</span><strong>[ ENTREGAR LAYD AO VAULT ]</strong><small>O povo te perdoa e você continua no comando. Layd é levada embora.${health}</small></button></div></section>`;
}

// Mercado Sombrio: troca de mercadorias na superficie, so para quem veste o Traje Antirradiação.
// Reputação com o comboio: estrelas, desconto e o que o próximo nivel libera.
export function marketReputationView(state) {
  const rep = Math.max(0, Math.min(100, Number(state.market_rep) || 0));
  const tier = getMarketTier(rep);
  const stars = Array.from({ length: 4 }, (_, index) => `<span class="${index < tier ? 'is-on' : ''}">★</span>`).join('');
  const discount = Math.round(MARKET_PRICE_STEP * tier * 100);
  const next = tier >= 4 ? 'Reputação máxima.' : tier === 0 ? 'Nível 1 libera combustível refinado.' : tier === 2 ? 'Nível 3 libera a reforma de gerador.' : 'Cada troca aumenta a reputação.';
  return `<p class="market-rep" data-market-rep><span class="oil-stars">${stars}</span> REPUTAÇÃO COM O COMBOIO: NÍVEL ${tier} · ${discount ? `${discount}% de vantagem nos preços` : 'sem vantagem ainda'} · ${next}</p>`;
}

export function marketView(state, skinId = state.equippedSkin) {
  const market = state.dark_market;
  const suited = hasMarketSuit(skinId);
  const header = `<p class="eyebrow">/// SUPERFÍCIE · MERCADO SOMBRIO ///</p><h2 id="market-title">${escapeHtml(market?.merchant ?? 'Mercador')}</h2>`;
  if (!isMarketOpen(state)) {
    return `<section class="bunker-dialog oil-dialog market-dialog" role="dialog" aria-modal="true" aria-labelledby="market-title">${header}<p class="oil-status">&gt; O comboio já foi embora. Ele fica apenas 3 dias por mês e volta no próximo ciclo.</p><div class="action-row oil-actions"><button type="button" class="quiet-action" data-action="close-bunker-modal">[ VOLTAR AO VAULT ]</button></div></section>`;
  }
  const stock = ['oil', 'food', 'energy', 'oxygen', 'medkits', 'weapons'].map((res) => `<span>${MARKET_GOODS[res].icon} ${formatNumber.format(getStock(state, res))}</span>`).join('');
  const gate = suited
    ? '<p class="oil-status is-working">&gt; TRAJE ANTIRRADIAÇÃO ATIVO: você aguenta a superfície. Negocie rápido.</p>'
    : '<p class="oil-status market-locked">&gt; SEM PROTEÇÃO: a radiação da superfície mata. Equipe o Traje Antirradiação (guarda-roupa) para negociar.</p>';
  const rows = market.offers.map((offer) => {
    const text = describeOffer(offer, state.market_rep);
    const check = canTrade(state, offer.id, skinId);
    return `<div class="market-offer${offer.kind === 'special' ? ' is-special' : ''}"><span class="market-icon">${text.icon}</span><span class="market-deal"><b>${escapeHtml(text.give)}</b> ➜ <b>${escapeHtml(text.get)}</b><small>restam ${offer.left} trocas</small></span><button type="button" class="${offer.kind === 'sell' ? 'quiet-action' : 'primary-action'}" data-action="market-trade" data-offer="${escapeHtml(offer.id)}" ${check.ok ? '' : `disabled title="${escapeHtml(check.reason)}"`}>[ ${offer.kind === 'sell' ? 'VENDER' : 'COMPRAR'} ]</button></div>`;
  }).join('');
  return `<section class="bunker-dialog oil-dialog market-dialog" role="dialog" aria-modal="true" aria-labelledby="market-title">${header}<p class="oil-reserve">🔩 ${formatNumber.format(state.scrap ?? 0)} SUCATAS</p><div class="market-stock">${stock}</div>${marketReputationView(state)}${gate}<div class="market-offers">${rows}</div><div class="action-row oil-actions"><button type="button" class="quiet-action" data-action="close-bunker-modal">[ VOLTAR AO VAULT ]</button></div></section>`;
}

function fortStatRow(label, value, nextValue = null, max = null) {
  return oilStatRow(label, value, max ?? value, nextValue);
}

// Parte viva do painel do Forte: obra, guarnição e ameaca mudam enquanto ele está aberto.
export function fortLiveView(state, now = Date.now()) {
  const status = getFortStatus(state.surface_fort, now);
  const army = getArmySoldiers(state);
  const threat = getThreatEstimate(state);
  const recruit = `<button type="button" class="quiet-action" data-action="fort-recruit" ${state.scrap >= RECRUIT_COST ? '' : 'disabled'}>[ RECRUTAR ${RECRUIT_BATCH}: ${RECRUIT_COST} SUCATAS ]</button>`;
  if (!status) {
    const first = FORT_LEVELS[1];
    const canBuild = state.scrap >= first.scrap && (state.oil ?? 0) >= first.oil;
    return `<div class="oil-stats">${fortStatRow('MURALHA', first.wall)}${fortStatRow('TORRES', first.turrets)}${fortStatRow('GUARNIÇÃO', first.capacity)}</div>${threat ? `<p class="fort-threat is-danger">&gt; AMEAÇA: ${escapeHtml(threat.faction)} · força estimada ${threat.power}. Sem Forte, a defesa é 0.</p>` : ''}<p class="oil-status">&gt; Os saqueadores do Ermo cobiçam o seu petróleo. Erga o Forte e ponha soldados do exército nele.</p><div class="action-row oil-actions"><button type="button" class="primary-action" data-action="fort-build" ${canBuild ? '' : 'disabled'}>[ ERGUER FORTE ]<small>${first.scrap} sucatas · ${first.oil} barris · ⏱ ${formatDuration(first.buildMs)}</small></button><button type="button" class="quiet-action" data-action="close-bunker-modal">[ VOLTAR AO VAULT ]</button></div>`;
  }
  const next = status.next;
  const stats = `<div class="oil-stats">${fortStatRow('DEFESA', status.defense, next?.defense ?? null)}${oilStatRow('GUARNIÇÃO', status.garrison, status.capacity, next?.capacity ?? null)}${fortStatRow('MURALHA', status.wall, next?.wall ?? null)}${fortStatRow('TORRES', status.turrets, next?.turrets ?? null)}</div>`;
  const threatLine = threat ? `<p class="fort-threat ${status.defense >= threat.power ? 'is-safe' : 'is-danger'}">&gt; AMEAÇA: ${escapeHtml(threat.faction)} · força estimada ${threat.power} · sua defesa ${status.defense}</p>` : '<p class="fort-threat is-safe">&gt; Nenhuma facção hostil no Ermo por enquanto.</p>';
  const last = state.raid_log?.[0];
  const lastLine = last ? `<p class="fort-last">Último ataque (mês ${last.turn}): ${last.won ? 'VITÓRIA' : 'DERROTA'} contra ${escapeHtml(last.faction)}.</p>` : '';
  const quietMonths = Math.max(0, (Number(state.raidCooldownUntilTurn) || 0) - (Number(state.wasteland_turn) || 0));
  const cooldownLine = quietMonths ? `<p class="fort-last">&gt; BATEDORES EM REORGANIZAÇÃO: sem nova incursão por ${quietMonths} ${quietMonths === 1 ? 'mês' : 'meses'}.</p>` : '';
  const work = status.upgrading
    ? `<p class="oil-status is-working">&gt; ${status.building ? 'ERGUENDO O FORTE' : `OBRA PARA O NÍVEL ${status.level}`} · FALTAM ${formatDuration(status.upgradeRemainingMs)}</p><span class="oil-progress"><span style="width:${Math.round(status.upgradeProgress * 100)}%"></span></span>`
    : '';
  const garrison = `<div class="fort-garrison"><span>🪖 EXÉRCITO NO VAULT: ${formatNumber.format(army)}</span><div class="fort-garrison-buttons"><button type="button" class="quiet-action" data-action="fort-garrison" data-amount="10" ${army && status.garrison < status.capacity ? '' : 'disabled'}>[ +10 ]</button><button type="button" class="quiet-action" data-action="fort-garrison" data-amount="50" ${army && status.garrison < status.capacity ? '' : 'disabled'}>[ +50 ]</button><button type="button" class="quiet-action" data-action="fort-garrison" data-amount="${status.capacity}" ${army && status.garrison < status.capacity ? '' : 'disabled'}>[ LOTAR ]</button><button type="button" class="quiet-action" data-action="fort-garrison" data-amount="-10" ${status.garrison ? '' : 'disabled'}>[ −10 ]</button>${recruit}</div></div>`;
  const upgrade = next
    ? `<button type="button" class="primary-action oil-upgrade" data-action="fort-upgrade" ${state.scrap >= next.scrap && (state.oil ?? 0) >= next.oil ? '' : 'disabled'}>[ MELHORAR P/ NÍVEL ${next.level} ]<small>${formatNumber.format(next.scrap)} sucatas · ${formatNumber.format(next.oil)} barris · ⏱ ${formatDuration(next.buildMs)}</small></button>`
    : status.upgrading ? '' : '<span class="oil-max">★ NÍVEL MÁXIMO ★</span>';
  return `${stats}${threatLine}${lastLine}${cooldownLine}${work}${garrison}<div class="action-row oil-actions">${upgrade}<button type="button" class="quiet-action" data-action="close-bunker-modal">[ VOLTAR AO VAULT ]</button></div>`;
}

export function fortView(state, now = Date.now()) {
  const status = getFortStatus(state.surface_fort, now);
  const level = status?.level ?? 0;
  const stars = Array.from({ length: FORT_MAX_LEVEL }, (_, index) => `<span class="${index < level ? 'is-on' : ''}">★</span>`).join('');
  return `<section class="bunker-dialog oil-dialog fort-dialog" role="dialog" aria-modal="true" aria-labelledby="fort-title" data-fort-panel><p class="eyebrow">/// SUPERFÍCIE · DEFESA DO CAMPO ///</p><div class="oil-header"><canvas class="oil-preview" width="220" height="150" data-fort-preview="${status?.activeLevel ?? 0}" data-garrison="${status?.garrison ?? 0}" aria-hidden="true"></canvas><div><h2 id="fort-title">${status ? 'FORTE DA SUPERFÍCIE' : 'TERRENO DO FORTE'}</h2><p class="oil-level">${status ? `NÍVEL ${level}` : 'SEM DEFESA'} <span class="oil-stars" aria-label="Nível ${level} de ${FORT_MAX_LEVEL}">${stars}</span></p><p class="oil-reserve">🛢 ${formatNumber.format(state.oil ?? 0)} BARRIS A PROTEGER</p></div></div><div data-fort-live>${fortLiveView(state, now)}</div></section>`;
}

export function raidReportView(report) {
  if (!report) return '';
  const lines = report.won
    ? [`${report.raidersDown} saqueadores abatidos`, `${report.soldiersLost} soldados perdidos`, `+${report.loot} sucatas recolhidas dos corpos`]
    : [`${report.oilLost} barris roubados da reserva`, 'Tanques dos poços esvaziados', `${report.soldiersLost} soldados perdidos`];
  return `<section class="modal-nuke-dialog raid-dialog" role="dialog" aria-modal="true" aria-labelledby="raid-title"><p class="modal-arcade-header">/!\\ ATAQUE NA SUPERFÍCIE /!\\</p><h2 id="raid-title">${escapeHtml(report.faction.toUpperCase())}</h2><canvas class="raid-battle" width="560" height="220" data-raid-battle aria-hidden="true"></canvas><div class="raid-report ${report.won ? 'is-won' : 'is-lost'}" style="animation-delay:${RAID_ANIMATION_MS}ms"><p class="raid-score">ATAQUE ${report.attack} × DEFESA ${report.defense}</p><ul>${lines.map((line) => `<li>&gt; ${escapeHtml(line)}</li>`).join('')}</ul>${report.won ? '' : '<p class="raid-advice">Melhore o Forte e reforce a guarnição antes do próximo ataque.</p>'}<button type="button" class="arcade-vote-yes" data-action="raid-dismiss">[ ENTENDIDO ]</button></div></section>`;
}

// Blocos do painel das salas que usam petroleo: abastecimento do gerador e venda no radio.
export function generatorFuelView(state) {
  const plan = getGeneratorFuelPlan(state);
  const status = !plan.enabled ? 'DESLIGADO' : plan.funded ? 'LIGADO · +50% ENERGIA' : 'LIGADO · SEM PETRÓLEO';
  const power = getPowerBudget(state);
  const lighting = power.lit ? `💡 VAULT ILUMINADO À NOITE (${power.lightingGenerators} geradores equivalentes)` : `🌑 VAULT ESCURO À NOITE (${power.lightingGenerators} de ${power.lightThreshold} geradores equivalentes: dois geradores com petróleo bastam)`;
  return `<div class="oil-use"><p class="oil-use-title">🛢 ABASTECIMENTO COM PETRÓLEO: <strong class="${plan.active ? 'is-on' : ''}">${status}</strong></p><p class="oil-use-text power-line ${power.lit ? 'is-lit' : 'is-dark'}">${lighting}</p><p class="oil-use-text">⚡ ENERGIA: ${formatNumber.format(power.capacity)} de capacidade · ${formatNumber.format(power.draw)} em uso · <strong class="${power.free < 0 ? 'is-low' : ''}">${formatNumber.format(power.free)} livres por mês</strong>. Cada sala nova gasta energia.</p><p class="oil-use-text">Queima ${formatNumber.format(plan.cost)} barris por mês nos ${plan.generators} geradores ativos. Você tem ${formatNumber.format(state.oil ?? 0)}${plan.cost > 0 ? ` (dura cerca de ${formatNumber.format(Math.floor((Number(state.oil) || 0) / (plan.cost / 30)))} dias)` : ""}.</p><button type="button" class="quiet-action" data-action="generator-fuel-toggle">[ ${plan.enabled ? 'DESLIGAR' : 'LIGAR'} ABASTECIMENTO ]</button></div>`;
}

export function oilTradeView(state) {
  const contacts = state.geopolitics?.contacts ?? [];
  const rows = contacts.map((contact) => {
    const offer = getOilSaleOffer(contact);
    const hostile = Number(contact.relation) < 20;
    return `<button type="button" class="quiet-action oil-trade-row" data-action="oil-sell" data-contact="${escapeHtml(contact.id)}" ${(state.oil ?? 0) >= offer.batch ? '' : 'disabled'}>[ VENDER ${offer.batch} BARRIS · ${escapeHtml(contact.name)} ]<small>+${offer.scrap} sucatas · relação ${formatRelation(contact.relation)} (+${offer.relationGain} com a venda)${hostile ? ' · HOSTIL: vender acalma os ataques' : ''}</small></button>`;
  }).join('');
  return `<div class="oil-use"><p class="oil-use-title">📻 COMÉRCIO DE PETRÓLEO · ${formatNumber.format(state.oil ?? 0)} BARRIS</p>${rows}</div>`;
}

export function oilDerrickView(state, slot, now = Date.now()) {
  const status = getDerrickStatus(normalizeOilField(state.oil_derricks)[slot], now);
  const level = status?.level ?? 0;
  const stars = Array.from({ length: OIL_MAX_LEVEL }, (_, index) => `<span class="${index < level ? 'is-on' : ''}">★</span>`).join('');
  const title = status ? `POÇO DE PETRÓLEO ${slot + 1}` : `PONTO DE PERFURAÇÃO ${slot + 1}`;
  return `<section class="bunker-dialog oil-dialog" role="dialog" aria-modal="true" aria-labelledby="oil-title" data-oil-panel="${slot}"><p class="eyebrow">/// SUPERFÍCIE · CAMPO DE PETRÓLEO ///</p><div class="oil-header"><canvas class="oil-preview" width="220" height="150" data-oil-preview="${Math.max(1, level)}" aria-hidden="true"></canvas><div><h2 id="oil-title">${title}</h2><p class="oil-level">${status ? `NÍVEL ${level}` : 'TERRENO LIVRE'} <span class="oil-stars" aria-label="Nível ${level} de ${OIL_MAX_LEVEL}">${stars}</span></p><p class="oil-reserve">🛢 RESERVA DO VAULT: ${formatNumber.format(state.oil ?? 0)} BARRIS</p></div></div><div data-oil-live>${oilDerrickLiveView(state, slot, now)}</div></section>`;
}

// Tela MODOS do menu: os tres modos, o atual marcado e, quando ha partida guardada, Continuar e Nova.
function titleModesPanel({ hasSave, currentMode, savedModes }) {
  const rows = MODES.map((mode) => {
    const current = mode.id === currentMode;
    const saved = savedModes.includes(mode.id);
    const tag = current ? '<em>Modo atual</em>' : saved ? '<em>Partida guardada</em>' : '';
    const buttons = current
      ? (hasSave ? '<button type="button" class="title-button is-primary" data-title-action="continue">CONTINUAR</button>' : '<button type="button" class="title-button is-primary" data-title-action="new-game">JOGAR</button>')
      : saved
        ? `<button type="button" class="title-button is-primary" data-title-switch="${mode.id}">CONTINUAR</button><button type="button" class="title-button" data-title-switch="${mode.id}" data-fresh="1">NOVA</button>`
        : `<button type="button" class="title-button is-primary" data-title-switch="${mode.id}">JOGAR</button>`;
    return `<li class="title-mode${current ? ' is-current' : ''}"><div class="title-mode-info"><strong>${mode.icon} ${escapeHtml(mode.label)}</strong><span>${escapeHtml(mode.text)}</span>${tag}</div><div class="title-mode-actions">${buttons}</div></li>`;
  }).join('');
  return `<div class="title-panel title-modes"><h2>MODOS</h2><p class="title-modes-hint">Troque quando quiser: a partida atual fica guardada e você volta a ela depois.</p><ul class="title-mode-list">${rows}</ul><div class="title-menu"><button type="button" class="title-button" data-title-action="main" autofocus>VOLTAR</button></div></div>`;
}

export function titleScreenView({ view = 'main', hasSave = false, audio = {}, tutorialEnabled = true, currentMode = 'presidency', savedModes = [] } = {}) {
  const { muted, volume } = normalizeAudioSettings(audio);
  const panels = {
    main: `<nav class="title-menu" aria-label="Menu principal">${hasSave ? '<button type="button" class="title-button is-primary" data-title-action="continue" autofocus>CONTINUAR</button>' : ''}<button type="button" class="title-button${hasSave ? '' : ' is-primary'}" data-title-action="${hasSave ? 'confirm-new' : 'new-game'}" ${hasSave ? '' : 'autofocus'}>NOVO JOGO</button><button type="button" class="title-button" data-title-action="modes">MODOS</button><button type="button" class="title-button" data-title-action="story-replay">HISTÓRIA</button><button type="button" class="title-button" data-title-action="options">OPÇÕES</button><button type="button" class="title-button" data-title-action="credits">CRÉDITOS</button></nav>`,
    'confirm-new': `<div class="title-panel" role="alertdialog" aria-labelledby="title-confirm"><h2 id="title-confirm">COMEÇAR DE NOVO?</h2><p>A partida salva será apagada. Finais descobertos, enciclopédia e skins continuam com você.</p><div class="title-menu"><button type="button" class="title-button is-danger" data-title-action="new-game" autofocus>SIM, NOVO JOGO</button><button type="button" class="title-button" data-title-action="main">VOLTAR</button></div></div>`,
    options: `<div class="title-panel"><h2>OPÇÕES</h2><label class="title-option"><span>VOLUME</span><input type="range" min="0" max="100" value="${Math.round(volume * 100)}" data-title-volume aria-label="Volume"></label><label class="title-option"><span>SOM MUDO</span><input type="checkbox" data-title-mute ${muted ? 'checked' : ''}></label><label class="title-option"><span>TUTORIAL E DICAS</span><input type="checkbox" data-title-tutorial ${tutorialEnabled ? 'checked' : ''}></label><div class="title-menu"><button type="button" class="title-button" data-title-action="restart-tutorial">REINICIAR TUTORIAL</button><button type="button" class="title-button" data-title-action="fullscreen">TELA CHEIA</button><button type="button" class="title-button" data-title-action="main" autofocus>VOLTAR</button></div><p class="title-status" data-title-status role="status"></p></div>`,
    modes: titleModesPanel({ hasSave, currentMode, savedModes }),
    credits: `<div class="title-panel title-credits"><h2>CRÉDITOS</h2><dl><dt>UMA PRODUÇÃO</dt><dd>LAST OFFICE</dd><dt>MODOS DE JOGO</dt><dd>${MODES.map((mode) => mode.label).join(' · ')}</dd><dt>EXPERIÊNCIA</dt><dd>100 países, missões secretas e partidas online</dd><dt>AGRADECIMENTOS ESPECIAIS</dt><dd>A cada jogador que testou, sugeriu e voltou para mais uma partida.</dd></dl><p class="title-dedication">Para quem ficou do lado de fora da porta.</p><p class="credits-legal">© 2026 LAST OFFICE · Todos os direitos reservados</p><div class="title-menu"><button type="button" class="title-button" data-title-action="main" autofocus>VOLTAR</button></div></div>`,
  };
  return `<section class="title-screen" role="dialog" aria-modal="true" aria-labelledby="title-logo" data-title-view="${view}"><canvas class="title-ash" aria-hidden="true"></canvas><div class="title-content"><p class="title-kicker">/// TERMINAL DO ÚLTIMO GABINETE ///</p><h1 id="title-logo" class="title-logo">LAST OFFICE</h1><p class="title-tagline">APÓS A GUERRA, TUDO MUDA</p>${panels[view] ?? panels.main}</div><p class="title-footer">PRESSIONE ENTER · ESC VOLTA</p></section>`;
}

export function tutorialCoachView(step, tip = null) {
  if (step) {
    return `<p class="tutorial-kicker">TUTORIAL${step.total > 1 ? ` ${step.number}/${step.total}` : ''}</p><h3>${escapeHtml(step.title)}</h3><p>${escapeHtml(step.text)}</p><div class="tutorial-actions">${step.tab ? `<button type="button" class="quiet-action" data-tutorial-tab="${step.tab}">[ IR PARA A ABA ]</button>` : ''}${step.ack ? `<button type="button" class="primary-action" data-tutorial-ack="${step.id}">[ ENTENDI ]</button>` : '<span class="tutorial-waiting">AGUARDANDO SUA AÇÃO…</span>'}<button type="button" class="tutorial-skip" data-tutorial-skip>Pular tutorial</button></div>`;
  }
  if (tip) {
    return `<p class="tutorial-kicker">DICA</p><h3>${escapeHtml(tip.title)}</h3><p>${escapeHtml(tip.text)}</p><div class="tutorial-actions">${tip.tab ? `<button type="button" class="quiet-action" data-tutorial-tab="${tip.tab}">[ IR PARA A ABA ]</button>` : ''}<button type="button" class="primary-action" data-tutorial-tip="${tip.id}">[ OK ]</button><button type="button" class="tutorial-skip" data-tutorial-skip>Desligar dicas</button></div>`;
  }
  return '';
}

export function soundControlView(settings) {
  const { muted, volume } = normalizeAudioSettings(settings);
  return `<button type="button" class="sound-toggle" data-sound-toggle aria-pressed="${muted}" aria-label="${muted ? 'Ligar som' : 'Desligar som'}">${muted ? '🔇' : '🔊'}</button><input type="range" class="sound-volume" data-sound-volume min="0" max="100" value="${Math.round(volume * 100)}" aria-label="Volume">`;
}

function achievementsPanel(state, store, trophies) {
  const unlocked = createAchievementStore(store).unlocked;
  const total = ACHIEVEMENTS.length;
  const done = ACHIEVEMENTS.filter((item) => unlocked[item.id]).length;
  const cards = ACHIEVEMENTS.map((item) => {
    const info = unlocked[item.id];
    return `<article class="achievement-card${info ? ' is-unlocked' : ''}"><span class="achievement-icon" aria-hidden="true">${info ? item.icon : '🔒'}</span><div><h3>${escapeHtml(item.title)}</h3><p>${escapeHtml(item.description)}</p>${info ? `<small>Conquistada${info.year ? ` em ${info.year}` : ''}</small>` : ''}</div></article>`;
  }).join('');
  void state; void trophies;
  return `<section class="panel achievements-panel"><div class="panel-heading"><div><p class="eyebrow">/// CONTA ///</p><h2>Conquistas</h2></div><span class="country-code">${done}/${total}</span></div><span class="encyclopedia-meter" role="meter" aria-label="Progresso das conquistas" aria-valuemin="0" aria-valuemax="${total}" aria-valuenow="${done}"><span style="width:${Math.round((done / total) * 100)}%"></span></span><div class="achievement-grid">${cards}</div></section>`;
}

export function profileView(state, options = {}) {
  const html = profileViewBase(state, options);
  const panel = achievementsPanel(state, options.achievements, options.trophies);
  const at = html.lastIndexOf('</section>');
  return at < 0 ? html : html.slice(0, at) + panel + html.slice(at);
}

// Qualidade e escala da interface: valem na hora e ficam guardadas no aparelho.
function applyImagePrefs() {
  if (typeof document === 'undefined') return;
  const settings = normalizeImageSettings(readUiPrefs());
  const page = document.documentElement;
  page.dataset.quality = settings.quality;
  page.style.zoom = settings.scale === 1 ? '' : String(settings.scale);
}

function modePanel(state) {
  const done = normalizeModesDone(readUiPrefs()[MODES_DONE_PREF]);
  const open = canSwitchMode(state, done);
  const list = MODES.map((mode) => `<li>${mode.icon} <strong>${mode.label}</strong>${done[mode.id] ? ' · zerado' : ''} · ${escapeHtml(mode.text)}</li>`).join('');
  return `<section class="panel mode-switch-panel"><div class="panel-heading"><div><p class="eyebrow">Progresso da conta</p><h2>Trocar de modo</h2></div></div><ul class="ranking-list">${list}</ul><p class="notice">A troca é livre: a partida atual fica guardada e você volta a ela quando quiser.</p><div class="action-row">${modeSwitchButtons(state, { disabled: !open })}</div></section>`;
}

function imagePanel() {
  const settings = normalizeImageSettings(readUiPrefs());
  const options = QUALITY_LEVELS.map((item) => `<option value="${item.id}" ${item.id === settings.quality ? 'selected' : ''}>${item.label}</option>`).join('');
  const hint = QUALITY_LEVELS.find((item) => item.id === settings.quality)?.text ?? '';
  return `<section class="panel image-settings-panel"><div class="panel-heading"><div><p class="eyebrow">Configurações</p><h2>Imagem</h2></div></div><label class="profile-field"><span>Qualidade dos efeitos</span><select data-image-quality aria-label="Qualidade dos efeitos">${options}</select></label><p class="profile-hint">${escapeHtml(hint)}</p><label class="profile-option"><span>Escala da interface<strong>${Math.round(settings.scale * 100)}%</strong></span><input type="range" min="${Math.round(SCALE_MIN * 100)}" max="${Math.round(SCALE_MAX * 100)}" step="${Math.round(SCALE_STEP * 100)}" value="${Math.round(settings.scale * 100)}" data-image-scale aria-label="Escala da interface"></label><div class="profile-actions"><button type="button" class="quiet-action" data-action="image-reset">[ Restaurar imagem ]</button></div></section>`;
}

function readRanking() {
  try { return normalizeRanking(JSON.parse(localStorage.getItem(RANKING_KEY) ?? '[]')); } catch { return []; }
}
function saveRankingEntry(entry) {
  const next = addRankingEntry(readRanking(), entry);
  try { localStorage.setItem(RANKING_KEY, JSON.stringify(next)); } catch { /* so nesta sessao */ }
  return next;
}

function scorePanel(state) {
  const score = computeScore(state);
  const ranking = readRanking();
  const rows = score.rows.map((row) => `<div class="ledger-row"><span>${escapeHtml(row.label)}</span><strong>${formatNumber.format(row.value)}</strong></div>`).join('');
  const board = ranking.map((item, index) => `<li><span>#${index + 1}</span> <strong>${formatNumber.format(item.total)}</strong> · ${escapeHtml(item.name)} (${escapeHtml(item.country)}) · ${escapeHtml(item.difficulty)} · ${describeMissionTime(item.months)}${item.over ? ' · fim de jogo' : ''}</li>`).join('');
  return `<section class="panel score-panel"><div class="panel-heading"><div><p class="eyebrow">Campanha atual</p><h2>Pontuação e ranking</h2></div><span class="country-code">${formatNumber.format(score.total)} PTS</span></div>${rows}<div class="ledger-row"><span>Dificuldade ${escapeHtml(score.difficulty)}${score.ruin ? ' · ruína nuclear' : ''}</span><strong>×${score.multiplier.toFixed(2)}</strong></div><div class="action-row"><button type="button" class="quiet-action" data-action="score-register">Registrar no ranking</button></div><h3>Melhores campanhas neste aparelho</h3>${board ? `<ol class="ranking-list">${board}</ol>` : '<p class="notice">Ainda não há campanhas registradas. Ao fim de uma partida a pontuação entra aqui sozinha.</p>'}</section>`;
}

function profileViewBase(state, { audio = {}, tutorialEnabled = true } = {}) {
  const language = getUiLanguage(state);
  const settings = normalizeAudioSettings(audio);
  const profileName = state.playerProfile?.name ?? '';
  const languageOptions = SUPPORTED_LANGUAGES.map((option) => `<option value="${option.id}" ${option.id === language ? 'selected' : ''}>${escapeHtml(languageOptionLabel(language, option.id))}</option>`).join('');
  return `<section class="view-grid profile-grid">
    <section class="panel profile-identity-panel">
      <div class="panel-heading"><div><p class="eyebrow">/// ${escapeHtml(uiText(language, 'profile.kicker'))} ///</p><h2>${escapeHtml(uiText(language, 'profile.title'))}</h2></div><span class="status-dot"></span></div>
      <p class="profile-lead">${escapeHtml(uiText(language, 'profile.identity'))}</p>
      <label class="profile-field"><span>${escapeHtml(uiText(language, 'profile.nameLabel'))}</span><input type="text" maxlength="32" autocomplete="nickname" data-profile-name value="${escapeHtml(profileName)}" placeholder="${escapeHtml(uiText(language, 'profile.namePlaceholder'))}"></label>
      <p class="profile-hint">${escapeHtml(uiText(language, 'profile.nameHint'))}</p>
      <button type="button" class="primary-action" data-action="profile-save">${escapeHtml(uiText(language, 'profile.save'))}</button>
    </section>
    <section class="panel profile-settings-panel">
      <div class="panel-heading"><div><p class="eyebrow">/// ${escapeHtml(uiText(language, 'profile.kicker'))} ///</p><h2>${escapeHtml(uiText(language, 'profile.settings'))}</h2></div></div>
      <label class="profile-field"><span>${escapeHtml(uiText(language, 'profile.language'))}</span><select data-profile-language aria-label="${escapeHtml(uiText(language, 'profile.language'))}">${languageOptions}</select></label>
      <p class="profile-hint">${escapeHtml(uiText(language, 'profile.languageHint'))}</p>
      <label class="profile-field"><span>${escapeHtml(uiText(language, 'profile.difficulty') === 'profile.difficulty' ? 'Dificuldade' : uiText(language, 'profile.difficulty'))}</span><select data-profile-difficulty aria-label="Dificuldade">${DIFFICULTY_LIST.map((item) => `<option value="${item.id}" ${item.id === getDifficulty(state).id ? 'selected' : ''}>${item.label}</option>`).join('')}</select></label>
      <p class="profile-hint">${escapeHtml(getDifficulty(state).text)} Vale na hora e se aplica às próximas partidas.</p>
      <label class="profile-option"><span>${escapeHtml(uiText(language, 'profile.volume'))}<strong>${Math.round(settings.volume * 100)}%</strong></span><input type="range" min="0" max="100" value="${Math.round(settings.volume * 100)}" data-profile-volume aria-label="${escapeHtml(uiText(language, 'profile.volume'))}"></label>
      <label class="profile-option"><span>${escapeHtml(uiText(language, 'profile.mute'))}</span><input type="checkbox" data-profile-mute ${settings.muted ? 'checked' : ''}></label>
      <label class="profile-option"><span>${escapeHtml(uiText(language, 'profile.tutorial'))}</span><input type="checkbox" data-profile-tutorial ${tutorialEnabled ? 'checked' : ''}></label>
      <div class="profile-actions"><button type="button" class="quiet-action" data-action="profile-restart-tutorial">[ ${escapeHtml(uiText(language, 'profile.restartTutorial'))} ]</button><button type="button" class="quiet-action" data-action="profile-fullscreen">[ ${escapeHtml(uiText(language, 'profile.fullscreen'))} ]</button></div>
      <p class="profile-hint profile-save-note">${escapeHtml(uiText(language, 'profile.version'))}</p>
    </section>
    ${modePanel(state)}
    ${imagePanel()}
    ${scorePanel(state)}
    <section class="panel profile-preview-panel"><p class="eyebrow">/// ${escapeHtml(uiText(language, 'profile.active'))} ///</p><h2>${escapeHtml(getPlayerDisplayName(state))}</h2><p>${escapeHtml(state.title ?? 'Presidente')} · ${escapeHtml(state.country?.nome ?? '')}</p></section>
  </section>`;
}
const MONTHS = ['Janeiro', 'Fevereiro', 'Marco', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'];

const formatNumber = new Intl.NumberFormat('pt-BR', { maximumFractionDigits: 0 });
const moneyFormatter = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
  notation: 'compact',
  maximumFractionDigits: 1,
});

export function formatMoney(value) {
  return moneyFormatter.format(value);
}

function formatPercent(value, digits = 1) {
  return `${(value * 100).toFixed(digits).replace('.', ',')}%`;
}

export function formatRelation(value) {
  const relation = Math.round(Number(value) || 0);
  return relation > 0 ? `+${relation}` : `${relation}`;
}

export function rangeControl(label, key, value, minimum, maximum) {
  return `<label class="range-control"><span>${label}<strong>${formatPercent(value, 0)}</strong></span><input type="range" min="${minimum}" max="${maximum}" step="0.01" value="${value}" data-action="budget" data-budget="${key}" aria-label="${label}"></label>`;
}

function percentage(value) {
  return Math.max(0, Math.min(100, value));
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[character]);
}

function nuclearBadge(country) {
  return country?.has_nukes === true
    ? '<span class="nuclear-threat-badge" title="Arsenal nuclear confirmado">[ ☢️ POTÊNCIA NUCLEAR ]</span>'
    : '';
}

function loadState() {
  try {
    return renewMissionDeadline(applyOfflineProgress(hydrateGameState(localStorage.getItem(STORAGE_KEY))));
  } catch {
    return createGameState();
  }
}

function loadEntitlements() {
  try {
    return createEntitlements(JSON.parse(localStorage.getItem(STORE_KEY) ?? '{}'));
  } catch {
    return createEntitlements();
  }
}

function loadEncyclopedia() {
  try {
    return createEncyclopedia(JSON.parse(localStorage.getItem(ENCYCLOPEDIA_KEY) ?? '{}'));
  } catch {
    return createEncyclopedia();
  }
}

function saveEncyclopedia(encyclopedia) {
  try {
    localStorage.setItem(ENCYCLOPEDIA_KEY, JSON.stringify(encyclopedia));
  } catch {
    // Sem armazenamento local, as descobertas valem so nesta sessão.
  }
}

export function encyclopediaView(encyclopedia, activeCategory = ENCYCLOPEDIA_CATEGORIES[0][0]) {
  const book = createEncyclopedia(encyclopedia);
  const { discovered, total } = getEncyclopediaProgress(book);
  const category = ENCYCLOPEDIA_CATEGORIES.some(([id]) => id === activeCategory) ? activeCategory : ENCYCLOPEDIA_CATEGORIES[0][0];
  const tabs = ENCYCLOPEDIA_CATEGORIES.map(([id, label]) => {
    const entries = ENCYCLOPEDIA_ENTRIES.filter((item) => item.category === id);
    const found = entries.filter((item) => book.entries[item.id]).length;
    return `<button type="button" class="encyclopedia-tab" data-encyclopedia-category="${id}" aria-pressed="${id === category}">${escapeHtml(label)} <span>${found}/${entries.length}</span></button>`;
  }).join('');
  const cards = ENCYCLOPEDIA_ENTRIES.filter((item) => item.category === category).map((item) => {
    const record = book.entries[item.id];
    if (!record) {
      return `<article class="encyclopedia-card is-locked"><span class="encyclopedia-icon" aria-hidden="true">?</span><div><h3>???</h3><p>Entrada ainda não descoberta no Ermo.</p></div></article>`;
    }
    return `<article class="encyclopedia-card encyclopedia-card--${item.category}"><span class="encyclopedia-icon" aria-hidden="true">${item.icon}</span><div><h3>${escapeHtml(item.name)}</h3><p>${escapeHtml(item.text)}</p><small>DESCOBERTO NO DIA ${record.day}</small></div></article>`;
  }).join('');
  const percent = Math.round(discovered / total * 100);
  return `<section class="bunker-dialog encyclopedia-dialog" role="dialog" aria-modal="true" aria-labelledby="encyclopedia-title"><p class="eyebrow">/// ARQUIVO DO VAULT ///</p><h2 id="encyclopedia-title">ENCICLOPÉDIA DO ERMO</h2><p class="encyclopedia-progress">${discovered}/${total} DESCOBERTOS · ${percent}%</p><span class="encyclopedia-meter" role="meter" aria-label="Progresso da enciclopédia" aria-valuemin="0" aria-valuemax="${total}" aria-valuenow="${discovered}"><span style="width:${percent}%"></span></span><nav class="encyclopedia-tabs" aria-label="Categorias">${tabs}</nav><div class="encyclopedia-grid">${cards}</div><div class="action-row"><button type="button" class="quiet-action" data-action="close-encyclopedia">[ FECHAR ARQUIVO ]</button></div></section>`;
}

function showLevelToast(stack, entry, language = 'pt-BR') {
  if (!stack || !entry || typeof document === 'undefined') return;
  const parts = levelToastParts(entry, language);
  const toast = document.createElement('div');
  toast.className = `level-toast level-toast--${parts.tier}`;
  toast.setAttribute('role', 'status');
  toast.innerHTML = `<strong>${escapeHtml(parts.title)}</strong><span>${escapeHtml(parts.detail)}</span>`;
  stack.append(toast);
  window.setTimeout(() => toast.remove(), parts.durationMs);
}

function showCodexToast(stack, item) {
  if (!stack || !item || typeof document === 'undefined') return;
  const toast = document.createElement('p');
  toast.className = `codex-toast${item.category === 'rare' ? ' codex-toast--rare' : ''}`;
  toast.setAttribute('role', 'status');
  toast.textContent = `📖 NOVA ENTRADA: ${item.icon} ${item.name}`;
  stack.append(toast);
  window.setTimeout(() => toast.remove(), 4_200);
}

function showAchievementToast(stack, item) {
  if (!stack || !item || typeof document === 'undefined') return;
  const toast = document.createElement('p');
  toast.className = 'codex-toast codex-toast--rare achievement-toast';
  toast.setAttribute('role', 'status');
  toast.textContent = `🏆 CONQUISTA: ${item.icon} ${item.title}`;
  stack.append(toast);
  window.setTimeout(() => toast.remove(), 4_800);
}

function saveState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...state, lastSeenAt: Date.now() }));
    return '';
  } catch {
    return 'Partida ativa somente nesta sessão.';
  }
}

function metric(label, value, tone = '') {
  return `<article class="metric ${tone}"><span>${label}</span><strong>${value}</strong></article>`;
}

function unrestLabel(unrest) {
  const value = Math.round(Number(unrest) || 0);
  const stage = value >= 80 ? 'colapso' : value >= 60 ? 'crise política' : value >= 30 ? 'protestos' : 'calma';
  return `${value}/100 · ${stage}`;
}

function goalValueText(goal) {
  if (goal.id === 'fiscal') return goal.target > 0 ? `dívida ${formatPercent(goal.value, 0)} do PIB` : formatMoney(goal.value);
  if (goal.id === 'approval') return `${goal.value.toFixed(0)}%`;
  return formatPercent(goal.value, 1);
}

function goalRows(goals) {
  return goals.map((goal) => `<div class="ledger-row"><span>${goal.met ? '✔' : '✖'} ${escapeHtml(goal.label)}</span><strong class="${goal.met ? 'positive' : 'negative'}">${goalValueText(goal)}</strong></div>`).join('');
}

function yearReportPanel(state) {
  if (state.is_wasteland || state.city) return '';
  const goals = normalizeYearGoals(state.yearGoals, state);
  const current = evaluateGoals(state, goals);
  const reports = normalizeYearReports(state.yearReports);
  const last = reports[reports.length - 1];
  const history = reports.slice(-6).map((report) => `<span class="year-grade" title="${report.year}: ${report.met}/${report.total} metas">${report.year} · ${report.grade}</span>`).join('');
  const figures = last ? last.figures : null;
  const signed = (value, text) => `${value >= 0 ? '+' : '−'}${text}`;
  const reportBlock = last
    ? `<h3>Balanço de ${last.year} · nota ${last.grade}</h3>
      ${goalRows(last.goals.map((goal) => ({ ...goal, label: goal.label })))}
      <div class="ledger-row"><span>Crescimento do PIB</span><strong class="${figures.gdpGrowth >= 0 ? 'positive' : 'negative'}">${signed(figures.gdpGrowth, formatPercent(Math.abs(figures.gdpGrowth), 1))}</strong></div>
      <div class="ledger-row"><span>Variação do caixa</span><strong class="${figures.cashChange >= 0 ? 'positive' : 'negative'}">${signed(figures.cashChange, formatMoney(Math.abs(figures.cashChange)))}</strong></div>
      <div class="ledger-row"><span>Apoio interno</span><strong>${signed(figures.approvalChange, Math.abs(figures.approvalChange).toFixed(0))} pontos</strong></div>
      <div class="ledger-row"><span>Leis aprovadas · novas guerras</span><strong>${figures.lawsPassed} · ${figures.newWars}</strong></div>
      <p class="notice"><strong>Recomendação do gabinete:</strong> ${escapeHtml(last.recommendation)}</p>`
    : '<p class="notice">O primeiro relatório sai em janeiro, com a nota do ano e a recomendação do gabinete.</p>';
  return `<section class="panel year-report-panel">
      <div class="panel-heading"><div><p class="eyebrow">Gabinete</p><h2>Relatório anual</h2></div><span class="country-code">${last ? `NOTA ${last.grade}` : `METAS DE ${goals.year}`}</span></div>
      <h3>Metas de ${goals.year} (acompanhamento)</h3>
      ${goalRows(current)}
      ${reportBlock}
      ${history ? `<div class="year-grades">${history}</div>` : ''}
    </section>`;
}

function electionPanel(state) {
  if (!hasElections(state)) {
    return `<section class="panel election-panel"><div class="panel-heading"><div><p class="eyebrow">Urnas</p><h2>Eleições</h2></div><span class="country-code">SEM ELEIÇÕES</span></div><p class="notice">Neste regime não há eleições: o poder se mantém pela força e pela lealdade dos quartéis.</p></section>`;
  }
  const election = normalizeElection(state.election);
  const left = monthsToElection(state);
  const poll = getPollingShare(state);
  const tone = poll >= 50 ? 'positive' : 'negative';
  const campaign = isCampaign(state);
  const last = election.lastResult;
  const buttons = campaign ? Object.values(CAMPAIGN_ACTIONS).map((action) => {
    const status = getCampaignActionStatus(state, action.id);
    return `<div class="unrest-action"><button type="button" class="quiet-action" data-action="election-action" data-kind="${action.id}" ${status.available ? '' : 'disabled'}>${action.label}</button><small>${status.available ? action.detail : status.reason}</small></div>`;
  }).join('') : '';
  return `<section class="panel election-panel">
      <div class="panel-heading"><div><p class="eyebrow">Mandato ${Number(state.presidentialMandate?.term) || 1} · quatro anos</p><h2>Eleições</h2></div><span class="country-code ${tone}">PESQUISA ${poll.toFixed(1).replace('.', ',')}%</span></div>
      <div class="ledger-row"><span>Próxima eleição</span><strong>${left === 0 ? 'neste mês' : `em ${left} mês(es)`}</strong></div>
      <div class="ledger-row"><span>Para se reeleger</span><strong>50% ou mais</strong></div>
      ${last ? `<div class="ledger-row"><span>Última eleição</span><strong class="${last.won ? 'positive' : 'negative'}">${last.won ? 'vitória' : 'derrota'} · ${last.share.toFixed(1).replace('.', ',')}%</strong></div>` : ''}
      <p class="notice">${campaign ? 'A campanha está aberta: use as ações abaixo para ganhar votos.' : 'A intenção de voto vem do apoio interno, da economia e da tensão social. A campanha abre 3 meses antes.'}</p>
      ${buttons}
    </section>`;
}

function unrestPanel(state) {
  const unrest = Math.round(Number(state.regime?.unrest) || 0);
  const tone = unrest >= 60 ? 'negative' : unrest >= 30 ? '' : 'positive';
  const buttons = Object.values(UNREST_ACTIONS).map((action) => {
    const status = getUnrestActionStatus(state, action.id);
    return `<div class="unrest-action"><button type="button" class="quiet-action ${action.id === 'repression' ? 'danger-action' : ''}" data-action="unrest-action" data-kind="${action.id}" ${status.available ? '' : 'disabled'}>${action.label}</button><small>${status.available ? action.detail : status.reason}</small></div>`;
  }).join('');
  return `<section class="panel unrest-panel">
      <div class="panel-heading"><div><p class="eyebrow">Ruas e quartéis</p><h2>Tensão social</h2></div><span class="country-code ${tone}">${unrestLabel(unrest)}</span></div>
      <div class="meter-track"><span style="width:${Math.min(100, unrest)}%"></span></div>
      <p class="notice">Inflação alta, desemprego, caixa no vermelho e povo descontente aumentam a tensão. Acima de 80, os quartéis podem agir.</p>
      ${buttons}
    </section>`;
}

export function overviewView(state, projection) {
  const budgetTone = projection.monthlyBalance >= 0 ? 'positive' : 'negative';
  const treatyPending = state.geopolitics.peaceTreaty?.status === 'pending' || Boolean(state.pendingEvent) || Boolean(state.pendingUnVote) || Boolean(state.pendingGlobalBid) || Boolean(state.pendingFinalDilemma) || Boolean(state.pendingInterrogation) || Boolean(state.pendingStory) || Boolean(state.pendingBriefing) || Boolean(state.pendingAllianceInvocation) || Boolean(state.pendingHostileAlert) || Boolean(state.wasteland_cinematic_pending) || Boolean(state.wasteland_cinematic_ready);
  return `<section class="view-grid overview-grid">
    <section class="panel agenda-panel">
      <div class="panel-heading"><div><p class="eyebrow">Agenda presidencial</p><h2>Próximo movimento</h2></div><span class="status-dot"></span></div>
      <p class="notice">${state.notice}</p>
      <div class="agenda-stats">
        <div><span>Saldo mensal</span><strong class="${budgetTone}">${formatMoney(projection.monthlyBalance)}</strong></div>
        <div><span>Maioria exigida</span><strong>${Math.floor(state.congress.totalSeats / 2) + 1} votos</strong></div>
        <div><span>Lei Trabalhista</span><strong>${state.laws.laborReform.approved ? 'Aprovada' : state.laws.laborReform.voteCompleted ? 'Rejeitada' : 'Pendente'}</strong></div>
        <div><span>Força corporativa</span><strong>${Number(state.megacorp_power || 0).toFixed(0)} / 100</strong></div>
        <div><span>Tensão social</span><strong class="${Number(state.regime?.unrest) >= 60 ? 'negative' : ''}">${unrestLabel(state.regime?.unrest)}</strong></div>
      </div>
      <button type="button" class="primary-action" data-action="advance" ${treatyPending ? 'disabled' : ''}>${state.is_wasteland ? '[ AVANÇAR 1 DIA (ANO ZERO PÓS-BOMBA) ]' : 'Avançar mês'} <span aria-hidden="true">→</span></button>
    </section>
    <section class="panel country-panel">
      <div class="panel-heading"><div><p class="eyebrow">Nação</p><h2>${state.country.nome}</h2></div><span class="country-code">${state.country.id.toUpperCase()}</span></div>
      <dl class="country-facts">
        <div><dt>População</dt><dd>${formatNumber.format(state.country.populacao_base)}</dd></div>
        <div><dt>Área</dt><dd>${formatNumber.format(state.country.area_km2)} km²</dd></div>
        <div><dt>Bioma</dt><dd>${state.country.bioma_dominante}</dd></div>
        <div><dt>Governo</dt><dd>${state.country.tipo_governo}</dd></div>
      </dl>
    </section>
    ${yearReportPanel(state)}
    ${electionPanel(state)}
    ${unrestPanel(state)}
    <section class="panel history-panel">
      <div class="panel-heading"><div><p class="eyebrow">Diário nacional</p><h2>Eventos recentes</h2></div></div>
      <ol class="history-list">${state.history.length ? state.history.map((entry) => `<li><span>${entry.type === 'vote' ? 'Congresso' : 'Economia'}</span>${entry.message}</li>`).join('') : '<li><span>Gabinete</span>Nenhum evento registrado.</li>'}</ol>
    </section>
  </section>`;
}

const INFLATION_LEVEL_LABEL = Object.freeze({ low: 'Deflação / estagnação', healthy: 'Controlada', high: 'Alta', hyper: 'Hiperinflação' });
const INFLATION_TREND_LABEL = Object.freeze({ up: '▲ subindo', down: '▼ caindo', stable: '■ estável' });

// Gráfico de linha em SVG: um ponto por mês, até 60 meses. Faixa de 0 ao maior valor (minimo 10%).
// Grafico de linha generico (um ponto por mes). `format` escreve o rotulo do eixo; o zero aparece quando ha valores negativos.
export function lineChart(history, { format = (value) => String(value), label = 'Indicador', fromZero = false } = {}) {
  const points = history.length > 1 ? history : [history[0] ?? 0, history[0] ?? 0];
  const width = 320;
  const height = 120;
  const pad = 6;
  const minimum = Math.min(...points);
  const maximum = Math.max(...points);
  const margin = (maximum - minimum) * 0.15 || Math.abs(maximum) * 0.05 || 1;
  const low = fromZero ? Math.min(0, minimum) : minimum - margin;
  const high = Math.max(maximum + (fromZero ? 0 : margin), low + 1e-9);
  const span = high - low || 1;
  const x = (index) => pad + (index / (points.length - 1)) * (width - pad * 2);
  const y = (value) => height - pad - ((value - low) / span) * (height - pad * 2);
  const line = points.map((value, index) => `${index ? 'L' : 'M'}${x(index).toFixed(1)} ${y(value).toFixed(1)}`).join(' ');
  const area = `${line} L${x(points.length - 1).toFixed(1)} ${y(Math.max(low, 0)).toFixed(1)} L${x(0).toFixed(1)} ${y(Math.max(low, 0)).toFixed(1)} Z`;
  const guides = [low, low + span / 2, high].map((level) => `<line x1="${pad}" x2="${width - pad}" y1="${y(level).toFixed(1)}" y2="${y(level).toFixed(1)}" class="inflation-guide"></line><text x="${pad + 2}" y="${(level === high ? y(level) + 11 : y(level) - 3).toFixed(1)}" class="inflation-axis">${escapeHtml(format(level))}</text>`).join('');
  const zero = low < 0 ? `<line x1="${pad}" x2="${width - pad}" y1="${y(0).toFixed(1)}" y2="${y(0).toFixed(1)}" class="inflation-target"></line>` : '';
  return `<svg class="inflation-chart" viewBox="0 0 ${width} ${height}" role="img" aria-label="${escapeHtml(label)}: ${points.length} meses">${guides}${zero}<path d="${area}" class="inflation-area"></path><path d="${line}" class="inflation-line"></path><circle cx="${x(points.length - 1).toFixed(1)}" cy="${y(points[points.length - 1]).toFixed(1)}" r="3.5" class="inflation-dot"></circle></svg>`;
}

function indicatorPanel(title, eyebrow, points, format, tone = '', fromZero = false) {
  const last = points[points.length - 1] ?? 0;
  const first = points[0] ?? last;
  const delta = last - first;
  const trend = Math.abs(delta) < 1e-9 ? '■' : delta > 0 ? '▲' : '▼';
  return `<section class="panel indicator-panel"><div class="panel-heading"><div><p class="eyebrow">${eyebrow}</p><h2>${title}</h2></div><span class="country-code ${tone}">${escapeHtml(format(last))} ${trend}</span></div>${lineChart(points, { format, label: title, fromZero })}<div class="ledger-row"><span>Início do período</span><strong>${escapeHtml(format(first))}</strong></div><div class="ledger-row"><span>${points.length} meses registrados</span><strong>${delta >= 0 ? '+' : ''}${escapeHtml(format(delta))}</strong></div></section>`;
}

function sectorsPanel(state) {
  const sectors = normalizeSectors(state.economy.sectors);
  const employment = getEmploymentShares(sectors);
  const rows = SECTOR_IDS.map((id) => {
    const sector = sectors[id];
    const growth = sector.growth;
    const tone = growth > 0.0005 ? 'positive' : growth < -0.0005 ? 'negative' : '';
    return `<div class="sector-row"><div class="sector-head"><strong>${SECTOR_DEFS[id].label}</strong><span class="${tone}">${growth >= 0 ? '+' : ''}${formatPercent(growth, 2)} ao mês</span></div><div class="meter-track"><span style="width:${(sector.share * 100).toFixed(1)}%"></span></div><small>${formatPercent(sector.share, 1)} do PIB · ${formatPercent(employment[id], 0)} dos empregos</small></div>`;
  }).join('');
  return `<section class="panel sectors-panel"><div class="panel-heading"><div><p class="eyebrow">Estrutura produtiva</p><h2>Setores da economia</h2></div></div>${rows}<p class="notice">Infraestrutura puxa indústria e energia; educação e ciência puxam serviços; juros altos sufocam a indústria; inflação alta e impostos pesados corroem a agropecuária. O PIB total é a soma dos quatro.</p></section>`;
}

function indicatorsView(state) {
  const history = state.indicatorHistory ?? {};
  const money = (value) => formatMoney(value);
  const percent = (value) => formatPercent(value, 1);
  const points = (key) => (history[key]?.length ? history[key] : [0]);
  const cashPoints = points('cash');
  const cashTone = (cashPoints[cashPoints.length - 1] ?? 0) < 0 ? 'negative' : 'positive';
  return `<section class="view-grid indicators-grid">
    ${indicatorPanel('PIB', 'Economia', points('gdp'), money, 'positive')}
    ${indicatorPanel('Desemprego', 'Trabalho', points('unemployment'), percent)}
    ${indicatorPanel('Caixa nacional', 'Finanças públicas', cashPoints, money, cashTone, true)}
    ${indicatorPanel('Apoio interno', 'Política', points('approval'), (value) => `${value.toFixed(0)}%`)}
    ${sectorsPanel(state)}
  </section>`;
}

export function inflationChart(history) {
  const points = history.length > 1 ? history : [history[0] ?? 0, history[0] ?? 0];
  const width = 320;
  const height = 120;
  const pad = 6;
  const top = Math.max(0.1, Math.ceil(Math.max(...points) * 20) / 20);
  const x = (index) => pad + (index / (points.length - 1)) * (width - pad * 2);
  const y = (value) => height - pad - (value / top) * (height - pad * 2);
  const line = points.map((value, index) => `${index ? 'L' : 'M'}${x(index).toFixed(1)} ${y(value).toFixed(1)}`).join(' ');
  const area = `${line} L${x(points.length - 1).toFixed(1)} ${height - pad} L${x(0).toFixed(1)} ${height - pad} Z`;
  const guides = [0, .5, 1].map((fraction) => {
    const level = top * fraction;
    return `<line x1="${pad}" x2="${width - pad}" y1="${y(level).toFixed(1)}" y2="${y(level).toFixed(1)}" class="inflation-guide"></line><text x="${pad + 2}" y="${(y(level) - 3).toFixed(1)}" class="inflation-axis">${formatPercent(level, 0)}</text>`;
  }).join('');
  const target = y(0.04);
  return `<svg class="inflation-chart" viewBox="0 0 ${width} ${height}" role="img" aria-label="Inflação mensal dos últimos ${points.length} meses">${guides}<line x1="${pad}" x2="${width - pad}" y1="${target.toFixed(1)}" y2="${target.toFixed(1)}" class="inflation-target"></line><path d="${area}" class="inflation-area"></path><path d="${line}" class="inflation-line"></path><circle cx="${x(points.length - 1).toFixed(1)}" cy="${y(points[points.length - 1]).toFixed(1)}" r="3.5" class="inflation-dot"></circle></svg>`;
}

// Servico da divida em fracao do PIB mensal, ja corrigido pelos juros (juros altos = divida mais cara).
function normalizedDebtShare(budget) {
  const interest = Math.min(0.3, Math.max(0, Number(budget.interestRate ?? NEUTRAL_INTEREST_RATE)));
  return Math.max(0, Number(budget.debtService) || 0) * (interest / NEUTRAL_INTEREST_RATE);
}

// Divida publica = caixa negativo acumulado; o rating define o premio de risco cobrado sobre os juros.
function debtRows(state) {
  const status = getDebtStatus(state.economy, state.budget);
  const tone = status.ratio > 1.2 ? 'negative' : '';
  return `<div class="ledger-row"><span>Dívida pública</span><strong class="${tone}">${formatMoney(status.debt)} · ${formatPercent(status.ratio, 0)} do PIB</strong></div>
      <div class="ledger-row"><span>Rating de crédito</span><strong class="${tone}">${status.rating}${status.premium ? ` (+${formatPercent(status.premium, 1)} de risco)` : ''}</strong></div>
      <div class="ledger-row"><span>Juros da dívida (mês)</span><strong>${formatMoney(status.monthlyInterest)}</strong></div>`;
}

function inflationPanel(state) {
  const summary = summarizeInflation(state.economy);
  const tone = summary.level === 'high' || summary.level === 'hyper' ? 'negative' : summary.level === 'healthy' ? 'positive' : '';
  const interest = Number(state.budget.interestRate ?? NEUTRAL_INTEREST_RATE);
  return `<section class="panel inflation-panel">
      <div class="panel-heading"><div><p class="eyebrow">Banco central</p><h2>Inflação</h2></div><span class="country-code ${tone}">${formatPercent(summary.current, 1)} ao mês</span></div>
      ${inflationChart(summary.history)}
      <div class="ledger-row"><span>Situação</span><strong class="${tone}">${INFLATION_LEVEL_LABEL[summary.level]} · ${INFLATION_TREND_LABEL[summary.trend]}</strong></div>
      <div class="ledger-row"><span>Pico registrado</span><strong>${formatPercent(summary.peak, 1)}</strong></div>
      <div class="ledger-row"><span>Meta (linha tracejada)</span><strong>4,0%</strong></div>
      ${rangeControl('Taxa básica de juros', 'interestRate', interest, BUDGET_LIMITS.interestRate.minimum, BUDGET_LIMITS.interestRate.maximum)}
      <p class="notice">Juros altos seguram os preços, mas esfriam o crescimento, encolhem a arrecadação e encarecem a dívida. Déficits, o rombo fiscal e a comida cara empurram a inflação para cima.</p>
    </section>`;
}

export function budgetView(state, projection) {
  return `<section class="view-grid budget-grid">
    <section class="panel budget-controls">
      <div class="panel-heading"><div><p class="eyebrow">Arrecadação</p><h2>Política tributária</h2></div></div>
      ${rangeControl('Imposto de renda', 'incomeTaxRate', state.budget.incomeTaxRate, BUDGET_LIMITS.incomeTaxRate.minimum, BUDGET_LIMITS.incomeTaxRate.maximum)}
      ${rangeControl('IVA', 'vatRate', state.budget.vatRate, BUDGET_LIMITS.vatRate.minimum, BUDGET_LIMITS.vatRate.maximum)}
      ${rangeControl('Saúde', 'healthSpend', state.budget.healthSpend, BUDGET_LIMITS.healthSpend.minimum, BUDGET_LIMITS.healthSpend.maximum)}
      ${rangeControl('Educação', 'educationSpend', state.budget.educationSpend, BUDGET_LIMITS.educationSpend.minimum, BUDGET_LIMITS.educationSpend.maximum)}
      ${rangeControl('Infraestrutura', 'infrastructureSpend', state.budget.infrastructureSpend, BUDGET_LIMITS.infrastructureSpend.minimum, BUDGET_LIMITS.infrastructureSpend.maximum)}
      ${rangeControl('Ciência e Tecnologia', 'scienceSpend', state.budget.scienceSpend, BUDGET_LIMITS.scienceSpend.minimum, BUDGET_LIMITS.scienceSpend.maximum)}
      ${rangeControl('Defesa', 'defenseSpend', state.budget.defenseSpend, BUDGET_LIMITS.defenseSpend.minimum, BUDGET_LIMITS.defenseSpend.maximum)}
      <div class="budget-summary"><span>Carga configurada</span><strong>${formatPercent(state.budget.incomeTaxRate + state.budget.vatRate, 0)}</strong></div>
    </section>
    <section class="panel projection-panel">
      <div class="panel-heading"><div><p class="eyebrow">Projeção mensal</p><h2>Resultado fiscal</h2></div></div>
      <div class="ledger-row"><span>Imposto de renda</span><strong>${formatMoney(projection.incomeTax)}</strong></div>
      <div class="ledger-row"><span>IVA</span><strong>${formatMoney(projection.vat)}</strong></div>
      <div class="ledger-row"><span>Despesa pública</span><strong>${formatMoney(projection.expenses)}</strong></div>
      <div class="ledger-row total"><span>${projection.monthlyBalance >= 0 ? 'Superávit' : 'Déficit'}</span><strong class="${projection.monthlyBalance >= 0 ? 'positive' : 'negative'}">${formatMoney(projection.monthlyBalance)}</strong></div>
      <div class="ledger-row"><span>Força corporativa</span><strong class="${Number(state.megacorp_power || 0) > 80 ? 'negative' : ''}">${Number(state.megacorp_power || 0).toFixed(0)} / 100</strong></div>
      <button type="button" class="quiet-action danger-action" data-action="nationalize-megacorps" ${Number(state.megacorp_power || 0) > 0 ? '' : 'disabled'}>Estatizar Megacorporações</button>
      ${debtRows(state)}
      <div class="ledger-row"><span>Custo dos juros da dívida</span><strong>${formatMoney(projection.monthlyGdp * normalizedDebtShare(state.budget))}</strong></div>
      <div class="ledger-row"><span>Rombo fiscal escondido</span><strong class="${Number(state.economy.fiscalHole) > 0 ? 'negative' : ''}">${formatMoney(state.economy.fiscalHole || 0)}</strong></div>
      ${Number(state.economy.fiscalHole) > 0 ? `<p class="notice">Desvios deixam um rombo nas contas: ele cobra ${formatMoney(projection.fiscalHoleCost || 0)} por mês (cresce com os juros) e pressiona a inflação.</p>` : ''}
      <div class="ledger-row"><span>Caixa 2</span><strong>${formatMoney(state.slush_fund || 0)}</strong></div>
      <button type="button" class="quiet-action danger-action" data-action="slush-fund">Desviar Fundos para as Ilhas Cayman</button>
    </section>
    ${inflationPanel(state)}
  </section>`;
}

export function renderCongress(state) {
  return LAWS.map((law) => {
    const lawState = state.laws[law.stateKey] ?? { approved: false, voteCompleted: false };
    const approved = lawState.approved;
    const completed = lawState.voteCompleted;
    return `<article class="law-row"><div><strong>${law.title}</strong><span>${law.description}</span></div><span class="bill-state ${approved ? 'approved' : completed ? 'rejected' : ''}">${approved ? 'Aprovada' : completed ? 'Rejeitada' : 'Em pauta'}</span><button type="button" class="quiet-action" data-action="open-law-vote" data-law="${law.id}" ${completed ? 'disabled' : ''}>${completed ? 'Encerrada' : 'Colocar em votação'}</button></article>`;
  }).join('');
}

export function inspectionCard(state) {
  const life = normalizeDiplomacyLife(state.diplomacyLife);
  if (!life.inspection) return '';
  const military = Boolean(life.inspection.military);
  return `<div class="congress-card inspection-card"><strong>Inspeção da AIEA</strong><p class="notice">Inspetores internacionais pedem acesso ao Plano Nuclear.${military ? ' Eles suspeitam da frente militar.' : ''} Se o prazo passar, vale como recusa.</p><small>Aceitar: ONU +6, relação +2 com todos e a frente civil avança${military ? '; a frente militar perde 20% e os militares reclamam' : ''}.</small><small>Recusar: ONU −8, relação −4 com todos. A segunda recusa seguida traz sanções.</small><div class="action-row"><button type="button" class="primary-action" data-action="inspection" data-accept="yes">Aceitar inspeção</button><button type="button" class="quiet-action danger-action" data-action="inspection" data-accept="no">Recusar</button></div></div>`;
}

export function summitCard(state) {
  const life = normalizeDiplomacyLife(state.diplomacyLife);
  const summit = life.summit ? SUMMITS[life.summit.id] : null;
  if (!summit) return '';
  const options = Object.entries(summit.options).map(([id, option], index) => {
    const chance = option.bias <= -0.05 ? null : Math.round(getSummitChance(state, option.bias) * 100);
    return `<div class="summit-option"><small>${option.detail}${chance === null ? '' : ` Chance de bom resultado: ${chance}%.`}</small><button type="button" class="${index === 0 ? 'primary-action' : 'quiet-action'}" data-action="summit" data-option="${id}">${option.label}</button></div>`;
  }).join('');
  return `<div class="congress-card summit-card"><strong>${summit.title} — ${summit.theme}</strong><p class="notice">${summit.text} Quem não comparece perde 2 pontos na ONU.</p>${options}</div>`;
}

export function identityPanel(state, collapsed = false) {
  const reputation = { ...normalizeReputation(state.reputation), active: getActiveTitles(state) };
  reputation.current = reputation.active[0] ?? null;
  const current = reputation.current ? TITLES[reputation.current] : null;
  const status = getRenameStatus(state);
  const original = getOriginalName(state);
  const annexed = getAnnexedCount(state);
  const heading = '<div class="panel-heading"><div><p class="eyebrow">Identidade</p><h2>Título e organização</h2></div>';
  const toggle = `<button type="button" class="quiet-action panel-toggle" data-action="toggle-identity" aria-expanded="${collapsed ? 'false' : 'true'}">${collapsed ? '[ + EXPANDIR ]' : '[ − MINIMIZAR ]'}</button>`;
  const titleBlock = current
    ? `<div class="identity-title"><strong>${current.icon} ${escapeHtml(current.label)}</strong><p class="notice">${escapeHtml(current.story)}</p><small>${escapeHtml(current.effects)}</small></div>`
    : '<p class="notice">Você ainda não tem um título. O mundo dá nomes a quem age: veja abaixo o que desbloqueia cada um.</p>';
  const others = TITLE_ORDER.filter((id) => id !== reputation.current).map((id) => {
    const title = TITLES[id];
    const owned = reputation.active.includes(id);
    return `<div class="ledger-row ${owned ? '' : 'identity-locked'}"><span>${title.icon} ${escapeHtml(title.label)}${owned ? ' (ativo)' : ''}</span><strong>${escapeHtml(owned ? title.effects : title.requirement)}</strong></div>`;
  }).join('');
  const suggestions = getOrgNameSuggestions(state).map((name) => `<button type="button" class="quiet-action" data-action="rename-org" data-name="${escapeHtml(name)}" ${status.available ? '' : 'disabled'} title="${escapeHtml(status.reason)}">${escapeHtml(name)}</button>`).join('');
  const renamed = original && original !== state.country?.nome;
  const orgBlock = `<div class="identity-org"><div class="ledger-row"><span>Nome da organização</span><strong>${escapeHtml(state.country?.nome ?? '')}${renamed ? ` (antes: ${escapeHtml(original)})` : ''}</strong></div>${status.available || annexed >= ORG_MIN_ANNEXED ? '' : `<p class="notice">${escapeHtml(status.reason)}</p>`}<label class="profile-field"><span>Novo nome (vale para o jogo todo)</span><input type="text" maxlength="${ORG_NAME_MAX}" data-org-name placeholder="Ex.: União Soviética" ${annexed >= ORG_MIN_ANNEXED ? '' : 'disabled'}></label><div class="action-row"><button type="button" class="primary-action" data-action="rename-org" ${status.available ? '' : 'disabled'} title="${escapeHtml(status.reason)}">Rebatizar a organização</button>${renamed ? '<button type="button" class="quiet-action" data-action="restore-org-name">Voltar ao nome original</button>' : ''}</div>${annexed >= ORG_MIN_ANNEXED ? `<small>${status.available ? 'Ou escolha uma sugestão:' : escapeHtml(status.reason)}</small><div class="action-row">${suggestions}</div>` : ''}</div>`;
  const stats = reputation.stats;
  const record = `<div class="ledger-row"><span>Seu histórico</span><strong>${stats.warsDeclared} guerra(s) declarada(s) · ${stats.ntpSigned} tratado(s) de não proliferação · ${stats.territoriesLost} território(s) perdido(s)</strong></div>`;
  const badge = `<span class="country-code">${current ? escapeHtml(current.label.toUpperCase()) : 'SEM TÍTULO'}</span>`;
  if (collapsed) {
    return `<section class="panel identity-panel is-collapsed">${heading}${badge}${toggle}</div><p class="notice">${current ? `${current.icon} ${escapeHtml(current.label)} · ` : ''}${escapeHtml(state.country?.nome ?? '')}</p></section>`;
  }
  return `<section class="panel identity-panel">${heading}${badge}${toggle}</div>${titleBlock}${others}${record}${orgBlock}</section>`;
}

function specialtyBadges(countryId) {
  return getSpecialties(countryId).map((type) => `${SPECIALTIES[type].icon} ${SPECIALTIES[type].label}`).join(' · ');
}

function specialtyLine(state, contact) {
  const types = getSpecialties(contact.id);
  if (!types.length) return '';
  const access = state ? getAccess(state, contact) : 0;
  const status = access > 0
    ? `Você aproveita ${Math.round(access * 100)}% (${accessLabel(contact)}).`
    : 'Sem acesso hoje: feche um acordo comercial, uma aliança ou conquiste o país.';
  return `<p class="specialty-line"><strong>Especialidades:</strong> ${specialtyBadges(contact.id)}. ${status}</p>`;
}

export function strategicPanel(state, collapsed = false, selected = null) {
  const supply = getSupply(state);
  const heading = '<div class="panel-heading"><div><p class="eyebrow">Geoeconomia</p><h2>Recursos estratégicos</h2></div>';
  const toggle = `<button type="button" class="quiet-action panel-toggle" data-action="toggle-strategic" aria-expanded="${collapsed ? 'false' : 'true'}">${collapsed ? '[ + EXPANDIR ]' : '[ − MINIMIZAR ]'}</button>`;
  const active = SPECIALTY_ORDER.filter((type) => supply[type].strength > 0).length;
  const badge = `<span class="country-code">${active}/${SPECIALTY_ORDER.length} ATIVOS</span>`;
  if (collapsed) return `<section class="panel strategic-panel is-collapsed">${heading}${badge}${toggle}</div><p class="notice">Cada país tem uma especialidade. Expanda para ver o que você aproveita.</p></section>`;
  const rows = SPECIALTY_ORDER.map((type) => {
    const info = SPECIALTIES[type];
    const entry = supply[type];
    const sources = entry.sources.slice(0, 3).map((source) => `${escapeHtml(source.name)} ${source.domestic ? '(própria)' : Math.round(source.access * 100) + '%'}`).join(' · ');
    const picked = selected === type;
    return `<article class="strategic-row"><div class="sector-head"><strong>${info.icon} ${info.long}</strong><span>${Math.round(entry.strength * 100)}%</span></div><div class="meter-track"><span style="width:${entry.strength * 100}%"></span></div><small>${info.effect} Agora: ${describeMonthly(type, entry.strength)}.</small><small>Fontes: ${sources || 'nenhuma'}.</small><button type="button" class="quiet-action" data-action="map-resource" data-resource="${type}" aria-pressed="${picked}">${picked ? 'Limpar do mapa' : 'Ver quem tem no mapa'}</button></article>`;
  }).join('');
  return `<section class="panel strategic-panel">${heading}${badge}${toggle}</div><p class="notice">Cada país tem uma especialidade. Você a aproveita com produção própria, acordo comercial, aliança, fantoche ou conquista. Guerra, sanções e embargos cortam o acesso.</p>${rows}</section>`;
}

export function nuclearRacePanel(state) {
  const pressure = getPlayerNuclearPressure(state);
  const programs = getPrograms(state);
  const race = normalizeNuclearRace(state.nuclearRace);
  if (pressure <= 0 && !programs.length) return '';
  const heading = '<div class="panel-heading"><div><p class="eyebrow">Segurança global</p><h2>Corrida nuclear</h2></div>';
  const intro = pressure > 0
    ? `<p class="notice">Seu Plano Nuclear preocupa o mundo (pressão <strong>${describePressure(pressure)}</strong>). Países que não são seus aliados podem iniciar programas próprios${race.alarmMonths > 0 ? ' — o mundo está em alerta agora' : ''}. Aliados não entram na corrida. Freie os programas com sanções, tratado de não proliferação, sabotagem, guerra, fantoche, desmilitarização ou anexação.</p>`
    : '<p class="notice">Seu país não tem programa nuclear ativo; os programas abaixo seguem em andamento.</p>';
  const rows = programs.map(({ id, contact, program, paused, rate }) => {
    const treaty = getRaceActionStatus(state, 'treaty', id);
    const sabotage = getRaceActionStatus(state, 'sabotage', id);
    const tags = [contact.sancionado_por_jogador ? 'sancionado' : '', contact.atWar ? 'em guerra' : '', paused ? `congelado (${program.pausedUntil - (Number(state.monthCounter) || 0)} m)` : ''].filter(Boolean).join(' · ');
    return `<article class="nuclear-program"><div class="sector-head"><strong>${escapeHtml(contact.name)}</strong><span>${Math.round(program.progress)}%${tags ? ' · ' + tags : ''}</span></div><div class="meter-track"><span style="width:${program.progress}%"></span></div><small>Avança cerca de ${paused ? 0 : rate.toFixed(1)}% por mês. Relação ${formatRelation(contact.relation)}.</small><div class="action-row"><button type="button" class="quiet-action" data-action="sanction" data-contact="${id}" ${contact.sancionado_por_jogador ? 'disabled' : ''} title="Reduz o ritmo em 65%, mas derruba a relação.">Sancionar</button><button type="button" class="quiet-action" data-action="nuclear-treaty" data-contact="${id}" ${treaty.available ? '' : 'disabled'} title="${treaty.reason}">Tratado de não proliferação ${treaty.cost ? formatMoney(treaty.cost) : ''}</button><button type="button" class="quiet-action" data-action="nuclear-sabotage" data-contact="${id}" ${sabotage.available ? '' : 'disabled'} title="${sabotage.reason}">Sabotar programa ${sabotage.cost ? formatMoney(sabotage.cost) : ''}</button><button type="button" class="quiet-action danger-action" data-action="war" data-contact="${id}" ${contact.atWar ? 'disabled' : ''}>Guerra</button></div></article>`;
  }).join('');
  const done = race.completed.length ? `<div class="ledger-row"><span>Países que fizeram a bomba na corrida</span><strong>${race.completed.map((id) => (state.geopolitics?.contacts ?? []).find((contact) => contact.id === id)?.name ?? id).join(', ')}</strong></div>` : '';
  return `<section class="panel nuclear-race-panel">${heading}<span class="country-code">${programs.length} PROGRAMA(S)</span></div>${intro}${rows || '<p class="notice">Nenhum país tem programa nuclear em curso.</p>'}${done}</section>`;
}

export function tradeWarPanel(state) {
  const tw = normalizeTradeWar(state.tradeWar);
  const active = tw.active;
  const aggressor = active ? (state.geopolitics?.contacts ?? []).find((contact) => contact.id === active.aggressorId) : null;
  const diversification = Math.round(tw.diversification);
  const meter = `<div class="sector-row"><div class="sector-head"><strong>Diversificação de mercados</strong><span>${diversification}%</span></div><div class="meter-track"><span style="width:${(diversification / DIVERSIFY_CAP) * 100}%"></span></div><small>Reduz o dano de guerras comerciais (até −44%) e a chance de elas começarem. Decai devagar com o tempo.</small></div>`;
  const diversify = getTradeWarActionStatus(state, 'diversify');
  const diversifyButton = `<button type="button" class="quiet-action" data-action="trade-war" data-kind="diversify" ${diversify.available ? '' : 'disabled'} title="${diversify.reason}">Abrir novos mercados ${diversify.cost ? formatMoney(diversify.cost) : ''}</button>`;
  const history = tw.history.length
    ? `<div class="ledger-row"><span>Últimas guerras comerciais</span><strong>${tw.history.slice(-3).map((item) => `${(state.geopolitics?.contacts ?? []).find((contact) => contact.id === item.aggressorId)?.name ?? item.aggressorId} (${{ acordo: 'acordo', cansaco: 'desgaste', cancelada: 'encerrada' }[item.outcome]})`).join(', ')}</strong></div>`
    : '';
  const loss = `<div class="ledger-row"><span>Perda acumulada em guerras comerciais</span><strong>${formatMoney(tw.totalLoss)}</strong></div>`;
  const heading = '<div class="panel-heading"><div><p class="eyebrow">Comércio exterior</p><h2>Guerra comercial</h2></div>';
  if (!active) {
    const risk = describeRisk(getTradeWarRisk(state));
    return `<section class="panel trade-war-panel">${heading}<span class="country-code">PAZ COMERCIAL</span></div><p class="notice">Nenhum parceiro impôs tarifas. Risco de guerra comercial: <strong>${risk}</strong>. Sanções, recusas à AIEA, arsenal nuclear e reputação baixa na ONU aumentam o risco; mercados diversificados diminuem.</p>${meter}<div class="action-row">${diversifyButton}</div>${loss}${history}</section>`;
  }
  const sectors = active.hitSectors.map((id) => SECTOR_DEFS[id]?.label ?? id).join(' e ');
  const monthly = getMonthlyTradeWarLoss(state);
  const mitigation = Math.round((1 - getTradeWarMitigation(state)) * 100);
  const statusOf = (kind) => getTradeWarActionStatus(state, kind);
  const retaliate = statusOf('retaliate');
  const subsidy = statusOf('subsidy');
  const negotiate = statusOf('negotiate');
  const appeal = statusOf('appeal');
  const negotiateButtons = Object.values(CONCESSIONS).map((concession) => `<div class="summit-option"><small>${concession.detail} Chance de acordo: ${Math.round(getNegotiationChance(state, concession.id) * 100)}%. Sucesso: tarifa −15 pontos.</small><button type="button" class="quiet-action" data-action="trade-war" data-kind="negotiate" data-option="${concession.id}" ${negotiate.available ? '' : 'disabled'} title="${negotiate.reason}">Negociar: ${concession.label}</button></div>`).join('');
  return `<section class="panel trade-war-panel">${heading}<span class="country-code">TARIFA ${active.tariff}%</span></div>
    <p class="notice"><strong>${escapeHtml(aggressor?.name ?? active.aggressorId)}</strong> impôs tarifas de ${active.tariff}% sobre suas exportações. Setores mais atingidos: ${sectors}.</p>
    <div class="ledger-row"><span>Perda estimada por mês (PIB)</span><strong>${formatMoney(monthly)}</strong></div>
    <div class="ledger-row"><span>Dano evitado por suas medidas</span><strong>${mitigation}%</strong></div>
    <div class="ledger-row"><span>Duração / perda desta guerra</span><strong>${Math.max(0, (Number(state.monthCounter) || 0) - active.startMonth)} mês(es) · ${formatMoney(active.loss)}</strong></div>
    ${meter}
    <div class="summit-option"><small>${active.retaliated ? 'Você já retaliou: a tarifa escala +5 a cada 3 meses e as chances de acordo caem.' : 'Retaliar: dano −12%, entra receita de tarifas e a inflação sobe. A disputa escala +5 pontos a cada 3 meses e a relação cai 10.'}</small><button type="button" class="quiet-action danger-action" data-action="trade-war" data-kind="retaliate" ${retaliate.available ? '' : 'disabled'} title="${retaliate.reason}">${active.retaliated ? 'Retaliação em curso' : 'Retaliar com tarifas'}</button></div>
    ${negotiateButtons}
    <div class="summit-option"><small>Recurso na ONU: chance ${Math.round(getAppealChance(state) * 100)}% de derrubar 10 pontos de tarifa. Falhar custa 2 pontos de reputação.</small><button type="button" class="quiet-action" data-action="trade-war" data-kind="appeal" ${appeal.available ? '' : 'disabled'} title="${appeal.reason}">Recorrer à ONU</button></div>
    <div class="summit-option"><small>Subsídio aos setores atingidos: dano −30%, custa ${formatMoney(subsidy.cost ?? 0)} por mês enquanto estiver ligado.</small><button type="button" class="quiet-action" data-action="trade-war" data-kind="subsidy">${active.subsidy ? 'Desligar subsídio' : 'Ligar subsídio'}</button></div>
    <div class="action-row">${diversifyButton}</div>${loss}${history}</section>`;
}

function diplomacyLifePanel(state) {
  const life = normalizeDiplomacyLife(state.diplomacyLife);
  const bonus = life.summitBonus;
  const bonusLabel = { trade: 'comércio mais aquecido (+PIB)', goodwill: 'boa vontade com todos (+relação)', calm: 'ruas mais calmas (−tensão)' };
  const left = bonus ? Math.max(0, bonus.until - (Number(state.monthCounter) || 0)) : 0;
  const cards = `${summitCard(state)}${inspectionCard(state)}`;
  const status = `<div class="ledger-row"><span>Cúpulas de que participou</span><strong>${life.summitsHeld}</strong></div><div class="ledger-row"><span>Inspeções aceitas</span><strong>${life.inspectionsAccepted}</strong></div>${bonus ? `<div class="ledger-row"><span>Acordo de cúpula em vigor</span><strong>${bonusLabel[bonus.kind]} · ${left} mês(es)</strong></div>` : ''}`;
  return `<section class="panel diplomacy-life-panel"><div class="panel-heading"><div><p class="eyebrow">Agenda internacional</p><h2>Cúpulas e inspeções</h2></div></div>${cards || '<p class="notice">Sem convites nem pedidos da AIEA agora. Cúpulas acontecem a cada cerca de 10 meses; a AIEA aparece quando o Plano Nuclear avança.</p>'}${status}</section>`;
}

function congressLifePanel(state) {
  const life = normalizeCongressLife(state.congressLife);
  const blocs = state.congress.blocs.map((bloc) => {
    const loyalty = Math.round(getBlocLoyalty(bloc));
    const tone = loyalty >= 60 ? 'positive' : loyalty < 40 ? 'negative' : '';
    return `<div class="sector-row"><div class="sector-head"><strong>${bloc.label}</strong><span class="${tone}">lealdade ${loyalty}%</span></div><div class="meter-track"><span style="width:${loyalty}%"></span></div></div>`;
  }).join('');
  const demandBloc = life.demand ? state.congress.blocs.find((bloc) => bloc.id === life.demand.blocId) : null;
  const demand = life.demand && demandBloc
    ? `<div class="congress-card"><strong>Favor cobrado: bancada ${demandBloc.label}</strong><p class="notice">Querem uma verba para suas bases: ${formatMoney(life.demand.cost)}. Se o prazo passar sem resposta, a bancada se ofende.</p><div class="action-row"><button type="button" class="primary-action" data-action="congress-demand" data-accept="yes">Conceder</button><button type="button" class="quiet-action" data-action="congress-demand" data-accept="no">Recusar</button></div></div>`
    : '';
  const bill = life.bill ? OPPOSITION_BILLS[life.bill.id] : null;
  const billCard = bill
    ? `<div class="congress-card"><strong>Projeto da oposição: ${bill.title}</strong><p class="notice">${bill.text}</p><small>${bill.sanction}</small><small>${bill.veto}</small><div class="action-row"><button type="button" class="primary-action" data-action="opposition-bill" data-choice="sanction">Sancionar</button><button type="button" class="quiet-action danger-action" data-action="opposition-bill" data-choice="veto">Vetar</button></div></div>`
    : '';
  return `<section class="panel congress-life-panel"><div class="panel-heading"><div><p class="eyebrow">Base aliada</p><h2>Coalizão e articulação</h2></div></div>${blocs}${demand}${billCard}${!demand && !billCard ? '<p class="notice">Sem pedidos nem projetos da oposição no momento. A lealdade das bancadas oscila com a economia, o orçamento e o seu apoio interno.</p>' : ''}</section>`;
}

export function congressView(state) {
  if (state.regime.type === 'dictatorship') return `<section class="panel"><p class="eyebrow">Instituições</p><h2>Congresso suspenso</h2><p class="notice">Leis sao aprovadas por decreto enquanto durar o estado de sitio.</p></section>`;
  const forecast = getVoteForecast({
    ...state.congress,
    blocs: state.congress.blocs.map((bloc) => ({
      ...bloc,
      support: bloc.baseSupport ? Math.min(1, 0.01 + (bloc.id === 'left' ? 0.82 : bloc.id === 'center' ? 0.58 : bloc.id === 'right' ? 0.28 : 0.36) + bloc.support) : bloc.support,
    })),
  }, state.factions);
  const revolutionReady = state.regime.type === 'democracy' && state.factions.trabalhadores > 80 && state.factions.militares > 60 && state.factions.elite < 40;
  const constitutionReady = canPromulgarConstituicao(state);
  const elite = Number(state.factions.elite || 0).toFixed(0);
  const workers = Number(state.factions.trabalhadores || 0).toFixed(0);
  const military = Number(state.factions.militares || 0).toFixed(0);
  const religious = Number(state.factions.religiosos || 0).toFixed(0);
  return `<section class="view-grid congress-grid">
    <section class="panel bill-panel"><div class="panel-heading"><div><p class="eyebrow">Projetos de lei</p><h2>Pauta do Congresso</h2></div></div><div id="lista-leis" class="law-list">${renderCongress(state)}</div><div class="vote-meter"><div class="meter-track"><span style="width:${percentage((forecast.votesFor / forecast.requiredVotes) * 100)}%"></span></div><strong>${forecast.votesFor} / ${forecast.requiredVotes} votos estimados</strong></div></section>
    <section class="panel bloc-panel">
      <div class="panel-heading"><div><p class="eyebrow">Bancadas</p><h2>Articulação</h2></div></div>
      <div class="bloc-list">${state.congress.blocs.map((bloc) => `<article class="bloc-row"><div><strong>${bloc.label}</strong><span>${bloc.seats} assentos</span></div><button type="button" class="quiet-action" data-action="negotiate" data-bloc="${bloc.id}" ${bloc.negotiated ? 'disabled' : ''}>${bloc.negotiated ? 'Apoio obtido' : `Negociar ${formatMoney(bloc.negotiationCost)}`}</button></article>`).join('')}</div><div class="ledger-row"><span>Elite / Trabalhadores</span><strong>${elite} / ${workers}</strong></div><div class="ledger-row"><span>Militares / Religiosos</span><strong>${military} / ${religious}</strong></div><button type="button" class="quiet-action danger-action" data-action="socialist-revolution" ${revolutionReady ? '' : 'disabled'}>Decretar Revolução Socialista</button><button type="button" class="quiet-action constitution-action" data-action="constitution-open" ${constitutionReady ? '' : 'disabled'}>Promulgar Nova Constituicao</button>
    </section>
    ${congressLifePanel(state)}
  </section>`;
}

const MAP_FILTERS = Object.freeze([
  ['all', 'Todos'], ['allies', 'Aliados'], ['trade', 'Comércio'], ['hostile', 'Hostis'], ['war', 'Em guerra'], ['annexed', 'Meu território'], ['blocs', 'Coalizões'], ['pacts', 'Pactos'], ['rival', 'Anexados por rivais'], ['nuclear', 'Nucleares'], ['rich', 'Mais ricos'],
]);

function mapStatus(contact) {
  if (contact.annexedBy) return 'rival';
  if (contact.anexado || contact.annexed) return 'annexed';
  if (contact.atWar) return 'war';
  if (contact.alliance) return 'allies';
  if (contact.tradeTreaty) return 'trade';
  if ((Number(contact.relation) || 0) < 20) return 'hostile';
  return 'neutral';
}

function mapMatches(contact, filter, richIds, extra = {}) {
  if (filter === 'all') return true;
  if (filter === 'blocs') return extra.blocIds?.has(contact.id) === true;
  if (filter === 'pacts') return extra.pactIds?.has(contact.id) === true;
  if (filter === 'mission') return extra.missionIds?.has(contact.id) === true;
  if (filter === 'nuclear') return contact.has_nukes === true;
  if (filter === 'rich') return richIds.has(contact.id);
  return mapStatus(contact) === filter;
}

// Mapa-mundi: cada pais e um contorno clicavel, colorido pela relacao com o jogador ou pelo tratado em vigor.
const MAP_REGION_LABELS = Object.freeze([['world', 'Mundo'], ['americas', 'Américas'], ['europe', 'Europa'], ['africa', 'África'], ['asia', 'Ásia'], ['oceania', 'Oceania']]);

// Sem tratado: do vermelho escuro (relacao -100) ao verde escuro (+100), para ver de relance quem esta distante.
function relationFill(relation) {
  const value = Math.max(-100, Math.min(100, Number(relation) || 0));
  const hue = 8 + ((value + 100) / 200) * 112;
  return `hsl(${hue.toFixed(0)} 38% 30%)`;
}

// Centro aproximado de um pais no mapa (caixa que envolve o contorno ou o ponto, para os pequenos).
function mapCountryCenter(id) {
  if (COUNTRY_POINTS[id]) return COUNTRY_POINTS[id];
  const path = COUNTRY_PATHS[id];
  if (!path) return null;
  const numbers = path.match(/-?\d+(?:\.\d+)?/g)?.map(Number) ?? [];
  const xs = numbers.filter((_, index) => index % 2 === 0);
  const ys = numbers.filter((_, index) => index % 2 === 1);
  if (!xs.length || xs.length !== ys.length) return null;
  return [(Math.min(...xs) + Math.max(...xs)) / 2, (Math.min(...ys) + Math.max(...ys)) / 2];
}

export function diplomacyMap(state, mapUi = {}) {
  const filter = (MAP_FILTERS.some(([id]) => id === mapUi.filter) || mapUi.filter === 'mission') ? mapUi.filter : 'all';
  const region = MAP_REGIONS[mapUi.region] ? mapUi.region : 'world';
  const contacts = (state.world ?? state.geopolitics.contacts).filter((contact) => (!contact.destruido || contact.anexado || contact.annexed || contact.annexedBy) && contact.id !== state.country.id && (COUNTRY_PATHS[contact.id] || COUNTRY_POINTS[contact.id]));
  const tariffId = normalizeTradeWar(state.tradeWar).active?.aggressorId;
  const programIds = new Set(Object.keys(normalizeNuclearRace(state.nuclearRace).programs));
  const worldOrder = normalizeWorldOrder(state.worldOrder);
  const competitiveMode = state.missionMode?.active === true;
  const pactIds = new Set(listPacts(state).map((item) => item.id));
  const blocIds = new Set(worldOrder.coalitions.flatMap((item) => item.members));
  const richIds = new Set([...contacts].sort((a, b) => (Number(b.pib_base) || 0) - (Number(a.pib_base) || 0)).slice(0, 25).map((contact) => contact.id));
  const shapes = contacts.map((contact) => {
    const status = contact.id === tariffId ? 'tariff' : (programIds.has(contact.id) && !contact.atWar ? 'atomic' : mapStatus(contact));
    const matches = mapMatches(contact, filter, richIds, { blocIds, pactIds, missionIds: new Set(normalizeMissions(state.missions).active ? getTargets(state, normalizeMissions(state.missions).active.id) : []) }) && (!mapUi.resource || getSpecialties(contact.id).includes(mapUi.resource));
    const selected = mapUi.selected === contact.id;
    const ownerId = competitiveMode ? getCountryOwner(state, contact.id) : null;
    const ownerColor = ownerId ? getCompetitivePlayerColor(state.missionMode, ownerId) : '';
    const classes = `map-shape map-shape--${status === 'annexed' ? 'mine' : status}${matches ? '' : ' is-dim'}${selected ? ' is-selected' : ''}${pactIds.has(contact.id) ? ' has-pact' : ''}${blocIds.has(contact.id) ? ' in-bloc' : ''}${ownerId ? ' competitive-territory' : ''}`;
    const bloc = getCoalitionOf(state, contact.id);
    const styleParts = [status === 'neutral' || status === 'hostile' ? `fill:${relationFill(contact.relation)}` : '', ownerColor ? `fill:${ownerColor}` : '', bloc ? `stroke:${coalitionColor(bloc)};stroke-width:2.4` : ''].filter(Boolean);
    const fill = styleParts.length ? ` style="${styleParts.join(';')}"` : '';
    const attrs = `class="${classes}"${fill} data-action="map-country" data-country="${contact.id}" role="button" tabindex="0" aria-label="${escapeHtml(contact.name)}"`;
    const annexer = contact.annexedBy ? contacts.concat(state.geopolitics.contacts).find((item) => item.id === contact.annexedBy)?.name ?? contact.annexedBy : '';
    const ownerName = ownerId ? getCompetitivePlayer(state.missionMode, ownerId)?.name : '';
    const extraTitle = `${bloc ? ` · coalizão ${bloc.name}` : ''}${pactIds.has(contact.id) ? ' · pacto de não agressão' : ''}${ownerName ? ` · controlado por ${ownerName}` : ''}`;
    const title = `<title>${escapeHtml(contact.name)} · ${status === 'annexed' ? 'território seu' : status === 'rival' ? `${contact.donated ? 'doado a' : 'anexado por'} ${escapeHtml(annexer)}` : `relação ${formatRelation(contact.relation)}`}${escapeHtml(extraTitle)}</title>`;
    if (COUNTRY_PATHS[contact.id]) return `<path d="${COUNTRY_PATHS[contact.id]}" ${attrs}>${title}</path>`;
    const [x, y] = COUNTRY_POINTS[contact.id];
    return `<circle cx="${x}" cy="${y}" r="3.6" ${attrs}>${title}</circle>`;
  }).join('');
  const homeOwnerColor = competitiveMode ? getCompetitivePlayerColor(state.missionMode, getCountryOwner(state, state.country.id)) : '';
  const homeStyle = homeOwnerColor ? ` style="fill:${homeOwnerColor}"` : '';
  const home = COUNTRY_PATHS[state.country.id]
    ? `<path d="${COUNTRY_PATHS[state.country.id]}" class="map-shape map-shape--self competitive-territory"${homeStyle}><title>${escapeHtml(state.country.nome)} (você)</title></path>`
    : (COUNTRY_POINTS[state.country.id] ? `<circle cx="${COUNTRY_POINTS[state.country.id][0]}" cy="${COUNTRY_POINTS[state.country.id][1]}" r="5" class="map-shape map-shape--self competitive-territory"${homeStyle}></circle>` : '');
  const regionChips = MAP_REGION_LABELS.map(([id, label]) => `<button type="button" class="map-chip map-chip--region" data-action="map-region" data-region="${id}" aria-pressed="${id === region}">${label}</button>`).join('');
  const activeMission = normalizeMissions(state.missions).active;
  const missionIds = new Set(activeMission ? getTargets(state, activeMission.id) : []);
  const filterChips = [...MAP_FILTERS, ...(activeMission ? [['mission', 'Missão']] : [])].map(([id, label]) => `<button type="button" class="map-chip" data-action="map-filter" data-filter="${id}" aria-pressed="${id === filter}">${label}</button>`).join('');
  const picked = contacts.find((contact) => contact.id === mapUi.selected);
  const attackBase = mapUi.attackFrom ? contacts.find((item) => item.id === mapUi.attackFrom) : null;
  const resourceBanner = mapUi.resource && SPECIALTIES[mapUi.resource] ? `<p class="notice resource-banner">Mostrando no mapa os países com ${SPECIALTIES[mapUi.resource].icon} ${SPECIALTIES[mapUi.resource].long}. <button type="button" class="quiet-action" data-action="map-resource" data-resource="">Limpar</button></p>` : '';
  const attackBanner = attackBase ? `<p class="notice attack-banner">Modo ataque: escolha no mapa o país a atacar saindo de <strong>${escapeHtml(attackBase.name)}</strong>. <button type="button" class="quiet-action" data-action="attack-cancel">Cancelar</button></p>` : '';
  const legend = mapLegend(state, worldOrder);
  const card = picked ? attackBanner + mapCountryCard(picked, picked.id === tariffId, state, mapUi, programIds.has(picked.id)) : '<p class="notice">Clique em um país para ver os dados e agir. Verde: aliado · azul: comércio · vermelho vivo: guerra · tons de vermelho a verde: relação (do pior ao melhor) · ciano: você e os países que anexou (território seu) · laranja: quem impôs tarifas a você · roxo: país com programa nuclear em curso.</p>';
  const competitiveBanner = competitiveMode ? `<p class="notice competitive-map-banner">CORES DE COMANDO: ${state.missionMode.players.map((player) => `<span><i style="--mission-color:${escapeHtml(player.color)}"></i>${escapeHtml(player.name)}</span>`).join(' · ')}. Selecione um território rival para atacar no seu turno.</p>` : '';
  const [bx, by, bw, bh] = MAP_REGIONS[region];
  const zoom = Math.min(8, Math.max(1, Number(mapUi.zoom) || 1));
  const vw = bw / zoom;
  const vh = bh / zoom;
  const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
  const vx = clamp(Number.isFinite(mapUi.cx) ? mapUi.cx - vw / 2 : bx + (bw - vw) / 2, 0, 1000 - vw);
  const vy = clamp(Number.isFinite(mapUi.cy) ? mapUi.cy - vh / 2 : by + (bh - vh) / 2, 0, 500 - vh);
  const zoomControls = `<div class="map-zoom" aria-label="Zoom do mapa"><button type="button" data-action="map-zoom" data-dir="in" aria-label="Aumentar zoom" title="Aumentar">+</button><button type="button" data-action="map-zoom" data-dir="out" aria-label="Diminuir zoom" title="Diminuir">−</button><button type="button" data-action="map-zoom" data-dir="reset" aria-label="Restaurar zoom" title="Restaurar">⟲</button><span>${zoom.toFixed(1).replace('.0', '')}x</span></div>`;
  return `<div class="diplomacy-map">${picked ? '' : attackBanner}${competitiveBanner}${resourceBanner}<div class="map-search"><input type="search" list="map-country-list" data-map-search placeholder="Buscar país no mapa e dar zoom…" aria-label="Buscar país no mapa"><datalist id="map-country-list">${contacts.map((item) => `<option value="${escapeHtml(item.name)}"></option>`).join('')}</datalist></div><div class="map-filters">${regionChips}</div><div class="map-filters">${filterChips}</div><div class="map-stage">${zoomControls}<svg class="world-map-svg" data-zoom="${zoom}" viewBox="${vx} ${vy} ${vw} ${vh}" role="group" aria-label="Mapa-múndi de relações internacionais"><rect x="0" y="0" width="1000" height="500" class="map-ocean"></rect><path d="${LAND_BACKGROUND}" class="map-land"></path>${shapes}${home}</svg></div>${legend}${card}</div>`;
}

const STATUS_LABEL = Object.freeze({ mine: ['✔ anexado', 'positive'], rival: ['anexado por rival', 'negative'], war: ['em guerra', ''], puppet: ['fantoche seu', ''], free: ['independente', ''], lost: ['indisponível', 'negative'] });

function challengesPanel(state) {
  const data = normalizeChallenges(state.challenges);
  const running = Object.keys(data.active).length;
  const rows = CHALLENGE_LIST.map((def) => {
    const status = getChallengeStatus(state, def.id);
    const value = getChallengeValue(state, def.id);
    const pct = Math.round((value / def.goal) * 100);
    const action = status.done ? '<span class="notice positive">✔ Cumprido</span>' : status.running
      ? `<button type="button" class="quiet-action" data-action="challenge-abandon" data-challenge="${def.id}">Desistir</button>`
      : `<button type="button" class="primary-action" data-action="challenge-start" data-challenge="${def.id}" ${status.available ? '' : 'disabled'} title="${escapeHtml(status.reason)}">Aceitar</button>`;
    const bar = status.running ? `<div class="meter-track"><span style="width:${pct}%"></span></div><small>${value}/${def.goal} ${escapeHtml(def.unit)}</small>` : '';
    return `<article class="branch-row challenge-row"><div><strong>${def.icon} ${escapeHtml(def.title)}</strong><span>${escapeHtml(def.text)} Recompensa: ${escapeHtml(def.reward.label)}.</span>${bar}</div>${action}</article>`;
  }).join('');
  return `<section class="panel challenges-panel"><div class="panel-heading"><div><p class="eyebrow">Objetivos de variedade</p><h2>Desafios</h2></div><span class="country-code">${running}/${MAX_ACTIVE_CHALLENGES} ATIVOS</span></div><p class="notice">Objetivos acompanhados automaticamente, sem mudar de país. Até ${MAX_ACTIVE_CHALLENGES} ao mesmo tempo.</p><div class="branch-list">${rows}</div></section>`;
}

function worldNewsPanel(state) {
  const items = normalizeWorldNews(state.worldNews).slice(0, 30);
  const rows = items.map((item) => `<li><span>${item.calendar ? `${MONTHS[(item.calendar.month ?? 1) - 1]} ${item.calendar.year}` : `Mês ${item.month}`}</span> ${NEWS_KINDS[item.kind]} ${escapeHtml(item.text)}</li>`).join('');
  return `<section class="panel world-news-panel"><div class="panel-heading"><div><p class="eyebrow">Linha do tempo</p><h2>Notícias do mundo</h2></div><span class="country-code">${items.length} REGISTROS</span></div>${rows ? `<ol class="world-news-list">${rows}</ol>` : '<p class="notice">Nada digno de nota ainda. Anexações de rivais, coalizões, pactos e contratos aparecem aqui.</p>'}</section>`;
}

export function missionsView(state) {
  const data = normalizeMissions(state.missions);
  const cards = MISSION_LIST.map((mission) => {
    const progress = getProgress(state, mission.id);
    const status = getMissionStatus(state, mission.id);
    const done = data.completed[mission.id];
    const running = data.active?.id === mission.id;
    const percent = progress.total ? Math.round((progress.done / progress.total) * 100) : 0;
    const chips = progress.items.map((item) => `<span class="mission-chip mission-chip--${item.status}" title="${escapeHtml(STATUS_LABEL[item.status][0])}">${escapeHtml(item.name)}</span>`).join('');
    const action = done
      ? '<span class="country-code">CUMPRIDA</span>'
      : running
        ? '<button type="button" class="quiet-action danger-action" data-action="mission-abandon">Abandonar missão</button>'
        : `<button type="button" class="primary-action" data-action="mission-preview" data-mission="${mission.id}" ${status.available ? '' : 'disabled'} title="${escapeHtml(status.reason)}">Ver dossiê e aceitar</button>`;
    const doneNote = done ? `<p class="notice">Concluída em ${describeMissionTime(done.months)} com ${done.wars} guerra(s) declarada(s). <button type="button" class="quiet-action" data-action="mission-preview" data-mission="${mission.id}">Reler o dossiê</button></p>` : '';
    const readNote = !done && !running ? `<p class="notice"><button type="button" class="quiet-action" data-action="mission-preview" data-mission="${mission.id}">Ler a história</button></p>` : '';
    const lostNote = progress.lost && !done ? '<p class="notice negative">Algum alvo foi destruído e não pode mais ser anexado: abandone a missão ou escolha outra.</p>' : '';
    return `<section class="panel mission-card-panel${running ? ' is-running' : ''}${done ? ' is-done' : ''}"><div class="panel-heading"><div><p class="eyebrow">${mission.icon} Dificuldade ${escapeHtml(mission.difficulty)}</p><h2>${escapeHtml(mission.title)}</h2></div>${action}</div><p class="notice">${escapeHtml(mission.subtitle)}. ${escapeHtml(mission.objective)}</p><div class="ledger-row"><span>Progresso</span><strong>${progress.done} / ${progress.total}</strong></div><div class="meter-track"><span style="width:${percent}%"></span></div><div class="mission-chips">${chips}</div>${doneNote}${readNote}${lostNote}</section>`;
  }).join('');
  return `<section class="view-grid missions-grid"><section class="panel"><div class="panel-heading"><div><p class="eyebrow">Desafios históricos</p><h2>Missões</h2></div><span class="country-code">${Object.keys(data.completed).length}/${MISSION_LIST.length} CUMPRIDAS</span></div><p class="notice">Escolha uma missão para ler a história real do império e aceitar o desafio. Só uma missão fica ativa por vez, e o progresso conta países que você anexou. Use o filtro "Missão" no mapa da Diplomacia para ver os alvos.</p></section>${cards}${challengesPanel(state)}</section>`;
}

export function renderMissionOverlay(state, ui = {}) {
  const data = normalizeMissions(state.missions);
  const epilogueId = data.pendingEpilogue;
  const previewId = MISSIONS[ui.preview] ? ui.preview : null;
  if (!previewId && !epilogueId) return '';
  if (previewId) {
    const mission = MISSIONS[previewId];
    const status = getMissionStatus(state, previewId);
    const targets = getProgress(state, previewId);
    const numbers = mission.story.numbers.map(([label, value]) => `<div class="ledger-row"><span>${escapeHtml(label)}</span><strong>${escapeHtml(value)}</strong></div>`).join('');
    const homeName = COUNTRIES.find((country) => country.id === mission.home)?.nome ?? mission.home;
    const switching = mission.home && mission.home !== state.country?.id;
    const accept = status.available ? '<button type="button" class="primary-action" data-action="mission-accept">Aceitar missão</button>' : `<span class="notice">${escapeHtml(status.reason)}</span>`;
    return `<div class="mission-overlay" role="dialog" aria-modal="true" aria-labelledby="mission-title"><article class="mission-story"><p class="eyebrow">${mission.icon} Dossiê histórico</p><h2 id="mission-title">${escapeHtml(mission.title)}</h2><h3>Como começou</h3><p>${escapeHtml(mission.story.origin)}</p><h3>O auge</h3><p>${escapeHtml(mission.story.peak)}</p><h3>Como terminou</h3><p>${escapeHtml(mission.story.end)}</p><h3>Em números</h3>${numbers}<h3>Sua missão</h3><p>${escapeHtml(mission.objective)} São ${targets.total} países. Recompensa: ${escapeHtml(mission.reward.label)}.</p><p class="notice">Você governará <strong>${escapeHtml(homeName)}</strong>, o país da história.${switching && status.available ? ` Aceitar inicia uma nova partida como ${escapeHtml(homeName)} (a partida atual será substituída; missões já cumpridas ficam guardadas).` : ''}</p><div class="modal-actions">${accept}<button type="button" class="quiet-action" data-action="mission-close">Fechar</button></div></article></div>`;
  }
  const mission = MISSIONS[epilogueId];
  const done = data.completed[epilogueId];
  const rows = [['Tempo da campanha', describeMissionTime(done.months)], ['Países reunidos', String(done.targets)], ['Guerras declaradas', String(done.wars)], ['População reunida', formatNumber.format(done.population)], ['Área reunida', `${formatNumber.format(Math.round(done.area))} km²`]];
  const numbers = rows.map(([label, value]) => `<div class="ledger-row"><span>${escapeHtml(label)}</span><strong>${escapeHtml(value)}</strong></div>`).join('');
  return `<div class="mission-overlay" role="dialog" aria-modal="true" aria-labelledby="mission-title"><article class="mission-story mission-story--epilogue"><p class="eyebrow">${mission.icon} Missão cumprida</p><h2 id="mission-title">${escapeHtml(mission.title)}</h2><h3>Como terminou na história real</h3><p>${escapeHtml(mission.story.end)}</p><h3>Como terminou na sua versão</h3><p>${escapeHtml(mission.epilogue)}</p><h3>Os números da sua campanha</h3>${numbers}<p class="notice">Recompensa recebida: ${escapeHtml(mission.reward.label)}.</p><div class="modal-actions"><button type="button" class="primary-action" data-action="mission-epilogue-close">Continuar</button></div></article></div>`;
}

function mapLegend(state, order) {
  const names = (ids) => ids.map((id) => (state.geopolitics.contacts.find((item) => item.id === id)?.name ?? id)).join(', ');
  const blocs = order.coalitions.map((item) => `<li><i class="legend-swatch legend-swatch--bloc" style="border-color:${coalitionColor(item)}"></i><span><strong>${escapeHtml(item.name)}</strong> (${item.members.length}/${COALITION_MAX_MEMBERS}): ${escapeHtml(names(item.members))}</span></li>`).join('');
  return `<div class="map-legend" aria-label="Legenda das coalizões e pactos"><ul><li><i class="legend-swatch legend-swatch--pact"></i><span><strong>Pacto de não agressão</strong>: contorno tracejado dourado. O parceiro não declara guerra nem ataca seus territórios.</span></li><li><i class="legend-swatch legend-swatch--rival"></i><span><strong>Anexado por rival</strong>: país engolido por outra potência.</span></li>${blocs || '<li class="muted"><i class="legend-swatch legend-swatch--bloc"></i><span><strong>Coalizões</strong> (tipo OTAN, até ${COALITION_MAX_MEMBERS} países, um país só em uma): surgem quando o mundo reage às suas anexações. Contorno colorido no mapa; atacar um membro é atacar todos.</span></li>'}</ul></div>`;
}

function worldOrderControls(state, contact) {
  if (contact.annexedBy) {
    const captor = state.geopolitics.contacts.find((item) => item.id === contact.annexedBy);
    const lib = getLiberationStatus(state, contact.id);
    const cost = lib.cost ? ` (${formatMoney(lib.cost)})` : '';
    return `<div class="troop-controls"><small>Anexado por <strong>${escapeHtml(captor?.name ?? contact.annexedBy)}</strong>. ${lib.available ? 'Suas forças bastam para uma campanha de libertação.' : escapeHtml(lib.reason)}</small><div class="action-row"><button type="button" class="quiet-action" data-action="liberate" data-contact="${contact.id}" data-keep="no" ${lib.available ? '' : 'disabled'} title="${escapeHtml(lib.reason)}">Libertar e devolver a independência${cost}</button><button type="button" class="quiet-action danger-action" data-action="liberate" data-contact="${contact.id}" data-keep="yes" ${lib.available ? '' : 'disabled'} title="${escapeHtml(lib.reason)}">Libertar e anexar${cost}</button></div></div>`;
  }
  if (contact.destruido || contact.anexado || contact.annexed || contact.wasteland) return '';
  let proxyControls = '';
  if (!contact.alliance && !(contact.puppet && contact.is_puppet_of === 'jogador') && !getPact(state, contact.id)) {
    const options = getProxyContractors(state).filter((item) => item.id !== contact.id).map((item) => ({ item, status: getProxyStatus(state, item.id, contact.id) })).sort((a, b) => (Number(b.item.relation) || 0) - (Number(a.item.relation) || 0)).slice(0, 25);
    if (options.length) {
      const usable = options.some((entry) => entry.status.available);
      const cost = options.find((entry) => entry.status.cost)?.status.cost;
      proxyControls = `<div class="action-row"><select data-proxy-from="${contact.id}" aria-label="Quem ataca por você">${options.map(({ item, status }) => `<option value="${item.id}" ${status.available ? '' : 'disabled'}>${escapeHtml(item.name)}${status.available ? ` (${Math.round(status.chance * 100)}%)` : ` — ${escapeHtml(status.reason)}`}</option>`).join('')}</select><button type="button" class="quiet-action danger-action" data-action="order-proxy" data-target="${contact.id}" ${usable ? '' : 'disabled'} title="Paga só se o país aceitar. Pode vazar.">Encomendar ataque${cost ? ` (${formatMoney(cost)})` : ''}</button></div>`;
    }
  }
  const pact = getPact(state, contact.id);
  const bloc = getCoalitionOf(state, contact.id);
  let blocActions = '';
  if (bloc && !bloc.player) {
    const bribe = getBribeStatus(state, contact.id);
    blocActions = `<button type="button" class="quiet-action" data-action="bribe-member" data-contact="${contact.id}" ${bribe.available ? '' : 'disabled'} title="${escapeHtml(bribe.reason)}">Subornar para sair da coalizão${bribe.available ? ` (${formatMoney(bribe.cost)} · ${Math.round(bribe.chance * 100)}%)` : ''}</button>`;
  } else if (bloc?.player) {
    blocActions = `<button type="button" class="quiet-action" data-action="leave-bloc" data-contact="${contact.id}">Tirar do meu bloco</button>`;
  } else if (contact.alliance) {
    const invite = getInviteStatus(state, contact.id);
    blocActions = `<button type="button" class="quiet-action" data-action="invite-bloc" data-contact="${contact.id}" ${invite.available ? '' : 'disabled'} title="${escapeHtml(invite.reason)}">${invite.founding ? 'Fundar bloco com este aliado' : 'Convidar para o meu bloco'}${invite.available && invite.cost ? ` (${formatMoney(invite.cost)})` : ''}</button>`;
  }
  const blocLine = bloc ? `<small>Membro da coalizão <strong>${escapeHtml(bloc.name)}</strong> (${bloc.members.length} países): atacar este país traz todos os membros para a guerra.</small>` : '';
  if (pact) {
    return `<div class="troop-controls"><small>Pacto de não agressão em vigor: restam ${pact.end - (Number(state.monthCounter) || 0)} mês(es). Declarar guerra a este país é traição (ONU −15).</small>${blocLine}<div class="action-row"><button type="button" class="quiet-action danger-action" data-action="break-pact" data-contact="${contact.id}">Romper pacto</button>${blocActions}</div></div>`;
  }
  const status = getPactStatus(state, contact.id, 1);
  const options = PACT_YEARS.map((years) => `<option value="${years}">${years} ano${years > 1 ? 's' : ''} (${Math.round(getPactChance(state, contact.id, years) * 100)}%)</option>`).join('');
  return `<div class="troop-controls">${blocLine}<div class="action-row">${blocActions}<select data-pact-years="${contact.id}" aria-label="Duração do pacto" ${status.available ? '' : 'disabled'}>${options}</select><button type="button" class="quiet-action" data-action="propose-pact" data-contact="${contact.id}" ${status.available ? '' : 'disabled'} title="${escapeHtml(status.reason)}">Propor pacto de não agressão</button></div>${status.available ? '' : `<small>${escapeHtml(status.reason)}</small>`}${proxyControls}</div>`;
}

function warContractPanel(state) {
  const data = normalizeContracts(state.contracts);
  const nameOf = (id) => state.geopolitics.contacts.find((item) => item.id === id)?.name ?? id;
  const now = Number(state.monthCounter) || 0;
  let body = '';
  const orders = data.proxies.map((item) => `<div class="ledger-row"><span>${escapeHtml(nameOf(item.contractorId))} ataca ${escapeHtml(nameOf(item.targetId))}</span><strong>resultado em ${Math.max(0, item.resolveMonth - now)} mês(es) · pago ${formatMoney(item.cost)}</strong></div>`).join('');
  const proxyStats = (data.proxyWon || data.proxyLost || data.proxyRefused) ? `<div class="ledger-row"><span>Ataques encomendados: vitórias / derrotas / recusas</span><strong>${data.proxyWon} / ${data.proxyLost} / ${data.proxyRefused}</strong></div>` : '';
  if (data.offer) {
    const offer = data.offer;
    const warnings = getContractWarnings(state, offer.targetId).map((text) => `<small class="negative">${escapeHtml(text)}</small>`).join('');
    body += `<div class="congress-card"><strong>${escapeHtml(nameOf(offer.sponsorId))} oferece uma recompensa</strong><p class="notice">Querem que você ataque <strong>${escapeHtml(nameOf(offer.targetId))}</strong>. Recompensa: <strong>${formatMoney(offer.reward)}</strong> e +${SPONSOR_RELATION_BONUS} de relação com ${escapeHtml(nameOf(offer.sponsorId))}. Em troca: a ONU cai ${ONU_PENALTY} pontos e a relação com ${escapeHtml(nameOf(offer.targetId))} vai a −100. Você tem ${PLEDGE_MONTHS} meses depois de aceitar para declarar guerra. Responda em até ${Math.max(0, offer.deadline - now)} mês(es).</p>${warnings}<div class="action-row"><button type="button" class="primary-action" data-action="contract-answer" data-accept="yes">Aceitar contrato</button><button type="button" class="quiet-action" data-action="contract-answer" data-accept="no">Recusar</button></div></div>`;
  }
  if (data.active) {
    body += `<p class="notice"><strong>Contrato em andamento:</strong> declare guerra a ${escapeHtml(nameOf(data.active.targetId))} em até ${Math.max(0, data.active.deadline - now)} mês(es) para receber ${formatMoney(data.active.reward)} de ${escapeHtml(nameOf(data.active.sponsorId))}. Se o prazo passar, a relação com ${escapeHtml(nameOf(data.active.sponsorId))} cai 10.</p>`;
  }
  if (orders) body += `<h3>Ataques encomendados em andamento (${data.proxies.length}/${MAX_PROXY_ORDERS})</h3>${orders}`;
  if (!body) body = '<p class="notice">Sem ofertas agora. Países amigos podem oferecer recompensas para você atacar um rival deles, no máximo uma a cada 8 meses. Você também pode encomendar ataques: abra um país inimigo no mapa e escolha quem ataca por você.</p>';
  const stats = (data.fulfilled || data.failed) ? `<div class="ledger-row"><span>Contratos cumpridos / descumpridos</span><strong>${data.fulfilled} / ${data.failed}</strong></div><div class="ledger-row"><span>Total recebido</span><strong>${formatMoney(data.earned)}</strong></div>` : '';
  return `<section class="panel war-contract-panel"><div class="panel-heading"><div><p class="eyebrow">Mercado de guerra</p><h2>Contratos de guerra</h2></div></div>${body}${stats}${proxyStats}</section>`;
}

function worldOrderPanel(state) {
  const order = normalizeWorldOrder(state.worldOrder);
  const nameOf = (id) => state.geopolitics.contacts.find((item) => item.id === id)?.name ?? id;
  const offer = order.offer ? `<div class="congress-card"><strong>Proposta de pacto: ${escapeHtml(nameOf(order.offer.id))}</strong><p class="notice">Oferece um pacto de não agressão de ${order.offer.years} ano(s). Responda em até ${Math.max(0, order.offer.deadline - (Number(state.monthCounter) || 0))} mês(es).</p><div class="action-row"><button type="button" class="primary-action" data-action="pact-answer" data-accept="yes">Aceitar</button><button type="button" class="quiet-action" data-action="pact-answer" data-accept="no">Recusar</button></div></div>` : '';
  const pacts = listPacts(state);
  const pactRows = pacts.map((item) => {
    const renew = getRenewStatus(state, item.id);
    const years = renew.available ? `<select data-renew-years="${item.id}" aria-label="Duração da renovação">${PACT_YEARS.map((y) => `<option value="${y}">+${y} ano${y > 1 ? 's' : ''}</option>`).join('')}</select><button type="button" class="quiet-action" data-action="renew-pact" data-contact="${item.id}" title="Chance ${Math.round(renew.chance * 100)}%">Renovar (${Math.round(renew.chance * 100)}%)</button>` : '';
    return `<article class="branch-row"><div><strong>${escapeHtml(item.name)}</strong><span>Pacto de ${item.years} ano(s) · restam ${item.monthsLeft} mês(es)${renew.available ? ' · janela de renovação aberta' : ''}</span></div><div class="action-row">${years}<button type="button" class="quiet-action danger-action" data-action="break-pact" data-contact="${item.id}">Romper</button></div></article>`;
  }).join('');
  const tradeBonus = getPactTradeBonus(state);
  const tradeLine = tradeBonus > 0 ? `<div class="ledger-row"><span>Bônus comercial dos pactos cumpridos</span><strong>+${formatMoney(tradeBonus)} por mês</strong></div>` : '';
  const bloc = getPlayerBloc(state);
  const blocCard = bloc
    ? `<h3>Seu bloco</h3><article class="branch-row"><div><strong><i class="legend-swatch legend-swatch--bloc" style="border-color:${coalitionColor(bloc)}"></i> ${escapeHtml(bloc.name)}</strong><span>${bloc.members.length}/${PLAYER_BLOC_MAX_ALLIES} aliados: ${escapeHtml(bloc.members.map((id) => state.geopolitics.contacts.find((item) => item.id === id)?.name ?? id).join(', '))}. Membros resistem à anexação rival e reforçam a defesa dos seus territórios.</span></div><button type="button" class="quiet-action danger-action" data-action="dissolve-bloc">Dissolver</button></article>`
    : '<p class="notice">Você ainda não tem bloco. Abra um aliado no mapa e funde um bloco de defesa coletiva (até 4 aliados).</p>';
  const radar = getRivalTargets(state).map((item) => `<div class="ledger-row"><span>${escapeHtml(item.aggressorName)} está de olho em ${escapeHtml(item.victimName)}</span><strong>${item.covets.length ? item.covets.map((id) => SPECIALTIES[id]?.icon ?? '').join(' ') + ' ' + escapeHtml(item.covets.map((id) => SPECIALTIES[id]?.long ?? id).join(', ')) : 'sem recurso decisivo'}</strong></div>`).join('');
  const annexedCount = Math.max(state.geopolitics.contacts.filter((item) => item.anexado).length, (state.geopolitics.annexedCountryIds ?? []).length);
  const status = isAwake(state)
    ? '<p class="notice"><strong>As potências acordaram.</strong> Outros países anexam vizinhos mais fracos, formam coalizões e cobiçam seus territórios. Pactos protegem; guarnições seguram a base.</p>'
    : `<p class="notice">O mundo observa. Com ${AWAKEN_ANNEXATIONS} países anexados (hoje ${annexedCount}), as potências passam a anexar vizinhos, formar coalizões e atacar seus territórios.</p>`;
  const blocRows = order.coalitions.filter((item) => !item.player).map((item) => `<article class="branch-row"><div><strong><i class="legend-swatch legend-swatch--bloc" style="border-color:${coalitionColor(item)}"></i> ${escapeHtml(item.name)}</strong><span>${item.members.length}/${COALITION_MAX_MEMBERS} · ${escapeHtml(item.members.map(nameOf).join(', '))}</span></div></article>`).join('');
  const annexRows = getAnnexedByRivals(state).map((item) => `<div class="ledger-row"><span>${escapeHtml(item.name)}</span><strong>anexado por ${escapeHtml(nameOf(item.annexedBy))}${(() => { const log = [...order.annexations].reverse().find((entry) => entry.victim === item.id); return log?.covets?.length ? ' · ' + log.covets.map((id) => SPECIALTIES[id]?.icon ?? '').join(' ') : ''; })()}</strong></div>`).join('');
  return `<section class="panel world-order-panel"><div class="panel-heading"><div><p class="eyebrow">Ordem mundial</p><h2>Pactos e coalizões</h2></div><span class="country-code">PACTOS ${pacts.length}/${MAX_ACTIVE_PACTS}</span></div>${offer}${status}${pactRows ? `<h3>Pactos em vigor</h3><div class="branch-list">${pactRows}</div>${tradeLine}` : '<p class="notice">Nenhum pacto em vigor. Abra um país no mapa para propor um pacto de 1 a 4 anos.</p>'}${blocCard}${isAwake(state) && radar ? `<h3>Radar das potências</h3>${radar}` : ''}${blocRows ? `<h3>Coalizões</h3><div class="branch-list">${blocRows}</div>` : ''}${annexRows ? `<h3>Anexados por potências rivais</h3>${annexRows}` : ''}</section>`;
}

function troopControls(state, contact, compact = false) {
  const kind = getDeploymentKind(state, contact);
  if (!kind) return '';
  const deployed = getDeployed(state, contact.id);
  const status = getDeployStatus(state, contact.id);
  const present = deployed.soldiers > 0 || deployed.armor > 0;
  const info = present ? `<small>Tropas suas lá: ${formatNumber.format(deployed.soldiers)} soldados, ${deployed.armor} blindados${kind === 'territory' ? ` · lealdade ${Math.round(getTerritoryLoyalty(state, contact.id))}%` : ''}.</small>` : (kind === 'territory' ? `<small>Território seu · lealdade ${Math.round(getTerritoryLoyalty(state, contact.id))}%. Sem guarnição a lealdade cai e surge guerrilha.</small>` : '');
  const send = `<button type="button" class="quiet-action" data-action="send-troops" data-contact="${contact.id}" ${status.available ? '' : 'disabled'} title="${status.reason}">Enviar tropas</button>`;
  const recall = present ? `<button type="button" class="quiet-action" data-action="recall-troops" data-contact="${contact.id}">Retirar tropas</button>` : '';
  const request = kind === 'ally' ? (() => { const r = getRequestStatus(state, contact.id); return `<button type="button" class="quiet-action" data-action="request-troops" data-contact="${contact.id}" ${r.available ? '' : 'disabled'} title="${r.reason}">Pedir tropas${r.available ? ` (${Math.round(r.chance * 100)}%)` : ''}</button>`; })() : '';
  let base = '';
  let threat = '';
  let releaseHtml = '';
  if (!compact && kind === 'territory' && contact.anexado) {
    const chance = getAttackChance(state, contact.id);
    const defense = getDefenseScore(state, contact.id);
    const isCapital = getCapitalId(state) === contact.id;
    threat = `<small>Risco de ataque: <strong>${describeThreat(chance)}</strong> · força de defesa ${defense.score.toFixed(1)}${isCapital ? ' · sede do governo (defesa +6)' : ''}. Quanto mais tropas na base, mais fácil repelir invasores.</small>`;
    const capitalStatus = getCapitalStatus(state, isCapital ? state.country.id : contact.id);
    const label = isCapital ? 'Devolver a sede para casa' : 'Mudar a sede do governo para cá';
    const target = isCapital ? state.country.id : contact.id;
    base += `<button type="button" class="quiet-action" data-action="move-capital" data-target="${target}" ${capitalStatus.available ? '' : 'disabled'} title="${capitalStatus.reason}">${label}${capitalStatus.cost ? ' ' + formatMoney(capitalStatus.cost) : ''}</button>`;
  }
  if (!compact && kind === 'territory' && contact.anexado) {
    const release = getReleaseStatus(state, contact.id);
    const allies = getDonationTargets(state, contact.id);
    const options = allies.map((item) => `<option value="${item.id}">${escapeHtml(item.name)}</option>`).join('');
    releaseHtml = `<div class="release-controls"><small>Abrir mão do território: virar fantoche (independente, mas seu; a ONU sobe ${PUPPET_ONU_BONUS}) ou doar a um aliado (relação +${DONATION_RELATION_BONUS}, ONU +${DONATION_ONU_BONUS}, militares ficam descontentes). ${release.available ? '' : escapeHtml(release.reason)}</small><div class="action-row"><button type="button" class="quiet-action" data-action="release-puppet" data-contact="${contact.id}" ${release.available ? '' : 'disabled'}>Soltar como fantoche</button><select aria-label="Aliado que receberá o território" ${allies.length && release.available ? '' : 'disabled'}>${options || '<option>Sem aliado disponível</option>'}</select><button type="button" class="quiet-action" data-action="donate-territory" data-contact="${contact.id}" ${allies.length && release.available ? '' : 'disabled'}>Doar ao aliado</button></div></div>`;
  }
  if (!compact && kind === 'territory') {
    const reinforce = getReinforcementStatus(state, contact.id);
    const attackable = present && getBaseForce(state, contact.id).share >= MIN_ATTACK_SHARE;
    const reinforceLabel = reinforce.available ? `Pedir reforços (chegam em ${reinforce.months} mês(es))` : 'Pedir reforços';
    base += `<button type="button" class="quiet-action danger-action" data-action="attack-mode" data-base="${contact.id}" ${attackable ? '' : 'disabled'} title="${attackable ? '' : 'Guarneça a base com mais tropas para atacar a partir dela.'}">Atacar a partir daqui</button><button type="button" class="quiet-action" data-action="request-reinforcements" data-base="${contact.id}" ${reinforce.available ? '' : 'disabled'} title="${reinforce.reason}">${reinforceLabel}</button>`;
  }
  return compact ? `${send}${recall}${request}` : `<div class="troop-controls">${info}${threat}<div class="action-row">${send}${recall}${request}${base}</div>${releaseHtml}</div>`;
}

function attackControls(state, contact, mapUi) {
  const offensive = normalizeOffensives({ offensives: state.offensives, convoys: state.convoys }).offensives[contact.id];
  if (offensive) {
    const base = (state.geopolitics?.contacts ?? []).find((item) => item.id === offensive.baseId);
    return `<div class="troop-controls"><small>Ofensiva em curso a partir de ${escapeHtml(base?.name ?? offensive.baseId)}: ${offensive.rounds} rodada(s), ${offensive.wins} vitória(s), ${offensive.losses} revés(es).</small><div class="action-row"><button type="button" class="quiet-action" data-action="stop-offensive" data-target="${contact.id}">Suspender ofensiva</button></div></div>`;
  }
  const from = mapUi?.attackFrom;
  if (!from || from === contact.id) return '';
  const base = (state.geopolitics?.contacts ?? []).find((item) => item.id === from);
  const status = getAttackStatus(state, from, contact.id);
  if (!status.available) return `<div class="troop-controls"><small>Ataque a partir de ${escapeHtml(base?.name ?? from)}: ${status.reason}</small></div>`;
  return `<div class="troop-controls"><small>Saindo de ${escapeHtml(base?.name ?? from)}: ${status.km.toLocaleString('pt-BR')} km · suprimento ${Math.round(status.supply * 100)}% · poder da força ${status.score.toFixed(1)} contra ${status.enemy.toFixed(0)} · condições ${describeOdds(status.ratio)}. Declara guerra e usa só as tropas da base.</small><div class="action-row"><button type="button" class="quiet-action danger-action" data-action="launch-offensive" data-base="${from}" data-target="${contact.id}">Atacar saindo de ${escapeHtml(base?.name ?? from)}</button></div></div>`;
}

// Embaixador e espionagem no cartao do pais.
function serviceControls(state, contact) {
  if (contact.destruido || contact.anexado || contact.annexed || contact.annexedBy || contact.wasteland) return '';
  const hire = getHireStatus(state, contact.id);
  const embassy = hasEmbassy(state, contact.id)
    ? `<button type="button" class="quiet-action" data-action="embassy-dismiss" data-contact="${contact.id}">Fechar embaixada</button>`
    : `<button type="button" class="quiet-action" data-action="embassy-hire" data-contact="${contact.id}" ${hire.available ? '' : 'disabled'} title="${escapeHtml(hire.reason)}">Nomear embaixador${hire.cost ? ' (' + formatMoney(hire.cost) + ')' : ''}</button>`;
  const install = getInstallStatus(state, contact.id);
  const level = getSpyLevel(state, contact.id);
  const agent = install.level >= 3 && !install.available && install.reason.startsWith('Rede no nível') ? '' : `<button type="button" class="quiet-action" data-action="spy-install" data-contact="${contact.id}" ${install.available ? '' : 'disabled'} title="${escapeHtml(install.reason)}">${level ? 'Aprofundar rede' : 'Instalar agente'}${install.cost ? ' (' + formatMoney(install.cost) + ')' : ''}</button>`;
  const ops = level ? Object.values(OPS).filter((op) => level >= op.level).map((op) => { const st = getOpStatus(state, contact.id, op.id); return `<button type="button" class="quiet-action danger-action" data-action="spy-op" data-contact="${contact.id}" data-op="${op.id}" ${st.available ? '' : 'disabled'} title="${escapeHtml(st.available ? op.text : st.reason)}">${op.label}${st.available ? ` (${Math.round(st.chance * 100)}% · ${formatMoney(st.cost)})` : ''}</button>`; }).join('') : '';
  const intel = getIntel(state, contact.id);
  const intelHtml = intel ? `<small class="intel-lines"><strong>${escapeHtml(intel.name)}:</strong> ${intel.lines.map(escapeHtml).join(' ')}</small>` : '';
  const embassyInfo = listEmbassies(state).find((item) => item.id === contact.id);
  const embassyHtml = embassyInfo ? `<small>Embaixador ${escapeHtml(embassyInfo.trait.label.toLowerCase())}: ${escapeHtml(embassyInfo.trait.text)}</small>` : '';
  return `<div class="troop-controls service-controls">${embassyHtml}${intelHtml}<div class="action-row">${embassy}${agent}${ops}</div></div>`;
}

function serviceAbroadPanel(state) {
  const posts = listEmbassies(state);
  const nets = listNetworks(state);
  const embassyRows = posts.map((item) => `<div class="ledger-row"><span>Embaixada em ${escapeHtml(item.name)}</span><strong>${escapeHtml(item.trait.label)}</strong></div>`).join('');
  const netRows = nets.map((item) => `<div class="ledger-row"><span>Rede em ${escapeHtml(item.name)}</span><strong>${escapeHtml(LEVEL_NAMES[item.level])}</strong></div>`).join('');
  return `<section class="panel service-abroad-panel"><div class="panel-heading"><div><p class="eyebrow">Diplomatas e espiões</p><h2>Serviço exterior</h2></div><span class="country-code">EMBAIXADAS ${posts.length}/${MAX_EMBASSIES}</span></div><p class="notice">Embaixadores sobem a relação todo mês e facilitam pactos; cada um tem um perfil e um salário (${formatMoney(getUpkeep(state))}/mês no total). Agentes revelam dados do país e liberam operações, mas podem ser descobertos. Nomeie embaixadores e instale agentes pelo cartão de cada país no mapa.</p>${embassyRows || '<p class="notice">Nenhuma embaixada.</p>'}${netRows || '<p class="notice">Nenhuma rede de espionagem.</p>'}</section>`;
}

function mapCountryCard(contact, tariff = false, state = null, mapUi = {}, atomic = false) {
  const status = tariff ? 'tariff' : (atomic && !contact.atWar ? 'atomic' : mapStatus(contact));
  const label = { atomic: 'Programa nuclear em curso', tariff: 'Impôs tarifas a você', war: 'Em guerra', allies: 'Aliado', trade: 'Acordo comercial', hostile: 'Hostil', annexed: 'Território seu (anexado)', rival: `Anexado por ${state?.geopolitics?.contacts?.find((item) => item.id === contact.annexedBy)?.name ?? 'outra potência'}`, neutral: 'Sem tratado' }[status];
  const blocked = contact.anexado || contact.annexed || Boolean(contact.annexedBy);
  const competitiveOwner = state?.missionMode?.active ? getCountryOwner(state, contact.id) : null;
  const competitiveStatus = state?.missionMode?.active ? canAttackTerritory(state, contact.id) : null;
  const competitiveAction = state?.missionMode?.active
    ? `<div class="competitive-country-controls"><small>Controlado por ${escapeHtml(getCompetitivePlayer(state.missionMode, competitiveOwner)?.name ?? 'ninguém')}.</small><button type="button" class="quiet-action danger-action" data-action="competitive-attack" data-contact="${contact.id}" ${competitiveStatus?.ok ? '' : `disabled title="${escapeHtml(competitiveStatus?.reason ?? '')}"`}>[ ATACAR TERRITÓRIO ]</button></div>`
    : '';
  const regularActions = state?.missionMode?.active ? '' : `<div class="action-row"><button type="button" class="quiet-action" data-action="treaty" data-contact="${contact.id}" ${blocked || contact.tradeTreaty || contact.atWar || contact.relation <= 20 ? 'disabled' : ''}>Comércio</button><button type="button" class="quiet-action" data-action="alliance" data-contact="${contact.id}" ${blocked || contact.alliance || contact.atWar || !contact.tradeTreaty || contact.relation <= 45 ? 'disabled' : ''}>Aliança</button><button type="button" class="quiet-action" data-action="sabotage" data-contact="${contact.id}" ${blocked || contact.atWar ? 'disabled' : ''}>Sabotar</button><button type="button" class="quiet-action danger-action" data-action="war" data-contact="${contact.id}" ${blocked || contact.atWar ? 'disabled' : ''}>Guerra</button></div>`;
  const auxiliaryActions = state?.missionMode?.active ? '' : `${state ? worldOrderControls(state, contact) : ''}${state ? troopControls(state, contact) : ''}${state ? attackControls(state, contact, mapUi) : ''}${state ? serviceControls(state, contact) : ''}`;
  return `<article class="map-country-card"><div><strong>${escapeHtml(contact.name)} ${nuclearBadge(contact)}</strong><span>${label} · relação ${formatRelation(contact.relation)} · poder ${Number(contact.militaryPower || 0).toFixed(0)} · PIB ${formatMoney(contact.pib_base || 0)}</span></div>${specialtyLine(state, contact)}${competitiveAction}${regularActions}${auxiliaryActions}</article>`;
}

function diplomacyAdvanceBar(state, place) {
  if (state.is_wasteland) return '';
  const blocked = state.geopolitics.peaceTreaty?.status === 'pending' || Boolean(state.pendingEvent) || Boolean(state.pendingUnVote) || Boolean(state.pendingGlobalBid) || Boolean(state.pendingFinalDilemma) || Boolean(state.pendingInterrogation) || Boolean(state.pendingStory) || Boolean(state.pendingBriefing) || Boolean(state.pendingAllianceInvocation) || Boolean(state.pendingHostileAlert) || Boolean(state.missionMode?.active);
  return `<div class="diplomacy-advance diplomacy-advance--${place}"><button type="button" class="primary-action" data-action="advance" ${blocked ? 'disabled' : ''}>Avançar mês <span aria-hidden="true">→</span></button></div>`;
}

export function diplomacyView(state, searchQuery = '', mapUi = {}) {
  return `${diplomacyAdvanceBar(state, 'top')}${diplomacyViewCore(state, searchQuery, mapUi)}${diplomacyAdvanceBar(state, 'bottom')}`;
}

function diplomacyViewCore(state, searchQuery = '', mapUi = {}) {
  if (state.is_wasteland) {
    return `<section class="panel wasteland-diplomacy"><div class="panel-heading"><div><p class="eyebrow">Superficie devastada</p><h2>Facções do Ermo</h2></div><span class="country-code">SUCATA ${formatNumber.format(state.scrap ?? 0)}</span></div><p class="notice">A diplomacia antiga morreu. Envie batedores, negocie com os sobreviventes e defenda o Vault.</p><div class="diplomacy-list">${(state.geopolitics.contacts ?? []).map((contact) => `<article class="bloc-row"><div><strong>${escapeHtml(contact.name)}</strong><span>Relação ${formatRelation(contact.relation)} | Poder ${Number(contact.militaryPower).toFixed(0)}</span></div><button type="button" class="quiet-action" data-action="wasteland-scout" data-contact="${contact.id}" ${state.scrap >= 25 ? '' : 'disabled'}>[ ENVIAR BATEDORES ]</button></article>`).join('')}</div></section>`;
  }
  const treaty = state.geopolitics.peaceTreaty;
  const target = treaty && state.geopolitics.contacts.find((contact) => contact.id === treaty.targetId);
  const contacts = (state.world ?? state.geopolitics.contacts)
    .filter((contact) => !contact.destruido && contact.id !== state.country.id);
  const league = state.geopolitics.league;
  const union = state.regime.type === 'communist_dictatorship';
  const unlockedTechs = new Set(state.unlocked_techs ?? []);
  const cyberReady = unlockedTechs.has('cyber');
  const bioReady = unlockedTechs.has('bio');
  const nuclearReady = unlockedTechs.has('nuke') && canAutorizarAniquilacaoNuclear(state);
  const peacePanel = `${target ? '<p class="notice">Um tratado de paz aguarda decisão no painel bloqueante.</p>' : ''}<p class="notice">Operação: Infiltrar Sósia do Líder em regimes não democráticos.</p>`;
  const leaguePanel = league ? `<div class="ledger-row"><span>${league.name}</span><strong>${league.memberIds.length} membros</strong></div>` : `<button type="button" class="quiet-action" data-action="league-create">Criar Nova Liga Global</button>`;
  return `${identityPanel(state, mapUi.identityCollapsed === true)}${strategicPanel(state, mapUi.strategicCollapsed === true, mapUi.resource ?? null)}${nuclearRacePanel(state)}${tradeWarPanel(state)}${diplomacyLifePanel(state)}${worldOrderPanel(state)}${warContractPanel(state)}${serviceAbroadPanel(state)}${worldNewsPanel(state)}<section class="panel"><div class="panel-heading"><div><p class="eyebrow">Diplomacia</p><h2>Relações Internacionais</h2></div><span class="country-code">ONU ${state.geopolitics.onuScore}/100</span></div>${peacePanel}${leaguePanel}${diplomacyMap(state, mapUi)}<label class="diplomacy-search"><span>Buscar país</span><input type="search" data-action="diplomacy-search" value="${escapeHtml(searchQuery)}" placeholder="Ex.: Argentina" autocomplete="off"></label><div class="diplomacy-list" aria-label="Lista de países diplomáticos">${contacts.map((contact) => `<article class="bloc-row ${contact.wasteland ? 'wasteland-contact' : ''}" data-diplomacy-row data-country-name="${escapeHtml(contact.name)}"><div><strong>${contact.name} ${nuclearBadge(contact)}</strong><small class="specialty-badges">${specialtyBadges(contact.id)}</small><span class="contact-stats">${contact.wasteland ? 'ZONA DE ANIQUILAÇÃO NUCLEAR' : `Relação ${formatRelation(contact.relation)} | Poder ${Number(contact.militaryPower).toFixed(0)} | Defesa digital ${Number(contact.cyber_defense).toFixed(0)} | ${contact.trait}${contact.puppet ? ' | Fantoche' : ''}`}</span></div><div class="action-row"><button type="button" class="quiet-action" data-action="treaty" data-contact="${contact.id}" ${contact.wasteland || contact.tradeTreaty || contact.atWar || contact.relation <= 30 ? 'disabled' : ''}>Propor Acordo Comercial</button><button type="button" class="quiet-action" data-action="resource-import" data-contact="${contact.id}" data-resource="steel" data-amount="500" ${contact.wasteland || contact.atWar || contact.relation <= 20 ? 'disabled' : ''}>Importar aço</button><button type="button" class="quiet-action" data-action="alliance" data-contact="${contact.id}" ${contact.wasteland || contact.alliance || contact.atWar || contact.relation < 50 ? 'disabled' : ''}>Propor Aliança</button>${contact.alliance ? troopControls(state, contact, true) : ''}${cyberReady ? `<button type="button" class="quiet-action danger-action" data-action="cyber-attack" data-contact="${contact.id}" ${contact.wasteland || (Number(contact.cyber_paralyzed_until) || 0) > (Number(state.monthCounter) || 0) ? 'disabled' : ''}>Lançar Ciberataque</button>` : ''}${bioReady ? `<button type="button" class="quiet-action danger-action" data-action="synthetic-virus" data-contact="${contact.id}" ${contact.wasteland || contact.bio_infected ? 'disabled' : ''}>Lançar Vírus Sintético</button>` : ''}<button type="button" class="quiet-action danger-action" data-action="false-flag" data-contact="${contact.id}" ${contact.wasteland || contact.atWar || contact.anexado ? 'disabled' : ''}>Orquestrar Falsa Bandeira</button><button type="button" class="quiet-action danger-action" data-action="insult" data-contact="${contact.id}" ${contact.wasteland || contact.atWar || contact.anexado ? 'disabled' : ''}>[ INSULTAR LÍDER ESTRANGEIRO ]</button>${union ? `<button type="button" class="quiet-action" data-action="union-absorb" data-contact="${contact.id}" ${contact.wasteland || contact.relation > 80 || contact.puppet ? '' : 'disabled'}>Absorver pela União</button>` : ''}<button type="button" class="quiet-action danger-action" data-action="fund-rebels" data-contact="${contact.id}" ${contact.wasteland ? 'disabled' : ''}>Financiar Rebeldes</button>${nuclearReady && contact.atWar && !contact.wasteland ? `<button type="button" class="quiet-action nuclear-action" data-action="nuclear-codes" data-contact="${contact.id}">CÓDIGOS NUCLEARES</button>` : ''}<button type="button" class="quiet-action danger-action" data-action="war" data-contact="${contact.id}" ${contact.wasteland || contact.atWar ? 'disabled' : ''}>${contact.atWar ? 'Em guerra' : 'Guerra'}</button></div></article>`).join('')}<p class="notice" data-diplomacy-empty hidden>Nenhum país corresponde à busca.</p></div></section>`;
}

export function filterDiplomacyRows(root, query = '') {
  if (!root?.querySelectorAll) return 0;
  const normalized = query.trim().toLocaleLowerCase('pt-BR');
  const rows = [...root.querySelectorAll('[data-diplomacy-row]')];
  let visible = 0;
  rows.forEach((row) => {
    const name = (row.dataset.countryName ?? '').toLocaleLowerCase('pt-BR');
    const matches = !normalized || name.includes(normalized);
    row.hidden = !matches;
    row.style.display = matches ? '' : 'none';
    if (matches) visible += 1;
  });
  const empty = root.querySelector('[data-diplomacy-empty]');
  if (empty) {
    empty.hidden = visible > 0;
    empty.style.display = visible > 0 ? 'none' : '';
  }
  return visible;
}

export function renderAllianceInvocation(state) {
  const pending = state.pendingAllianceInvocation;
  if (!pending) return '';
  return `<section class="alliance-invocation" role="dialog" aria-modal="true" aria-labelledby="alliance-invocation-title"><p class="eyebrow">/// INVOCAÇÃO DA ALIANÇA ///</p><h2 id="alliance-invocation-title">Artigo 5 acionado</h2><pre>&gt; O NOSSO ALIADO ${escapeHtml(pending.allyName)} FOI ATACADO POR ${escapeHtml(pending.attackerName)}.\n&gt; A ALIANÇA EXIGE DEFESA.</pre><div class="modal-actions"><button type="button" class="primary-action" data-action="article5" data-decision="send-troops">[ ENVIAR TROPAS E CAIXA (+100 RELAÇÃO) ]</button><button type="button" class="quiet-action danger-action" data-action="article5" data-decision="verbal-condemnation">[ CONDENAÇÃO VERBAL APENAS ]</button><button type="button" class="quiet-action" data-action="article5" data-decision="fulfill-duty">[ CUMPRIR DEVER ]</button></div></section>`;
}

export function renderHostileAlert(state) {
  const alert = state.pendingHostileAlert;
  if (!alert) return '';
  const nuclear = alert.type === 'nuclear';
  const message = nuclear
    ? `&gt; A DOUTRINA DE DESTRUIÇÃO FOI ATIVADA.\n&gt; ORIGEM: ${escapeHtml(alert.targetName)}. O VAULT SERÁ TESTADO.`
    : `&gt; O PAÍS ${escapeHtml(alert.targetName)} NÃO TOLEROU O INSULTO E DECLAROU GUERRA CONTRA NÓS!\n&gt; O GABINETE DEVE RESPONDER.`;
  return `<section class="hostile-alert ${nuclear ? 'hostile-alert--nuclear' : ''}" role="alertdialog" aria-modal="true" aria-labelledby="hostile-alert-title"><p class="eyebrow">/// ALERTA DE INTELIGÊNCIA ///</p><h2 id="hostile-alert-title">${nuclear ? 'ATAQUE NUCLEAR DETECTADO' : 'DECLARAÇÃO DE GUERRA DETECTADA'}</h2><pre>${message}</pre><button type="button" class="quiet-action danger-action" data-action="dismiss-hostile-alert">[ RECONHECER ALERTA ]</button></section>`;
}

export function projectsView(state) {
  if (state.is_wasteland) {
    const buildings = state.wastelandBuildings ?? {};
    return `<section class="panel projects-panel wasteland-projects"><div class="panel-heading"><div><p class="eyebrow">Ano Zero Pos-Bomba</p><h2>Economia de Sucata</h2></div><span class="country-code">SUCATA ${formatNumber.format(state.scrap ?? 0)}</span></div><p class="notice">A superficie morreu. O Vault agora mede o tempo em filtros, geradores e invasões.</p><div class="internal-metrics"><span>POPULACAO ${formatNumber.format(state.country.populacao_base)}</span><span>PURIFICADORES ${buildings.waterPurifiers ?? 0}</span><span>GERADORES ${buildings.geothermalGenerators ?? 0}</span></div><article class="project-row"><div><strong>Purificador de Agua</strong><span>Custo: 50 sucatas | Mantem o Vault vivo.</span></div><button type="button" class="primary-action" data-action="wasteland-project" data-project="water-purifier" ${state.scrap >= 50 ? '' : 'disabled'}>[ CONSTRUIR ]</button></article><article class="project-row"><div><strong>Gerador Geotérmico</strong><span>Custo: 100 sucatas | Alimenta as portas de metal.</span></div><button type="button" class="primary-action" data-action="wasteland-project" data-project="geothermal-generator" ${state.scrap >= 100 ? '' : 'disabled'}>[ CONSTRUIR ]</button></article></section>`;
  }
  const automated = Boolean(state.country.industry_automated);
  const canAutomate = state.economy.cash >= 200_000_000_000 && state.technology.points >= 250;
  const deadHand = state.megaprojects?.deadHand;
  const deadHandUnlocked = state.unlocked_techs?.includes('dead_hand');
  const deadHandReady = deadHandUnlocked && state.economy.cash >= 1_000_000_000_000 && state.technology.points >= 1_000 && state.country.uranium >= 250;
  const deadHandLabel = state.dead_hand_active ? 'Rede ativa: retaliação automática armada.' : deadHand?.remainingMonths > 0 ? `Construção em curso: ${deadHand.remainingMonths} meses.` : 'Custo: R$ 1 tri, 1.000 PP e 250 uranio. Prazo: 12 meses.';
  const deadHandProject = deadHandUnlocked ? `<article class="project-row ${state.dead_hand_active ? 'completed' : ''}"><div><strong>Construir Rede Mão Morta (IA)</strong><span>${deadHandLabel}</span></div><button type="button" class="quiet-action danger-action" data-action="dead-hand-project" ${state.dead_hand_active || deadHand?.remainingMonths > 0 || !deadHandReady ? 'disabled' : ''}>${state.dead_hand_active ? 'Rede ativa' : deadHand?.remainingMonths > 0 ? 'Em construção' : 'Iniciar Rede'}</button></article>` : '';
  const vaultReady = state.economy.cash >= 500_000_000_000 && state.country.steel >= 50_000;
  const vaultProject = `<article class="project-row ${state.vault_built ? 'completed' : ''}"><div><strong>MEGA-VAULT DE CONTENCAO</strong><span>${state.vault_built ? 'Bunker operacional: a civilização ainda pode sobreviver.' : 'Custo: R$ 500 bi e 50.000 aço. Protege contra o colapso nuclear global.'}</span></div><button type="button" class="${state.vault_built ? 'quiet-action' : 'danger-action'}" data-action="mega-vault" ${state.vault_built || !vaultReady ? 'disabled' : ''}>${state.vault_built ? 'Vault operacional' : '[ CONSTRUIR VAULT ]'}</button></article>`;
  const internalMaintenance = calculateInternalMaintenance(state);
  const internalProjects = INTERNAL_PROJECTS.map((project) => {
    const count = Number(state[project.target]?.[project.field]) || 0;
    const affordable = state.economy.cash >= project.cost;
    return `<article class="project-row"><div><strong>${project.title}</strong><span>${project.description} | Custo: ${formatMoney(project.cost)} | Construidos: ${count}</span></div><button type="button" class="${affordable ? 'primary-action' : 'quiet-action'}" data-action="internal-project" data-project="${project.id}" ${affordable ? '' : 'disabled'}>${affordable ? '[ CONSTRUIR ]' : '[ CAIXA INSUFICIENTE ]'}</button></article>`;
  }).join('');
  const infrastructure = state.infrastructure ?? {};
  const health = state.health ?? {};
  const industry = state.industry ?? {};
  return `<section class="panel projects-panel"><div class="panel-heading"><div><p class="eyebrow">Capacidade nacional</p><h2>Projetos Internos</h2></div><span class="country-code">ACO ${formatNumber.format(state.country.steel)}</span></div><div class="internal-metrics"><span>AMBIENTE ${Number(state.environment_health ?? 100).toFixed(0)}%</span><span>MANUTENCAO ${formatMoney(internalMaintenance)}/mês</span><span>ESTRADAS ${infrastructure.roads ?? 0} | FERROVIAS ${infrastructure.railways ?? 0} | AEROPORTOS ${infrastructure.airports ?? 0}</span><span>HOSPITAIS ${health.hospitals ?? 0} | CLINICAS ${health.clinics ?? 0}</span><span>FABRICAS ${industry.factories ?? 0} | USINAS ${industry.power_plants ?? 0}</span></div>${internalProjects}<article class="project-row ${automated ? 'completed' : ''}"><div><strong>Automatizar Parque Industrial</strong><span>${automated ? 'Indústria 4.0 ativa: +3.000 aço por mês e pressão constante sobre trabalhadores.' : 'Custo: R$ 200 bi e 250 PP. Triplica a produção mensal de aço.'}</span></div><button type="button" class="${automated ? 'quiet-action' : 'primary-action'}" data-action="automate-industry" ${automated || !canAutomate ? 'disabled' : ''}>${automated ? 'Automatizado' : 'Automatizar'}</button></article>${vaultProject}${deadHandProject}</section>`;
}

export function bunkerView(state) {
  if (state.president_selection_pending) {
    return `<section class="president-selection-screen"><p class="eyebrow">/// PREPARAÇÃO DO VAULT ///</p><h2>Seleção de Presidente</h2><p>Escolha uma profissão e os seus sprites originais para assumir o comando.</p><canvas id="presidentSelectCanvas" class="president-select-canvas" width="960" height="600" tabindex="0" aria-label="Seleção de Presidente: escolha Operário, Comandante, Doutor ou Sobrevivente."></canvas><div class="president-choice-buttons">${PRESIDENT_CLASSES.map((profile) => `<button type="button" class="president-choice" data-action="select-president" data-class="${profile.id}"><strong>${escapeHtml(profile.leader)} · ${escapeHtml(profile.name)}</strong><em class="president-bio">${escapeHtml(profile.bio)} “${escapeHtml(profile.quote)}”</em><span><b>Bônus:</b> ${escapeHtml(profile.buff)} <b>Penalidade:</b> ${escapeHtml(profile.flaw)}</span></button>`).join('')}</div></section>`;
  }
  const grid = state.shelter_grid ?? INITIAL_SHELTER_GRID;
  const modules = Object.entries(SHELTER_TYPES).filter(([id]) => id !== 'vault');
  const buildCostMultiplier = getPresidentClassModifiers(state.presidentClass).buildCostMultiplier;
  const rooms = grid.flat().filter(Boolean);
  const turnBlocked = state.pendingExpeditionReports?.some((report) => !report.success) || state.pendingBunkerEvent || state.pendingLoot || state.layd_escape;
  const lootNotice = state.pendingLoot
    ? state.lootbox_opened
      ? `<span class="lootbox-progress" role="status">COFRE DO ERMO · ${Math.min(3, Number(state.lootbox_click_count) || 0)}/3</span>`
      : '<button type="button" class="loot-alert" data-action="open-expedition-lootbox">[!] NOVA CARGA DETETADA NO PORTÃO [!]</button>'
    : '';
  return `<section class="bunker-chamber">
    <div class="bunker-header"><div><p class="eyebrow">/// CORTE TRANSVERSAL / SETOR VAULT ///</p><h2>Colónia Subterrânea</h2><p class="vault-clock" data-vault-clock>DIA ${getVaultDay(state)} · MÊS ${(Number(state.wasteland_turn) || 0) + 1}${(Number(state.wasteland_turn) || 0) + 1 <= DOOR_OPENS_AT_MONTH ? ` DE ${DOOR_OPENS_AT_MONTH}` : ''}${isDoorOpen(state) ? ' · 🚪 PORTA PRONTA' : describeLevelGate(state) ? ` · PORTA: NV ${describeLevelGate(state).required}` : ''}<span class="vault-clock-bar" aria-hidden="true"><span style="width:${Math.round(getVaultDayOfMonth(state) / DAYS_PER_MONTH * 100)}%"></span></span></p>${state.layd_escape ? `<p class="layd-escape-banner" role="alert">🚨 A FUGA · ${escapeHtml(ESCAPE_STAGES[state.layd_escape.stage].objective)}</p>` : ''}</div><div class="bunker-header-actions">${lootNotice}<button type="button" class="primary-action" data-action="advance" ${turnBlocked ? 'disabled' : ''}>[ AVANÇAR 1 DIA ]</button><button type="button" class="quiet-action" data-action="advance-days" data-days="3" ${turnBlocked ? 'disabled' : ''}>[ AVANÇAR 3 DIAS ]</button>${isDoorOpen(state) && !state.ending ? '<button type="button" class="primary-action door-ready-button" data-action="open-door">[ 🚪 PORTA DO VAULT ]</button>' : ''}<button type="button" class="quiet-action bunker-build-toggle" data-action="shelter-build-mode" aria-pressed="false">[ EXPANDIR VAULT ]</button><button type="button" class="quiet-action" data-action="open-encyclopedia">[ 📖 ENCICLOPÉDIA ]</button>${hasLayd(state) ? `<button type="button" class="quiet-action layd-button ${state.companion.sick ? 'is-sick' : ''}" data-action="open-layd">[ 🐕 LAYD${state.companion.sick ? ' · DOENTE' : ''} ]</button>` : ''}</div></div>
    <div class="bunker-hud"><span>SUCATA ${formatNumber.format(state.scrap ?? 0)} / ${formatNumber.format(getRoomStorageCapacity(grid, 'scrap'))}</span><span class="oil-resource">🛢 PETRÓLEO ${formatNumber.format(state.oil ?? 0)}</span><span>🪖 SOLDADOS ${formatNumber.format(getArmySoldiers(state))}</span><span>🛡 DEFESA ${formatNumber.format(getFortStatus(state.surface_fort)?.defense ?? 0)}</span><span>CIÊNCIA ${formatNumber.format(state.science ?? 0)} / ${formatNumber.format(getRoomStorageCapacity(grid, 'science'))}</span><span>COMIDA ${formatNumber.format(state.shelter_supplies?.food ?? 0)} / ${formatNumber.format(getRoomStorageCapacity(grid, 'food'))}</span><span>ENERGIA ${formatNumber.format(state.shelter_supplies?.energy ?? 0)} / ${formatNumber.format(getRoomStorageCapacity(grid, 'energy'))}</span><span class="oxygen-resource ${state.oxygen_deprived ? 'oxygen-deprived' : ''}" aria-label="Oxigênio ${formatNumber.format(state.shelter_supplies?.oxygen ?? 0)} de ${formatNumber.format(getRoomStorageCapacity(grid, 'oxygen'))}${state.oxygen_deprived ? ', produção insuficiente' : ''}">💨 O₂ ${formatNumber.format(state.shelter_supplies?.oxygen ?? 0)} / ${formatNumber.format(getRoomStorageCapacity(grid, 'oxygen'))}${state.oxygen_deprived ? ' · ALERTA' : ''}</span><span>SALAS ${rooms.length}</span><span>CAPACIDADE ${formatNumber.format(calculateShelterCapacity(grid))}</span><span>ARMAS ${formatNumber.format(state.shelter_supplies?.weapons ?? 0)} / ${formatNumber.format(getRoomStorageCapacity(grid, 'weapons'))}</span><span>GUARDAS ${formatNumber.format(state.shelter_guards ?? 0)}</span><span>CURATIVOS ${formatNumber.format(state.shelter_supplies?.medkits ?? 0)} / ${formatNumber.format(getRoomStorageCapacity(grid, 'medkits'))}</span><span>RADIAÇÃO ${formatNumber.format(state.shelter_radiation ?? 0)}%</span></div>
    <div class="bunker-build-controls" hidden aria-label="Módulos de construção">${modules.map(([id, module]) => { const cost = getShelterBuildCost(id, 0, state.presidentClass); return `<button type="button" class="bunker-module-button" data-action="shelter-module" data-module="${id}" aria-pressed="${id === 'dormitory'}" ${state.scrap < cost ? 'disabled' : ''}>${module.name}<small>${formatNumber.format(cost)} sucatas${ROOM_ENERGY_DRAW[id] ? ` · ⚡${ROOM_ENERGY_DRAW[id]}/mês` : id === 'generator' ? ' · PRODUZ ENERGIA' : ''}${buildCostMultiplier < 1 ? ' · DESCONTO DO OPERÁRIO' : ''}</small></button>`; }).join('')}<div class="bunker-slot-controls"><label for="shelter-build-slot">Setor livre</label><select id="shelter-build-slot" class="bunker-build-slot"></select><button type="button" class="primary-action" data-action="shelter-place">[ CONSTRUIR ]</button></div></div>
    <div class="bunker-stage"><canvas id="shelterCanvas" class="bunker-canvas" width="960" height="600" tabindex="0" aria-label="Bunker lateral. A e D movem o Presidente, W e S operam o elevador, E interage. Na construção, clique num setor livre."></canvas>${bunkerEnvironmentHudView(state.environment, state.isNight, state.inhabitants, state.shelter_guards, state.presidentClass, state.weather)}${missionObjectiveView(state)}<div class="bunker-tooltip" data-bunker-tooltip role="status" hidden></div>${renderDialogueView(null)}</div>
     <div class="bunker-foot"><div><p class="bunker-status" data-shelter-status role="status">PRESIDENTE EM PATRULHA · ${escapeHtml(getPlayerDisplayName(state).toUpperCase())}</p><p class="bunker-notice ${/SINAL DO EXPLORADOR|ALERTA CRÍTICO|ASFIXIA|oxigênio insuficiente/i.test(state.notice ?? '') ? 'danger' : ''}" role="status">${escapeHtml(state.notice ?? '')}</p></div><div class="shelter-room-controls"><label for="shelter-room-select">Setor</label><select id="shelter-room-select" class="bunker-build-slot">${rooms.map((room) => `<option value="${room.floor}:${room.column}">${SHELTER_TYPES[room.type].name} · A${room.floor + 1} S${room.column}</option>`).join('')}</select><button type="button" class="quiet-action" data-action="shelter-open-room">[ GERIR SALA ]</button></div></div>
  </section>`;
}

function formatEnvironmentClock(milliseconds) {
  const totalSeconds = Math.max(0, Math.ceil(milliseconds / 1_000));
  return `${String(Math.floor(totalSeconds / 60)).padStart(2, '0')}:${String(totalSeconds % 60).padStart(2, '0')}`;
}

export function missionObjectiveView(state) {
  const mission = state.pendingBunkerEvent;
  if (!isMissionPending(mission)) return '';
  const event = getWastelandEvent(mission.id);
  const room = state.shelter_grid?.[mission.floor]?.[mission.column];
  const place = `${room ? SHELTER_TYPES[room.type]?.name ?? 'Sala' : 'Sala'} · ANDAR ${mission.floor + 1}, SETOR ${mission.column}`;
  return `<aside class="mission-objective" data-mission-objective role="status"><span class="mission-objective-icon" aria-hidden="true">!</span><div><strong>MISSÃO: ${escapeHtml(event?.title ?? 'Problema no Vault')}</strong><span>${escapeHtml(place)} · VÁ ATÉ LÁ E APERTE [E]</span><small>RECOMPENSA: +${getMissionReward(mission)} SUCATAS</small></div></aside>`;
}

export function bunkerEnvironmentHudView(environment = {}, isNight = environment?.isNight === true, inhabitants = [], shelterGuards = 0, presidentClass = null, weatherState = null) {
  const cycle = advanceEnvironmentCycle({ ...environment, isNight }, 0);
  const phaseName = cycle.isNight ? 'NOITE' : 'DIA';
  const phaseElapsed = cycle.isNight ? cycle.elapsedMs - 300_000 : cycle.elapsedMs;
  const remaining = 300_000 - phaseElapsed;
  const progressPercent = Math.max(0, Math.min(100, cycle.progress * 100));
  const security = calculateSuppression({ inhabitants, shelter_guards: shelterGuards, presidentClass });
  const weather = getWeather(weatherState);
  const weatherBadge = weather.id === 'clear' ? ''
    : `<span class="environment-weather" data-weather="${weather.id}" aria-label="Clima: ${weather.label.toLowerCase()}">${weather.icon} ${weather.label}</span>`;
  return `<aside class="bunker-environment-hud ${cycle.isNight ? 'is-night' : 'is-day'}" data-environment-hud role="status" aria-label="Ciclo ${phaseName.toLowerCase()} e segurança do bunker"><span class="environment-phase-icon" aria-hidden="true">${cycle.isNight ? '☾' : '☼'}</span><span class="environment-phase-label">${phaseName}</span><span class="environment-phase-clock">${formatEnvironmentClock(remaining)}</span><span class="environment-progress" role="meter" aria-label="Progresso do turno ${phaseName.toLowerCase()}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${progressPercent.toFixed(0)}"><span style="width:${progressPercent.toFixed(2)}%"></span></span>${weatherBadge}<span class="environment-security" aria-label="Segurança ${security.percent} por cento, ${security.totalSoldiers} soldados">🛡 SEGURANÇA ${security.percent}% · ${security.totalSoldiers} SOLDADOS</span></aside>`;
}

export function renderRoomManagement(state, room) {
  if (!room || !SHELTER_TYPES[room.type]) return '';
  const profile = getRoomEconomyProfile(state, room);
  const productionText = profile.production
    ? `${formatNumber.format(profile.production.amount)} ${profile.production.label}/mês`
    : 'Sem produção mensal direta';
  const nextText = profile.nextLevel?.production
    ? `Nível ${profile.nextLevel.level}: ${formatNumber.format(profile.nextLevel.production.amount)} ${profile.nextLevel.production.label}/mês`
    : 'Nível máximo atingido';
  const costs = getRoomUpgradeCosts(room, state.presidentClass);
  const scrapAvailable = Number(state.scrap) || 0;
  const scienceAvailable = Number(state.science) || 0;
  const oxygenDetails = `<div><dt>Dreno de oxigênio desta sala</dt><dd>${formatNumber.format(profile.oxygen.roomDrain)} O₂/mês · profundidade ${room.floor + 1}</dd></div>${profile.oxygen.energyMaintenance ? `<div><dt>Manutenção do suporte</dt><dd>${formatNumber.format(profile.oxygen.energyMaintenance)} energia/mês</dd></div>` : ''}`;
  const upgradeControl = costs === null
    ? ['vault', 'elevator', 'presidential_suite'].includes(room.type)
      ? ''
      : '<button type="button" class="primary-action" disabled>[ NÍVEL MÁXIMO ATINGIDO ]</button>'
    : `<div class="upgrade-costs"><span class="resource-cost ${scrapAvailable >= costs.scrap ? 'resource-cost--enough' : 'resource-cost--short'}">SUCATA: ${formatNumber.format(costs.scrap)} (SALDO ${formatNumber.format(scrapAvailable)})</span><span class="resource-cost ${scienceAvailable >= costs.science ? 'resource-cost--enough' : 'resource-cost--short'}">CIÊNCIA: ${formatNumber.format(costs.science)} (SALDO ${formatNumber.format(scienceAvailable)})</span></div><button type="button" class="primary-action" data-action="upgrade-shelter-room" data-floor="${room.floor}" data-column="${room.column}" ${scrapAvailable < costs.scrap || scienceAvailable < costs.science ? 'disabled' : ''}>[ MELHORAR SALA ]</button>`;
  return `<h2 id="bunker-room-title">${SHELTER_TYPES[room.type].name} (NÍVEL ${profile.level})</h2>
    <dl class="room-economy-stats"><div><dt>Produção atual</dt><dd>${productionText}</dd></div><div><dt>Trabalhadores ativos</dt><dd>${profile.workers.active} / ${profile.workers.assigned}</dd></div><div><dt>Consumo populacional do Vault</dt><dd>${formatNumber.format(profile.consumption.food)} comida + ${formatNumber.format(profile.consumption.energy)} energia/mês</dd></div>${oxygenDetails}<div><dt>Projeção de melhoria</dt><dd>${nextText}</dd></div><div><dt>Sucata disponível</dt><dd>${formatNumber.format(scrapAvailable)}</dd></div><div><dt>Ciência disponível</dt><dd>${formatNumber.format(scienceAvailable)}</dd></div></dl>${upgradeControl}`;
}

function formatTrialClock(milliseconds) {
  const seconds = Math.max(0, Math.ceil(milliseconds / 1_000));
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;
}

function wardrobeCard(state, skin, { discovered, entitled, trial, now }) {
  const unlocked = new Set(state.unlockedSkins ?? ['default']);
  const owned = unlocked.has(skin.id) || (skin.premium && entitled.includes(skin.id));
  const equipped = state.equippedSkin === skin.id;
  const trying = trial?.skinId === skin.id;
  const rarity = SKIN_RARITIES[skin.rarity] ?? SKIN_RARITIES.common;
  const requirementMet = isSkinRequirementMet(skin, discovered);
  const requirement = ENCYCLOPEDIA_ENTRIES.find((item) => item.id === skin.requires);
  const exclusive = skin.exclusiveClass ? PRESIDENT_CLASSES.find((profile) => profile.id === skin.exclusiveClass) : null;
  const badges = [`<span class="wardrobe-rarity">${rarity.label}</span>`,
    ...(exclusive ? [`<span class="wardrobe-badge wardrobe-badge--exclusive">EXCLUSIVA · ${escapeHtml(exclusive.name.toUpperCase())}</span>`] : []),
    ...(skin.premium ? ['<span class="wardrobe-badge wardrobe-badge--premium">★ PREMIUM</span>'] : []),
    ...(skin.levelReward ? [`<span class="wardrobe-badge wardrobe-badge--trail">★ TRILHA · NV ${skin.levelReward}</span>`] : [])].join('');
  const lock = !owned && requirement
    ? `<p class="wardrobe-lock${requirementMet ? ' is-met' : ''}">${requirementMet ? '✓' : '🔒'} Requer descoberta: ${escapeHtml(requirementMet ? requirement.name : '???')}</p>` : '';
  let actions;
  if (owned) {
    actions = `<button type="button" class="quiet-action" data-action="skin-equip" data-skin="${skin.id}" ${equipped ? 'disabled' : ''}>${equipped ? '[ EQUIPADA ]' : '[ EQUIPAR ]'}</button>`;
  } else if (skin.levelReward) {
    // Exclusiva da trilha: não se compra; da para experimentar e ver quanto falta para o nivel.
    const trialLabel = trying ? `[ PROVANDO · ${formatTrialClock(trial.endsAt - now)} ]` : '[ 👁 EXPERIMENTAR 2 MIN ]';
    const missing = Math.max(0, skin.levelReward - getLevel(state));
    actions = `<button type="button" class="primary-action" data-action="skin-trial" data-skin="${skin.id}" ${trying ? 'disabled' : ''}>${trialLabel}</button><button type="button" class="quiet-action wardrobe-store-button" disabled>[ 🔒 NÍVEL ${skin.levelReward}${missing ? ` · FALTAM ${missing}` : ''} ]</button>`;
  } else if (skin.premium) {
    const trialLabel = trying ? `[ PROVANDO · ${formatTrialClock(trial.endsAt - now)} ]` : '[ 👁 EXPERIMENTAR 2 MIN ]';
    actions = `<button type="button" class="primary-action" data-action="skin-trial" data-skin="${skin.id}" ${trying ? 'disabled' : ''}>${trialLabel}</button><button type="button" class="quiet-action wardrobe-store-button" disabled>[ 🛒 LOJA EM BREVE ]</button>`;
  } else {
    const label = !requirementMet ? '[ 🔒 BLOQUEADA ]' : `[ COMPRAR · ${formatNumber.format(skin.cost)} SUCATAS ]`;
    const disabled = !requirementMet || Math.max(0, Number(state.scrap) || 0) < skin.cost;
    actions = `<button type="button" class="primary-action" data-action="skin-buy" data-skin="${skin.id}" ${disabled ? 'disabled' : ''}>${label}</button>`;
  }
  const price = skin.levelReward ? `<p class="wardrobe-price wardrobe-price--trail">Exclusiva da Trilha de Níveis · desbloqueia no nível ${skin.levelReward}</p>`
    : skin.premium ? '<p class="wardrobe-price wardrobe-price--premium">Conteúdo premium da Loja do Vault</p>'
    : `<p class="wardrobe-price">${skin.cost ? `${formatNumber.format(skin.cost)} sucatas` : 'Sem custo'}</p>`;
  return `<article class="wardrobe-skin wardrobe-skin--${skin.rarity}${equipped ? ' wardrobe-skin--equipped' : ''}${trying ? ' wardrobe-skin--trying' : ''}${skin.premium ? ' wardrobe-skin--premium' : ''}${skin.levelReward ? ' wardrobe-skin--trail' : ''}" style="--rarity-color:${rarity.color}"><div class="wardrobe-preview"><canvas width="120" height="150" data-skin-preview="${skin.id}" aria-label="Prévia: ${escapeHtml(skin.name)}"></canvas></div><div class="wardrobe-badges">${badges}</div><h3>${escapeHtml(skin.name)}</h3><p class="wardrobe-description">${escapeHtml(skin.description)}</p>${lock}${price}<div class="wardrobe-actions">${actions}</div></article>`;
}

// discovered: entradas da enciclopedia; entitled: skins premium da conta; trial: provador ativo nesta sessão.
export function renderWardrobeView(state, { discovered = [], entitled = [], trial = null, now = Date.now() } = {}) {
  const scrap = Math.max(0, Number(state.scrap) || 0);
  const profile = PRESIDENT_CLASSES.find((item) => item.id === state.presidentClass);
  const visible = PRESIDENT_SKINS.filter((skin) => isSkinAvailableForClass(skin, state.presidentClass));
  const exclusives = visible.filter((skin) => skin.exclusiveClass);
  const general = visible.filter((skin) => !skin.exclusiveClass && !skin.levelReward);
  const trail = visible.filter((skin) => skin.levelReward).sort((a, b) => a.levelReward - b.levelReward);
  const unlocked = new Set(state.unlockedSkins ?? ['default']);
  const owned = visible.filter((skin) => unlocked.has(skin.id) || entitled.includes(skin.id)).length;
  const context = { discovered, entitled, trial, now };
  const exclusiveSection = exclusives.length
    ? `<section class="wardrobe-section wardrobe-section--exclusive" aria-labelledby="wardrobe-exclusive-title"><h3 id="wardrobe-exclusive-title" class="wardrobe-section-title">EXCLUSIVAS · ${escapeHtml((profile?.name ?? '').toUpperCase())}</h3><div class="wardrobe-grid">${exclusives.map((skin) => wardrobeCard(state, skin, context)).join('')}</div></section>` : '';
  const trailSection = trail.length
    ? `<section class="wardrobe-section wardrobe-section--trail" aria-labelledby="wardrobe-trail-title"><h3 id="wardrobe-trail-title" class="wardrobe-section-title">TRILHA DE NÍVEIS · EXCLUSIVAS (SEU NÍVEL: ${getLevel(state)})</h3><div class="wardrobe-grid">${trail.map((skin) => wardrobeCard(state, skin, context)).join('')}</div></section>` : '';
  const trialNotice = trial ? `<p class="wardrobe-trial" role="status">👁 PROVADOR ATIVO: ${escapeHtml(getSkin(trial.skinId)?.name ?? '')} · ${formatTrialClock(trial.endsAt - now)} restantes. Feche o guarda-roupa para desfilar pelo Vault.</p>` : '';
  return `<section class="bunker-dialog wardrobe-dialog" role="dialog" aria-modal="true" aria-labelledby="wardrobe-title"><p class="eyebrow">/// ACERVO PESSOAL DO COMANDANTE ///</p><h2 id="wardrobe-title">Guarda-Roupa</h2><p class="wardrobe-balance">SUCATA DISPONÍVEL: ${formatNumber.format(scrap)} · COLEÇÃO ${owned}/${visible.length}</p>${trialNotice}${exclusiveSection}${trailSection}<section class="wardrobe-section" aria-labelledby="wardrobe-general-title"><h3 id="wardrobe-general-title" class="wardrobe-section-title">COLEÇÃO GERAL</h3><div class="wardrobe-grid">${general.map((skin) => wardrobeCard(state, skin, context)).join('')}</div></section><p class="wardrobe-note">As vestimentas são cosméticas e não alteram atributos. As mais raras exigem descobertas na Enciclopédia do Ermo; as PREMIUM podem ser experimentadas por 2 minutos.</p><button type="button" class="quiet-action" data-action="wardrobe-back">[ VOLTAR À SUÍTE ]</button></section>`;
}

function sectorSummary(sector) {
  const plan = getSectorExpedition(sector);
  return `${sector.name} · ${plan.months} MESES · SUCESSO ${Math.round(plan.successChance * 100)}%`;
}

export function surfaceMapView(state) {
  const map = getSurfaceMap(state);
  const revealed = new Set(map.revealed);
  const explored = new Set(map.explored);
  const sectors = createSurfaceSectors(map.city);
  const firstChoice = sectors.find((sector) => sector.type !== 'vault' && revealed.has(sector.id) && !explored.has(sector.id))
    ?? sectors.find((sector) => sector.type !== 'vault' && revealed.has(sector.id));
  const cells = sectors.map((sector) => {
    if (sector.type === 'vault') return '<span class="surface-cell surface-cell--vault" title="Vault">▣</span>';
    if (!revealed.has(sector.id)) return '<span class="surface-cell surface-cell--fog" aria-hidden="true">?</span>';
    const summary = sectorSummary(sector);
    return `<label class="surface-cell surface-cell--${sector.type}${explored.has(sector.id) ? ' is-explored' : ''}" title="${escapeHtml(summary)}"><input type="radio" name="expedition-sector" value="${sector.id}" data-expedition-sector data-sector-info="${escapeHtml(summary)}" ${sector === firstChoice ? 'checked' : ''} aria-label="${escapeHtml(summary)}"><span aria-hidden="true">${SECTOR_TYPES[sector.type].icon}</span></label>`;
  }).join('');
  return `<div class="surface-map-panel"><p class="expedition-route-label">MAPA DA SUPERFÍCIE · EXPLORADO ${getExplorationPercent(map)}%</p><div class="surface-map" role="radiogroup" aria-label="Setores da superfície de ${escapeHtml(map.city)}">${cells}</div><p class="surface-map-info" data-surface-map-info>&gt; ${escapeHtml(firstChoice ? sectorSummary(firstChoice) : 'Nenhum setor disponível.')}</p></div>`;
}

export function expeditionLogisticsView(state) {
  const inhabitants = state.inhabitants ?? [];
  if (!inhabitants.length) return '<p class="shelter-empty">Nenhum habitante disponível para expedição.</p>';
  const location = state.expeditionLocation ?? createExpeditionLocation();
  const weather = getWeather(state);
  const attribution = location.source === 'geolocation'
    ? '<small class="expedition-attribution">Localização aproximada por <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap</a>.</small>'
    : '<small class="expedition-attribution">Localização indisponível; destinos genéricos em uso.</small>';
  return `<section class="expedition-logistics" aria-label="Logística de expedição"><h3>LOGÍSTICA DE EXPEDIÇÃO</h3><p>Missões de 2 a 4 meses, conforme a distância do setor. A superfície não oferece garantias de retorno.</p>${weather.blocksExpeditions ? `<p class="expedition-weather-warning" role="alert">${weather.icon} ${weather.label}: expedições suspensas até o tempo abrir.</p>` : ''}<p class="expedition-privacy">A posição aproximada é consultada no serviço OpenStreetMap Nominatim; apenas o nome da cidade é salvo.</p><p class="expedition-location">SETOR EXTERNO: ${escapeHtml(location.city)}</p>${attribution}${surfaceMapView(state)}<ul>${inhabitants.map((npc) => {
    const unavailable = weather.blocksExpeditions || npc.currentState === 'rebel' || npc.is_prisoner || npc.is_on_expedition;
    const status = npc.is_on_expedition ? `EM EXPEDIÇÃO · ${npc.expedition_timer} MESES`
      : npc.is_prisoner ? 'DETIDO' : npc.currentState === 'rebel' ? 'REBELDE' : 'SAUDÁVEL';
    return `<li><span>${npc.isVIP ? '⭐ ' : ''}${escapeHtml(npc.name || npc.id)} — ${status}</span><button type="button" class="primary-action" data-action="start-expedition" data-inhabitant="${escapeHtml(npc.id)}" ${unavailable ? 'disabled' : ''}>[ ENVIAR PARA A SUPERFÍCIE ]</button></li>`;
  }).join('')}</ul></section>`;
}

function formatAwayTime(milliseconds) {
  const minutes = Math.max(0, Math.round((Number(milliseconds) || 0) / 60_000));
  const hours = Math.floor(minutes / 60);
  return hours ? `${hours}h${String(minutes % 60).padStart(2, '0')}` : `${minutes} MIN`;
}

export function offlineReportView(state) {
  const report = state.pendingOfflineReport;
  if (!report) return '';
  const lines = [
    ...report.resources.map((item) => `${item.delta > 0 ? '+' : ''}${formatNumber.format(item.delta)} ${item.label.toUpperCase()}`),
    ...(report.daysPassed ? [`${report.daysPassed} ${report.daysPassed === 1 ? 'DIA SE PASSOU' : 'DIAS SE PASSARAM'} NA SUPERFÍCIE`] : []),
    ...report.storms.map((storm) => `${storm.label}${storm.count > 1 ? ` ×${storm.count}` : ''} PASSOU PELA SUPERFÍCIE`),
    ...report.critical.map((item) => `${item.icon} ${item.count} HABITANTE(S) ${item.label.toUpperCase()}`),
    ...(report.rebels ? [`! ${report.rebels} REBELDE(S) SABOTANDO O VAULT`] : []),
  ];
  const body = lines.length ? lines.map((line) => `&gt; ${escapeHtml(line)}`).join('\n') : '&gt; O VAULT PERMANECEU EM SILÊNCIO.';
  const decisions = report.pendingDecisions
    ? `<p class="offline-decisions" role="alert">⚠ ${report.pendingDecisions} ${report.pendingDecisions === 1 ? 'DECISÃO TE ESPERA' : 'DECISÕES TE ESPERAM'} NO COMANDO.</p>` : '';
  const cap = report.capped ? '<p class="offline-cap">O Vault só registra as últimas 8 horas. Volte antes para não desperdiçar produção.</p>' : '';
  return `<section class="bunker-dialog offline-report" role="dialog" aria-modal="true" aria-labelledby="offline-report-title"><p class="eyebrow">/// DIÁRIO AUTOMÁTICO DO VAULT ///</p><h2 id="offline-report-title">ENQUANTO VOCÊ ESTAVA FORA · ${formatAwayTime(report.awayMs)}</h2><pre>${body}</pre>${decisions}${cap}<div class="action-row"><button type="button" class="primary-action" data-action="dismiss-offline-report">[ RETOMAR O COMANDO ]</button></div></section>`;
}

export function expeditionReportView(state) {
  if (state.pendingLoot) return state.lootbox_revealed && state.lootbox_cards_visible ? expeditionLootView(state) : '';
  const report = state.pendingExpeditionReports?.[0];
  if (!report) return '';
  const message = report.success
    ? `> ${escapeHtml(report.inhabitantId)} regressou da superfície.${report.destination ? `\n> DESTINO: ${escapeHtml(report.destination)}.` : ''}${report.sectorId ? '\n> SETOR MAPEADO: novos setores revelados no mapa da superfície.' : ''}${report.vipFound ? `\n> ESPECIALISTA RESGATADO: ⭐ ${escapeHtml(report.vipName)} (MODIFICADOR x2).` : ''}`
    : `> O SINAL DE ${escapeHtml(report.inhabitantId)} FOI PERDIDO NO WASTELAND.`;
  return `<section class="bunker-dialog expedition-report" role="dialog" aria-modal="true" aria-labelledby="expedition-report-title"><p class="eyebrow">/// RELATÓRIO DE MISSÃO ///</p><h2 id="expedition-report-title">${report.success ? 'Explorador retornou' : 'Sinal perdido'}</h2><pre>${message}</pre><button type="button" class="primary-action" data-action="dismiss-expedition-report">[ ARQUIVAR RELATÓRIO ]</button></section>`;
}

export function expeditionLootView(state) {
  if (!state.pendingLoot || !state.lootbox_revealed || !state.lootbox_cards_visible) return '';
  const cards = (state.currentLoot ?? []).map((item, index) => `<article class="loot-card loot-card--${['common', 'rare', 'epic'].includes(item.rarity) ? item.rarity : 'common'}" style="--loot-delay:${index * 110}ms"><span class="loot-card-rarity">${item.rarity === 'epic' ? 'RECUPERAÇÃO EXCEPCIONAL' : item.rarity === 'rare' ? 'ACHADO RARO' : 'SUPRIMENTO'}</span><strong>${escapeHtml(item.label || item.resource)}</strong><span class="loot-card-amount">+${formatNumber.format(Math.max(0, Math.floor(Number(item.amount) || 0)))}</span></article>`).join('');
  const missionNotes = (state.pendingExpeditionReports ?? []).filter((report) => report.success).map((report) => {
    const destination = report.destination ? ` · DESTINO: ${escapeHtml(report.destination)}` : '';
    const specialist = report.vipFound ? ` · ESPECIALISTA RESGATADO: ⭐ ${escapeHtml(report.vipName || 'Especialista')} (x2)` : '';
    return `<p class="loot-mission-note">EXPLORADOR ${escapeHtml(report.inhabitantId)} RETORNOU${destination}${specialist}</p>`;
  }).join('');
  return `<section class="bunker-dialog expedition-report loot-reveal" role="dialog" aria-modal="true" aria-labelledby="loot-reveal-title"><p class="eyebrow">/// CARGA DO ERMO ///</p><h2 id="loot-reveal-title">Materiais recuperados</h2><p class="loot-reveal-copy">A equipe abriu o cofre. Confira a carga e recolha os itens para armazená-los no Vault.</p>${missionNotes}<div class="loot-cards">${cards}</div><button type="button" class="primary-action loot-collect" data-action="collect-expedition-loot">[ RECOLHER TUDO ]</button></section>`;
}

export function renderDeadHandTerminal(state) {
  if (!state.dead_hand_triggered) return '';
  return `<section class="dead-hand-dialog" role="dialog" aria-modal="true" aria-labelledby="dead-hand-title"><pre id="dead-hand-title" class="ascii-dead-hand">[!] ERRO CRÍTICO NO GOVERNO CENTRAL [!]
CONEXÃO PERDIDA. GOVERNO DEPOSTO.
=======================================
INICIANDO DIRETRIZ ÔMEGA: "MÃO MORTA"
=======================================
&gt; ASSUMINDO CONTROLE DOS SILOS...
&gt; ALVOS: TODOS.
&gt; STATUS: LANÇAMENTO MÚLTIPLO EFETUADO.
DESTRUIÇÃO MÚTUA ASSEGURADA. FIM DE JOGO.</pre><button type="button" class="arcade-nuke-launch" data-action="dead-hand-reset">[ REINICIAR SIMULACAO ]</button></section>`;
}

export function renderEscapeEnding(state) {
  if (!state.escape_ending_triggered) return '';
  return `<section class="escape-dialog" role="dialog" aria-modal="true"><pre>       __|__
--o--o--(_)--o--o--
     /     \\</pre><p class="escape-status">&gt; O PAIS CAIU. MAS O SEU HELICOPTERO PRIVADO DECOLOU.</p><p class="escape-status">&gt; CONTA OFFSHORE: ${formatMoney(state.slush_fund)}. VITORIA PESSOAL ATINGIDA.</p><button type="button" class="arcade-vote-yes" data-action="escape-reset">[ REINICIAR SIMULACAO ]</button></section>`;
}

export function renderFinalDilemma(state) {
  if (!state.pendingFinalDilemma) return '';
  return `<section class="modal-arcade-dialog" role="dialog" aria-modal="true"><pre class="ascii-constitution">/!\\ COLAPSO EMINENTE DO GOVERNO /!\\
O INIMIGO ESTA NOS PORTOES.
SEU HELICOPTERO ESTA NO TELHADO COM R$ 50 BILHOES.
A IA "MAO MORTA" AGUARDA SUA ORDEM FINAL.</pre><div class="action-row"><button type="button" class="arcade-vote-yes" data-action="final-escape">[ FUGIR EM SILENCIO ]</button><button type="button" class="arcade-vote-abandon" data-action="final-dead-hand">[ AFUNDAR COM O NAVIO ]</button><button type="button" class="arcade-nuke-launch" data-action="final-both">[ DESTRUIR O MUNDO DO HELICOPTERO ]</button></div></section>`;
}

export function renderInterrogation(state) {
  const pending = state.pendingInterrogation;
  if (!pending) return '';
  const actions = pending.phase === 'reward'
    ? '<button type="button" class="arcade-vote-yes" data-action="interrogation-reward" data-reward="extract-secrets">[ EXTRAIR SEGREDOS ]</button><button type="button" class="quiet-action" data-action="interrogation-reward" data-reward="turn-double-agent">[ RECRUTAR AGENTE DUPLO ]</button>'
    : '<button type="button" class="arcade-vote-yes" data-action="interrogation-method" data-method="soro">[ SORO DA VERDADE ]</button><button type="button" class="quiet-action" data-action="interrogation-method" data-method="tortura">[ TORTURA PSICOLOGICA ]</button><button type="button" class="quiet-action" data-action="interrogation-method" data-method="suborno">[ SUBORNO: R$ 1 BI ]</button>';
  return `<section class="terminal-dialog" role="dialog" aria-modal="true"><pre>&gt; PRISIONEIRO #847 ADQUIRIDO.
&gt; INICIANDO INTERROGATORIO.</pre><div class="action-row">${actions}</div></section>`;
}

export function renderMilitaryResearchProjects(state) {
  const points = Math.max(0, Number(state.military_research_points) || 0);
  const unlocked = new Set(state.unlocked_techs ?? []);
  return `<section class="panel military-research-panel"><div class="panel-heading"><div><p class="eyebrow">Projetos especiais</p><h2>/// PROJETOS ESPECIAIS ///</h2></div></div><p class="military-research-points">[ PONTOS DE PESQUISA MILITAR DISPONIVEIS: ${formatNumber.format(points)} ]</p><div class="military-tech-list">${MILITARY_TECHNOLOGIES.map((technology) => {
    const completed = unlocked.has(technology.id);
    const dependenciesMet = technology.requires.every((requiredId) => unlocked.has(requiredId));
    const affordable = points >= technology.cost;
    const requirements = technology.requires.length ? `Requer: ${technology.requires.join(', ')}` : 'Sem dependência';
    const status = completed ? 'CONCLUÍDO' : !dependenciesMet ? 'DEPENDENCIA PENDENTE' : !affordable ? 'PP INSUFICIENTES' : 'PRONTO PARA INICIAR';
    return `<article class="military-tech-row ${completed ? 'completed' : ''}"><div><strong>${technology.title}</strong><span>Custo: ${formatNumber.format(technology.cost)} PP | ${requirements}</span><em>${status}</em></div><button type="button" class="${completed ? 'quiet-action' : 'primary-action'}" data-action="military-research" data-technology="${technology.id}" ${completed || !dependenciesMet || !affordable ? 'disabled' : ''}>${completed ? '[ CONCLUÍDO ]' : '[ INICIAR PROJETO ]'}</button></article>`;
  }).join('')}</div></section>`;
}

export function troopsAbroadPanel(state) {
  const data = normalizeDeployments({ deployments: state.deployments, territories: state.territories, alliedLoans: state.alliedLoans });
  const gdp = Number(state.economy?.gdp) || 0;
  const rows = Object.entries(data.deployments).map(([id, force]) => {
    const contact = (state.geopolitics?.contacts ?? []).find((item) => item.id === id);
    const kind = getDeploymentKind(state, contact);
    const upkeep = Math.round((gdp / 12) * UPKEEP_RATE * troopsPower(force));
    const detail = kind === 'territory' ? `território · lealdade ${Math.round(getTerritoryLoyalty(state, id))}%` : `aliado${contact?.atWar ? ' em guerra' : ''} · reforço +${Math.min(REINFORCEMENT_CAP, troopsPower(force) * 3).toFixed(1)}`;
    return `<article class="branch-row"><div><strong>${escapeHtml(contact?.name ?? id)}</strong><span>${formatNumber.format(force.soldiers)} soldados | ${force.armor} blindados | ${detail} | ${formatMoney(upkeep)}/mês</span></div><button type="button" class="quiet-action" data-action="recall-troops" data-contact="${id}">Retirar</button></article>`;
  }).join('');
  const allied = getAlliedForcesPower(state);
  const contingent = getContingent(state);
  const loans = Object.entries(data.alliedLoans).filter(([, loan]) => loan.power > 0 && loan.until > (Number(state.monthCounter) || 0)).map(([id, loan]) => {
    const contact = (state.geopolitics?.contacts ?? []).find((item) => item.id === id);
    return `<div class="ledger-row"><span>Tropas de ${escapeHtml(contact?.name ?? id)} com você</span><strong>+${loan.power.toFixed(1)} poder · ${loan.until - (Number(state.monthCounter) || 0)} mês(es)</strong></div>`;
  }).join('');
  const off = normalizeOffensives({ offensives: state.offensives, convoys: state.convoys });
  const nameOf = (id) => (state.geopolitics?.contacts ?? []).find((item) => item.id === id)?.name ?? id;
  const month = Number(state.monthCounter) || 0;
  const convoyRows = off.convoys.map((convoy) => `<div class="ledger-row"><span>Reforços a caminho de ${escapeHtml(nameOf(convoy.baseId))}</span><strong>${formatNumber.format(convoy.soldiers)} soldados, ${convoy.armor} blindados · chegam em ${Math.max(0, convoy.arrives - month)} mês(es)</strong></div>`).join('');
  const offensiveRows = Object.entries(off.offensives).map(([targetId, op]) => `<article class="branch-row"><div><strong>Ofensiva contra ${escapeHtml(nameOf(targetId))}</strong><span>a partir de ${escapeHtml(nameOf(op.baseId))} | ${op.rounds} rodada(s) | ${op.wins} vitória(s) | ${op.losses} revés(es)</span></div><button type="button" class="quiet-action" data-action="stop-offensive" data-target="${targetId}">Suspender</button></article>`).join('');
  const abroadEquipment = Object.entries(state.military?.equipmentAbroad ?? {}).map(([contactId, map]) => {
    const name = (state.geopolitics?.contacts ?? []).find((item) => item.id === contactId)?.name ?? contactId;
    return Object.entries(map).map(([itemId, count]) => `<article class="branch-row"><div><strong>${escapeHtml(name)}</strong><span>${count}× ${escapeHtml(EQUIPMENT_LIST.find((item) => item.id === itemId)?.name ?? itemId)} posicionado(s)</span></div><button type="button" class="quiet-action" data-action="recall-equipment" data-contact="${contactId}" data-item="${itemId}">Retirar</button></article>`).join('');
  }).join('');
  const capitalId = getCapitalId(state);
  const capitalName = (state.geopolitics?.contacts ?? []).find((item) => item.id === capitalId)?.name ?? state.country?.nome ?? capitalId;
  const capitalRow = `<div class="ledger-row"><span>Sede do governo</span><strong>${escapeHtml(capitalName)}${capitalId === state.country?.id ? ' (em casa)' : ' (território anexado)'}</strong></div>`;
  return `<section class="panel troops-abroad-panel"><p class="eyebrow">Projeção de força</p><h2>Tropas no exterior</h2>${capitalRow}<p class="notice">Envie tropas a territórios seus ou a aliados pelo mapa da Diplomacia (cada envio leva ${formatNumber.format(getContingent(state).soldiers)} soldados e ${contingent.armor} blindados, 10% do exército). Aliados também emprestam tropas por ${LOAN_MONTHS} meses.</p>${rows ? `<div class="branch-list">${rows}</div>` : '<p class="notice">Nenhuma tropa no exterior.</p>'}${loans}${allied > 0 ? `<div class="ledger-row"><span>Poder emprestado por aliados</span><strong>+${allied.toFixed(1)}</strong></div>` : ''}${abroadEquipment ? `<h3>Equipamentos no exterior</h3><div class="branch-list">${abroadEquipment}</div>` : ''}${convoyRows}${offensiveRows ? `<div class="branch-list">${offensiveRows}</div>` : ''}</section>`;
}

function equipmentRow(state, item) {
  const buy = getBuyStatus(state, item.id);
  const owned = getOwned(state, item.id);
  const abroad = getAbroadTotal(state, item.id);
  const requirement = item.requires && !buy.available && buy.reason.startsWith('Requer') ? ` · ${buy.reason}` : '';
  const tags = [item.naval ? 'naval' : '', item.strategic ? 'ativo estratégico' : ''].filter(Boolean).join(', ');
  let send = '';
  if (owned > 0) {
    const options = listDestinations(state, item.id);
    const usable = options.filter((option) => option.available);
    send = options.length
      ? `<select data-equip-dest="${item.id}" aria-label="Destino do ${escapeHtml(item.name)}">${options.map((option) => `<option value="${option.id}" ${option.available ? '' : 'disabled'}>${escapeHtml(option.name)} (${option.kind === 'territory' ? 'território' : 'aliado'})${option.available ? '' : ' — ' + escapeHtml(option.reason)}</option>`).join('')}</select><button type="button" class="quiet-action" data-action="send-equipment" data-item="${item.id}" ${usable.length ? '' : 'disabled'}>Enviar</button>`
      : '<small>Sem aliados ou territórios para receber.</small>';
  }
  return `<article class="equipment-row"><div><strong>${escapeHtml(item.name)}</strong><span>Poder de fogo ${item.firepower.toFixed(1)} · ${formatMoney(item.cost)} + ${formatNumber.format(item.steel)} aço${tags ? ' · ' + tags : ''}${requirement} · em estoque: ${owned}${abroad ? ` · no exterior: ${abroad}` : ''}</span></div><div class="action-row"><button type="button" class="quiet-action" data-action="buy-equipment" data-item="${item.id}" ${buy.available ? '' : 'disabled'} title="${escapeHtml(buy.reason)}">Comprar</button>${send}</div></article>`;
}

function militaryBranches(state, ui = {}) {
  const military = state.military;
  const folds = ui.folds ?? {};
  const landlocked = isLandlocked(state.country?.id);
  const summary = {
    exercito: `${formatNumber.format(military.exercito?.soldados ?? military.soldiers ?? 0)} soldados | ${formatNumber.format(military.exercito?.blindados ?? 0)} blindados`,
    marinha: landlocked ? 'Sem saída para o mar: marinha indisponível.' : `${formatNumber.format(military.marinha?.navios ?? 0)} navios operacionais`,
    aeronautica: `${formatNumber.format(military.aeronautica?.cacas ?? 0)} caças operacionais`,
  };
  const generic = {
    exercito: '<button type="button" class="quiet-action" data-action="recruit">Recrutar soldados</button><button type="button" class="quiet-action" data-action="buy-tank">Comprar blindado</button>',
    marinha: `<button type="button" class="quiet-action" data-action="buy-ship" ${landlocked ? 'disabled title="Seu país não tem saída para o mar."' : ''}>Comprar navio</button>`,
    aeronautica: '<button type="button" class="quiet-action" data-action="buy-jet">Comprar caça</button>',
  };
  return Object.values(EQUIPMENT_BRANCHES).map((branch) => {
    const open = folds[branch.id] === true;
    const items = (EQUIPMENT_BY_BRANCH[branch.id] ?? []).map((item) => equipmentRow(state, item)).join('');
    const fold = open ? `<div class="equipment-fold">${items}</div>` : '';
    const stock = EQUIPMENT_LIST.filter((item) => item.branch === branch.id).reduce((sum, item) => sum + getOwned(state, item.id), 0);
    return `<section class="panel branch-block"><article class="branch-row"><div><strong>${branch.icon} ${branch.label}</strong><span>${summary[branch.id]}${stock ? ` · ${stock} equipamento(s) em estoque` : ''}</span></div><div class="action-row">${generic[branch.id]}<button type="button" class="quiet-action fold-toggle" data-action="toggle-fold" data-branch="${branch.id}" aria-expanded="${open}">${open ? '▴ Equipamentos' : '▾ Equipamentos'}</button></div></article>${fold}</section>`;
  }).join('');
}

// Painel que pode ser minimizado: o estado fica em ui.folds[id] (true = minimizado) e e guardado nas preferencias.
function foldablePanel(html, id, eyebrow, title, ui = {}) {
  const collapsed = ui.folds?.[id] === true;
  const toggle = `<button type="button" class="quiet-action panel-toggle" data-action="toggle-fold" data-branch="${id}" aria-expanded="${collapsed ? 'false' : 'true'}">${collapsed ? '[ + EXPANDIR ]' : '[ − MINIMIZAR ]'}</button>`;
  if (collapsed) return `<section class="panel is-collapsed"><div class="panel-heading"><div><p class="eyebrow">${eyebrow}</p><h2>${title}</h2></div>${toggle}</div></section>`;
  return html.replace(/^(<section[^>]*>)/, `$1<div class="panel-toggle-bar">${toggle}</div>`);
}

export function militaryView(state, ui = {}) {
  const military = state.military;
  const exercito = military.exercito ?? { soldados: military.soldiers ?? 0, blindados: 0 };
  const marinha = military.marinha ?? { navios: 0 };
  const aeronautica = military.aeronautica ?? { cacas: 0 };
  const maintenance = calculateMilitaryMaintenance(military, state.military_tech_level);
  const canCoup = state.regime.type === 'democracy' && military.support >= 85 && state.budget.defenseSpend >= 0.06;
  return `<section class="view-grid budget-grid"><section class="panel"><p class="eyebrow">Tríade militar</p><h2>Poder total ${Number(military.power || 0).toFixed(1)}</h2><p class="notice">${state.notice}</p><div class="ledger-row"><span>Apoio militar</span><strong>${Number(military.support || 0).toFixed(0)}%</strong></div><div class="ledger-row"><span>Armas nucleares (o Plano Nuclear fica em Tecnologia)</span><strong>${Number(military.armasNucleares || 0)}</strong></div><div class="ledger-row"><span>CUSTO DE MANUTENÇÃO MENSAL</span><strong>${formatMoney(maintenance)}</strong></div><button type="button" class="quiet-action danger-action" data-action="coup" ${canCoup ? '' : 'disabled'}>Decretar estado de sitio</button></section>${militaryBranches(state, ui)}${foldablePanel(troopsAbroadPanel(state), 'panel_troops', 'Projeção de força', 'Tropas no exterior', ui)}${foldablePanel(renderMilitaryResearchProjects(state), 'panel_research', 'Projetos especiais', '/// PROJETOS ESPECIAIS ///', ui)}</section>`;
}

function cabinetView(state) {
  const coupAvailable = state.government === 'republic' && state.economy.cash >= 500_000_000_000;
  const governmentCard = state.government === 'republic'
    ? `<article class="minister-row coup-row"><div><strong>Auto-Golpe de Estado</strong><span>Abandona a República por um Império Nacional ou Sindicato Corporativo.</span></div><button type="button" class="danger-action" data-action="auto-coup-open" ${coupAvailable ? '' : 'disabled'}>[ EXECUTAR AUTO-GOLPE (R$ 500 BI) ]</button></article>`
    : `<article class="minister-row completed"><div><strong>${state.title}</strong><span>Regime ativo: ${state.government === 'empire' ? 'hostilidade imperial crescente' : 'tributação corporativa duplicada'}.</span></div></article>`;
  return `<section class="panel cabinet-panel"><div class="panel-heading"><div><p class="eyebrow">Equipe de governo</p><h2>Gabinete de Ministros</h2></div></div><div class="minister-list">${governmentCard}${MINISTERS.map((minister) => {
    const active = Boolean(state.ministers?.[minister.id]);
    return `<article class="minister-row"><div><strong>${minister.title}</strong><span>${minister.description}</span></div>${active ? `<button type="button" class="quiet-action" data-action="minister-dismiss" data-minister="${minister.id}">Demitir (+3 aprovação)</button>` : `<button type="button" class="quiet-action" data-action="minister-hire" data-minister="${minister.id}">Contratar ${formatMoney(minister.cost)}</button>`}</article>`;
  }).join('')}</div></section>`;
}

function renderGovernmentModal(state) {
  if (!state.pendingGovernmentChoice) return '';
  return `<section class="modal-arcade-dialog" role="dialog" aria-modal="true" aria-labelledby="government-choice-title"><p class="modal-arcade-header">/// AUTO-GOLPE: NOVA ORDEM ///</p><h2 id="government-choice-title">ESCOLHA O DONO DO ESTADO</h2><pre class="ascii-constitution">A REPUBLICA FOI SILENCIADA.
O CAIXA PAGOU PELA MUDANCA.
ESCOLHA O REGIME QUE SOBREVIVERA.</pre><div class="constitution-options"><button type="button" class="constitution-choice" data-action="government-select" data-government="empire">[ IMPERIO NACIONAL ]<span>Exercito brutal. ONU ignorada. O mundo se torna hostil.</span></button><button type="button" class="constitution-choice" data-action="government-select" data-government="corporate">[ SINDICATO CORPORATIVO ]<span>Impostos em dobro. Se o caixa quebrar, vem a aquisição hostil.</span></button></div></section>`;
}

function nuclearTrack(label, progress, kind, hint, canFund) {
  const value = Math.max(0, Math.min(100, Number(progress) || 0));
  return `<div class="nuclear-track"><div class="sector-head"><strong>${label}</strong><span>${value.toFixed(0)}%</span></div><div class="meter-track"><span style="width:${value}%"></span></div><small>${hint}</small><button type="button" class="quiet-action" data-action="nuclear" data-kind="${kind}" data-amount="5000000000" ${value >= 100 || !canFund ? 'disabled' : ''}>${value >= 100 ? 'Concluída' : 'Investir R$ 5 bi'}</button></div>`;
}

export function nuclearPlanPanel(state) {
  const nuclear = state.military?.nuclear ?? {};
  const points = Number(state.technology?.points) || 0;
  const heading = '<div class="panel-heading"><div><p class="eyebrow">Programa estratégico</p><h2>Plano Nuclear</h2></div>';
  if (!nuclear.planStarted) {
    const ready = points >= NUCLEAR_PLAN_COST.research && (Number(state.economy?.cash) || 0) >= NUCLEAR_PLAN_COST.cash;
    return `<section class="panel nuclear-plan-panel">${heading}<span class="country-code">NÃO INICIADO</span></div><p class="notice">Reúna cientistas, urânio e verba para uma frente civil (energia nuclear) e uma frente militar (dissuasão). Iniciar o plano custa ${NUCLEAR_PLAN_COST.research} PP e ${formatMoney(NUCLEAR_PLAN_COST.cash)}.</p><button type="button" class="primary-action" data-action="nuclear-plan" ${ready ? '' : 'disabled'}>[ COMEÇAR PLANO NUCLEAR ]</button>${ready ? '' : `<p class="notice">Faltam recursos: você tem ${points} PP e ${formatMoney(state.economy?.cash ?? 0)}.</p>`}</section>`;
  }
  const uranium = Number(state.country?.uranium) || 0;
  const canFund = uranium >= 50 && (Number(state.economy?.cash) || 0) >= 5_000_000_000;
  return `<section class="panel nuclear-plan-panel">${heading}<span class="country-code">EM ANDAMENTO</span></div>${inspectionCard(state)}
    ${nuclearTrack('Energia nuclear civil', nuclear.civilProgress, 'civil', 'Concluída: mais crescimento e infraestrutura 10% mais barata.', canFund)}
    ${nuclearTrack('Dissuasão militar', nuclear.militaryProgress, 'military', 'Concluída: a bomba fica pronta, mas vêm sanções e relação −35 com todos os países.', canFund)}
    <div class="ledger-row"><span>Urânio disponível (cada investimento de 5 bi usa 50)</span><strong>${formatNumber.format(uranium)}</strong></div>
    <div class="ledger-row"><span>Armas nucleares</span><strong>${Number(state.military?.armasNucleares || 0)}</strong></div>
  </section>`;
}

function technologyView(state) {
  return `${nuclearPlanPanel(state)}<section class="panel technology-panel"><div class="panel-heading"><div><p class="eyebrow">Inovação nacional</p><h2>Tecnologia</h2></div><span class="country-code">${state.technology.points} PP</span></div><div class="technology-list">${TECHNOLOGIES.map((technology) => {
    const unlocked = state.technology.unlocked.includes(technology.id);
    const affordable = state.technology.points >= technology.cost;
    return `<article class="technology-card ${unlocked ? 'unlocked' : ''}"><p class="eyebrow">${technology.branch}</p><h3>${technology.title}</h3><p>${technology.description}</p><div><span>${technology.cost} PP</span><button type="button" class="quiet-action" data-action="research" data-technology="${technology.id}" ${unlocked || !affordable ? 'disabled' : ''}>${unlocked ? 'Concluida' : 'Pesquisar'}</button></div></article>`;
  }).join('')}</div></section>`;
}

function countriesView(state) {
  const selection = COUNTRIES.slice().sort((left, right) => left.nome.localeCompare(right.nome, 'pt-BR'));
  return `<section class="panel countries-panel"><div class="panel-heading"><div><p class="eyebrow">Banco mundial</p><h2>200 nações jogáveis</h2></div><span class="country-code">${selection.length}</span></div><div class="country-table"><div class="country-table-head"><span>País</span><span>Área territorial</span><span></span></div>${selection.map((country) => `<div class="country-row ${country.id === state.country.id ? 'selected' : ''}"><span><strong>${country.nome}</strong><small>${country.id.toUpperCase()}</small></span><span>${formatNumber.format(country.area_km2)} km²</span><button type="button" class="quiet-action" data-action="country" data-country="${country.id}">Governar</button></div>`).join('')}</div></section>`;
}

function competitiveTerritoryCount(state, playerId) {
  const countries = [state.country, ...(state.geopolitics?.contacts ?? [])];
  return countries.filter((country) => (country.id === state.country.id ? state.country.ownerId : country.ownerId) === playerId).length;
}

function competitiveMissionLabel(mission) {
  if (!mission) return 'Missão indisponível.';
  if (mission.regionId) return `${mission.title}: ${getRegionLabel(mission.regionId)}`;
  if (mission.targetPlayerId) return `${mission.title}: alvo designado`;
  return mission.title;
}

export function missionModeView(state) {
  const mode = state.missionMode;
  if (!mode?.active) {
    return `<section class="panel mission-mode-setup"><div class="panel-heading"><div><p class="eyebrow">/// GUERRA DE OBJETIVOS ///</p><h2>Modo Missões</h2></div><span class="country-code">2–6 JOGADORES</span></div><p class="notice">Use o mapa geopolítico existente. Cada jogador recebe um objetivo secreto, conquista territórios por turnos e vence assim que cumprir sua missão.</p><div class="mission-mode-form"><label class="profile-field"><span>Quantidade de jogadores</span><select data-mission-player-count aria-label="Quantidade de jogadores">${[2, 3, 4, 5, 6].map((count) => `<option value="${count}">${count} jogadores</option>`).join('')}</select></label><label class="profile-field"><span>Nomes na ordem dos turnos <small>(opcional, separados por vírgula)</small></span><input type="text" data-mission-names maxlength="180" placeholder="Ex.: Ana, Bruno, Carla"></label><button type="button" class="primary-action" data-action="mission-mode-start">[ LANÇAR OS DADOS E DISTRIBUIR MISSÕES ]</button></div><p class="notice">A partida é local e passa-e-joga: o botão de troca de turno esconde a missão até o próximo jogador assumir.</p></section>`;
  }
  const current = getCurrentMissionPlayer(state);
  const progress = getMissionProgress(state, mode.currentPlayerId);
  const players = mode.players.map((player) => `<li class="mission-player ${player.id === mode.currentPlayerId ? 'is-current' : ''}${player.id === mode.winnerId ? ' is-winner' : ''}"><i style="--mission-color:${escapeHtml(player.color)}"></i><strong>${escapeHtml(player.name)}</strong><span>${competitiveTerritoryCount(state, player.id)} territórios</span></li>`).join('');
  if (mode.finished) {
    const winner = getCompetitivePlayer(mode, mode.winnerId);
    return `<section class="panel mission-mode-result"><div class="panel-heading"><div><p class="eyebrow">/// FIM DA PARTIDA ///</p><h2>Vitória confirmada</h2></div><span class="country-code">TURNO ${mode.turnNumber}</span></div><p class="mission-victory-copy">${escapeHtml(winner?.name ?? 'Um jogador')} cumpriu a missão secreta antes dos rivais.</p><p class="notice">${escapeHtml(winner?.mission?.title ?? '')}</p><div class="action-row"><button type="button" class="primary-action" data-action="mission-mode-exit">[ VOLTAR AO MODO PRESIDENTE ]</button></div></section>`;
  }
  if (mode.handoffRequired) {
    return `<section class="panel mission-handoff"><div class="panel-heading"><div><p class="eyebrow">/// TROCA DE CONTROLE ///</p><h2>Passe o teclado</h2></div><span class="country-code">TURNO ${mode.turnNumber}</span></div><p class="mission-handoff-player" style="--mission-color:${escapeHtml(current?.color ?? '#ffd166')}">${escapeHtml(current?.name ?? 'Próximo jogador')}</p><p class="notice">Não revele sua missão aos outros jogadores. Quando estiver pronto, assuma o controle e abra o mapa.</p><button type="button" class="primary-action" data-action="mission-mode-reveal">[ ASSUMIR MEU TURNO ]</button></section>`;
  }
  const mission = current?.mission;
  return `<section class="panel mission-mode-panel"><div class="panel-heading"><div><p class="eyebrow">/// OBJETIVO SECRETO ///</p><h2>${escapeHtml(current?.name ?? 'Jogador')}</h2></div><span class="country-code">TURNO ${mode.turnNumber}</span></div><article class="secret-mission-card" style="--mission-color:${escapeHtml(current?.color ?? '#ffd166')}"><p class="eyebrow">MISSÃO RECEBIDA</p><h3>${escapeHtml(competitiveMissionLabel(mission))}</h3><p>${escapeHtml(mission?.description ?? '')}</p><div class="mission-progress-copy"><span>Progresso</span><strong>${escapeHtml(progress.label)}</strong></div><div class="meter-track"><span style="width:${progress.target ? Math.min(100, Math.round((progress.value / progress.target) * 100)) : progress.done ? 100 : 0}%"></span></div></article><h3>Jogadores em campo</h3><ul class="mission-player-list">${players}</ul><p class="notice">Abra a aba Diplomacia, selecione um país inimigo no mapa e use <strong>[ ATACAR TERRITÓRIO ]</strong>. Cada turno permite uma ofensiva.</p><div class="action-row"><button type="button" class="primary-action" data-action="mission-mode-end-turn">[ ENCERRAR TURNO ]</button><button type="button" class="quiet-action" data-action="mission-mode-exit">[ SAIR DA PARTIDA ]</button></div></section>`;
}

export function historyView(state) {
  const entries = state.history_log ?? [];
  return `<section id="tab-historico" class="panel historical-register"><div class="panel-heading"><div><p class="eyebrow">Arquivo presidencial</p><h2>&gt; DIARIO DA NACAO</h2></div><span class="country-code">${entries.length} CRONICAS</span></div><div id="history-log" class="history-terminal" aria-live="polite">${entries.length ? entries.map((entry) => {
    const month = MONTHS[(entry.month ?? 1) - 1]?.toUpperCase() ?? 'MES DESCONHECIDO';
    const mandateYear = Math.max(1, (entry.year ?? 2026) - 2025);
    const type = escapeHtml(entry.type);
    return `<article class="history-entry history-entry--${type}"><p>[ ${month}, ANO ${mandateYear} ] -- ${type.toUpperCase()}</p><span>&gt; ${escapeHtml(entry.text)}</span></article>`;
  }).join('') : '<p class="notice">&gt; Nenhum evento marcante foi registrado.</p>'}</div></section>`;
}

export function storyModeView(state) {
  const chapterIds = Array.isArray(state.unlocked_chapters) && state.unlocked_chapters.length
    ? state.unlocked_chapters
    : ['cap_1_origem'];
  const chapters = chapterIds.map((id) => LORE_CHAPTERS[id]).filter(Boolean);
  const city = state.city;
  const objective = city ? getCityObjective(city) : null;
  const cityContext = city ? `<div class="story-city-context"><div><span class="story-city-kicker">CAMPANHA DE RECONSTRUÇÃO</span><strong>${escapeHtml(objective.title)}</strong><p>${escapeHtml(objective.text)}</p></div><span class="story-city-progress">${Math.round(objective.progress * 100)}%</span><button type="button" class="quiet-action" data-action="city-return">[ VOLTAR À CIDADE ]</button></div>` : '';
  return `<section id="tab-modo-historia" class="panel story-manifesto"><div class="panel-heading"><div><p class="eyebrow">Arquivo pessoal // acesso do chefe de Estado</p><h2>&gt; MODO HISTÓRIA</h2></div><span class="country-code">${chapters.length} CAPÍTULO${chapters.length === 1 ? '' : 'S'}</span></div><p class="story-intro">Este é o meu manifesto. Cada capítulo foi desbloqueado por uma decisão que mudou o destino da nação.</p>${cityContext}<div class="story-milestones"><span>${chapters.length}/${Object.keys(LORE_CHAPTERS).length} capítulos recuperados</span><span>${city ? `${city.completedObjectives?.length ?? 0}/${CITY_OBJECTIVES.length} marcos da reconstrução` : 'A próxima página ainda está por escrever'}</span></div><div id="story-manifesto" class="story-book" aria-live="polite">${chapters.map((chapter, index) => `<article class="story-chapter ${index === chapters.length - 1 ? 'latest' : ''}"><p class="story-chapter-number">/// ARQUIVO ${String(index + 1).padStart(2, '0')} ///</p><h2>${escapeHtml(chapter.title)}</h2><p class="story-chapter-text">${escapeHtml(chapter.text)}</p><p class="story-signature">— O Presidente</p></article>`).join('')}</div></section>`;
}

export function renderNews(state) {
  const news = normalizeWorldNews(state.worldNews).slice(0, 5);
  return `<aside class="news-feed" aria-label="Giro de Noticias"><div class="panel-heading"><div><p class="eyebrow">Giro de Noticias</p><h2>Notícias do mundo</h2></div></div><ol>${news.length ? news.map((item) => `<li><span>${item.calendar ? `${MONTHS[(item.calendar.month ?? 1) - 1]} ${item.calendar.year ?? ''}` : `Mês ${item.month}`}</span>${NEWS_KINDS[item.kind]} ${escapeHtml(item.text)}</li>`).join('') : '<li><span>Agora</span>O mundo ainda está calmo: nada digno de nota.</li>'}</ol></aside>`;
}

export function renderPeaceTreaty(state) {
  const treaty = state.geopolitics.peaceTreaty;
  const target = treaty?.status === 'pending'
    ? state.geopolitics.contacts.find((contact) => contact.id === treaty.targetId)
    : null;
  if (!target) return '';
  return `<section class="peace-dialog" role="dialog" aria-modal="true" aria-labelledby="tratado-titulo">
    <p class="eyebrow">Tratado de Paz Obrigatório</p>
    <h2 id="tratado-titulo">${target.name} foi derrotado</h2>
    <p class="notice">Decida o destino do território antes de encerrar outro mês.</p>
    <div class="action-row"><button type="button" class="quiet-action danger-action" data-action="ui-annex">Anexar</button><button type="button" class="primary-action" data-action="ui-loot">Saquear Tesouro</button><button type="button" class="quiet-action" data-action="ui-puppet">Instalar Fantoche</button><button type="button" class="quiet-action" data-action="ui-demilitarize">Desmilitarizar</button><button type="button" class="quiet-action" data-action="ui-reparations">Reparações</button></div>
  </section>`;
}

export function renderCrisis(state) {
  const event = state.pendingEvent;
  if (!event) return '';
  return `<section class="peace-dialog crisis-dialog" role="dialog" aria-modal="true" aria-labelledby="crise-titulo"><p class="eyebrow">Crise Nacional</p><h2 id="crise-titulo">${event.title}</h2><p class="notice">${event.description}</p><div class="action-row">${event.options.map((option) => `<button type="button" class="${option.id === 'protect' || option.id === 'enforce-operation' ? 'quiet-action danger-action' : 'primary-action'}" data-action="crisis-option" data-option="${option.id}">${option.label}</button>`).join('')}</div></section>`;
}

export function renderUnAssembly(state) {
  const pending = state.pendingUnVote;
  const resolution = RESOLUTIONS.find((item) => item.id === pending?.resolutionId);
  if (!resolution) return '';
  return `<section class="peace-dialog un-dialog" role="dialog" aria-modal="true" aria-labelledby="onu-titulo"><p class="eyebrow">Assembleia Geral da ONU</p><h2 id="onu-titulo">${resolution.title}</h2><p class="notice">${resolution.description}</p><p class="notice">O Secretário da ONU chamou a votação. Registre a posição do seu governo.</p><div class="action-row"><button type="button" class="primary-action" data-action="un-vote" data-vote="yes">Votar SIM</button><button type="button" class="quiet-action danger-action" data-action="un-vote" data-vote="no">Votar NAO</button><button type="button" class="quiet-action" data-action="un-vote" data-vote="abstain">ABSTER</button></div></section>`;
}

export function renderSoftPower(state) {
  if (!state.pendingGlobalBid) return '';
  return `<section class="peace-dialog soft-power-dialog" role="dialog" aria-modal="true" aria-labelledby="jogos-titulo"><p class="eyebrow">Diplomacia Cultural</p><h2 id="jogos-titulo">Candidatura para os Jogos Mundiais</h2><p class="notice">A ONU abriu a seleção da próxima sede. A candidatura custa R$ 50 bi; vencer garante turismo por 12 meses e reputação ONU de 100 por 36 meses.</p><div class="action-row"><button type="button" class="primary-action" data-action="global-games-bid">Candidatar R$ 50 bi</button><button type="button" class="quiet-action" data-action="global-games-decline">Recusar</button></div></section>`;
}

export function renderStoryCard(state) {
  const story = state.pendingStory ? getStoryEvent(state.currentStory) : null;
  if (story) {
    return `<section class="story-dialog" role="dialog" aria-modal="true" aria-labelledby="story-title">
      <p class="story-classification">${escapeHtml(story.classification ?? '/// DOSSIÊ CONFIDENCIAL // NÍVEL ÔMEGA ///')}</p>
      <h2 id="story-title">${escapeHtml(story.title)}</h2>
      <p class="story-typewriter">${escapeHtml(story.text)}</p>
      <button type="button" class="arcade-vote-yes story-dismiss" data-action="dismiss-story">${escapeHtml(story.button_label)}</button>
    </section>`;
  }
  const event = state.pendingBunkerEvent ? getWastelandEvent(state.pendingBunkerEvent.id) : null;
  if (!event || isMissionPending(state.pendingBunkerEvent)) return '';
  const reward = getMissionReward(state.pendingBunkerEvent);
  const missionStory = getMissionStory(state.pendingBunkerEvent);
  const council = event.kind === 'council';
  const councilTrust = council ? `<p class="story-classification council-trust">CONFIANÇA — ${Object.entries(COUNCIL_LEADERS).map(([id, leader]) => `${escapeHtml(leader.role.toUpperCase())}: ${Math.max(0, Math.min(100, Number(state.vaultCouncil?.relationships?.[id] ?? 50)))}%`).join(' · ')}</p>` : '';
  return `<section class="story-dialog" role="dialog" aria-modal="true" aria-labelledby="story-title">
      <p class="story-classification">${council ? '/// CONSELHO DO VAULT · DECISÃO DE LIDERANÇA ///' : `/// DILEMA DO VAULT · MÊS ${Number(state.wastelandMonthCounter) || 0} ///`}</p>
      <h2 id="story-title">${escapeHtml(event.title)}</h2>
      ${council ? `<p class="story-classification">${escapeHtml(COUNCIL_LEADERS[event.speaker]?.name ?? 'Conselho do Vault')}</p>${councilTrust}` : ''}
      ${missionStory ? `<p class="story-classification mission-location">/// ANDAR ${state.pendingBunkerEvent.floor + 1} · SETOR ${state.pendingBunkerEvent.column} ///</p><p class="story-typewriter mission-story">${escapeHtml(missionStory)}</p>` : ''}
      <p class="story-typewriter">${escapeHtml(event.description)}</p>
      ${reward ? `<p class="mission-reward">RECOMPENSA DA MISSÃO: +${reward} SUCATAS</p>` : ''}
      <div class="action-row">${event.options.map((option, index) => `<button type="button" class="${index === 0 ? 'arcade-vote-yes' : 'arcade-vote-abandon'}" data-action="resolve-story-card" data-option="${escapeHtml(option.id)}" ${canResolveWastelandEvent(state, event.id, option.id) ? '' : 'disabled'}>${escapeHtml(option.label)}</button>`).join('')}</div>
  </section>`;
}

export function resolveStoryCardAction(state, action, optionId = null) {
  if (action === 'dismiss-story' && state.pendingStory) return dispensarHistoria(state);
  if (action === 'resolve-story-card' && state.pendingBunkerEvent && optionId) return resolveWastelandEvent(state, optionId);
  return state;
}

export function renderPresidentialBriefing(state) {
  const briefing = state.pendingBriefing;
  if (!briefing) return '';
  const mandate = state.presidentialMandate ?? {};
  const month = Number(state.calendar?.month) || 1;
  const year = Number(state.calendar?.year) || 2026;
  return `<section class="presidential-briefing" role="dialog" aria-modal="true" aria-labelledby="briefing-title">
    <p class="story-classification">/// BRIEFING PRESIDENCIAL · MÊS ${month} · ${year} ///</p>
    <p class="briefing-mandate">MANDATO ${Number(mandate.term) || 1} · ${Number(mandate.monthsInOffice) || 0} MESES NO COMANDO</p>
    <h2 id="briefing-title">${escapeHtml(briefing.title)}</h2>
    <p class="briefing-subtitle">${escapeHtml(briefing.subtitle)}</p>
    <p class="story-typewriter briefing-description">${escapeHtml(briefing.description)}</p>
    <div class="briefing-options">${briefing.options.map((option) => `<button type="button" class="briefing-option" data-action="presidential-briefing" data-option="${escapeHtml(option.id)}"><strong>${escapeHtml(option.label)}</strong><span>${escapeHtml(option.detail)}</span></button>`).join('')}</div>
  </section>`;
}

// Capitulo X: a Porta (escolha do final) e o epilogo com a galeria de finais descobertos.
export function doorView(state, trophies = createTrophies()) {
  // Com a cidade em andamento a porta já foi cruzada: so o resultado final volta a cobrir a tela.
  if (state.city) return state.city.result ? cityEpilogueView(state) : '';
  if (state.ending) return epilogueView(state, trophies);
  if (state.pendingLaydDiscovery) return laydDiscoveryView(state);
  if (!isDoorOpen(state) || !state.door_prompt) return '';
  const forced = getForcedEnding(state);
  const leader = getLeaderName(state);
  const intro = forced
    ? `Os sensores confirmam: o ar lá fora voltou a ser respirável. Mas, antes que ${leader} desse qualquer ordem, a assembleia dos moradores já tinha se reunido no refeitório. Lia Moraes pediu silêncio e olhou para você.`
    : `${Number(state.wasteland_turn) || 0} meses depois da bomba, os sensores da superfície acendem em verde: o ar voltou a ser respirável. A colônia inteira se reúne diante da porta do Vault. Helena guarda a chave de latão. Tomé segura a sua mão. Todos esperam a última ordem de ${leader}.`;
  const choices = forced
    ? `<button type="button" class="door-choice is-forced" data-action="choose-ending" data-ending="${forced.id}"><span class="door-choice-icon">${forced.icon}</span><strong>[ OUVIR A ASSEMBLEIA ]</strong><small>A lealdade da colônia caiu demais. Ela decide por você.</small></button>`
    : getEndingOptions(state).map((option) => `<button type="button" class="door-choice${option.secret ? ' is-secret' : ''}" data-action="choose-ending" data-ending="${option.id}" ${option.available ? '' : 'disabled'}><span class="door-choice-icon">${option.icon}</span><strong>${escapeHtml(option.choice)}</strong><small>${option.available ? (option.secret ? 'Um caminho que só existe para quem nunca sujou as mãos.' : escapeHtml(option.title)) : `🔒 ${escapeHtml(option.requirement)}`}</small></button>`).join('');
  return `<section class="door-dialog" role="dialog" aria-modal="true" aria-labelledby="door-title"><p class="story-classification">/// CAPÍTULO X · ANO ${Math.floor((Number(state.wasteland_turn) || 0) / 12)} PÓS-BOMBA ///</p><h2 id="door-title">A PORTA</h2><p class="door-intro">${escapeHtml(intro)}</p><div class="door-choices">${choices}</div><div class="action-row"><button type="button" class="quiet-action" data-action="door-later">[ AINDA NÃO — CONTINUAR NO VAULT ]</button></div></section>`;
}

function epilogueView(state, trophies) {
  const ending = ENDINGS[state.ending.id];
  const found = new Set(createTrophies(trophies).endings);
  const gallery = Object.values(ENDINGS).map((item) => `<span class="ending-trophy${found.has(item.id) ? ' is-found' : ''}" title="${found.has(item.id) ? escapeHtml(item.title) : '???'}">${found.has(item.id) ? item.icon : '?'}</span>`).join('');
  const population = (state.inhabitants ?? []).length;
  return `<section class="door-dialog epilogue" role="dialog" aria-modal="true" aria-labelledby="ending-title"><p class="story-classification">/// FIM · ${Math.floor((Number(state.ending.month) || 0) / 12)} ANOS NO VAULT · ${population} SOBREVIVENTES ///</p><div class="ending-icon" aria-hidden="true">${ending.icon}</div><h2 id="ending-title">${escapeHtml(ending.title.toUpperCase())}</h2><p class="story-typewriter ending-story">${escapeHtml(getEndingStory(state, ending.id))}</p><blockquote class="ending-epigraph">“${escapeHtml(ending.epigraph)}”</blockquote><p class="ending-gallery-label">FINAIS DESCOBERTOS · ${found.size}/${Object.keys(ENDINGS).length}</p><div class="ending-gallery">${gallery}</div><div class="action-row">${CITY_MODE_ENABLED && CITY_ORIGINS[ending.id] ? '<button type="button" class="wasteland-command-button" data-action="start-city">[ RECONSTRUIR O MUNDO ]</button>' : ''}<button type="button" class="${CITY_ORIGINS[ending.id] ? 'quiet-action' : 'wasteland-command-button'}" data-action="ending-new-game">[ NOVA PARTIDA ]</button></div>${modeSwitchRow(state)}</section>`;
}

// História de abertura em cenas; sem indice, mostra a ultima (o alerta de comando).
export function renderWastelandCinematic(state, { scene } = {}) {
  if (!state.is_wasteland || !state.wasteland_cinematic_ready) return '';
  const scenes = getIntroScenes(state);
  const index = Math.max(0, Math.min(scenes.length - 1, Number.isInteger(scene) ? scene : scenes.length - 1));
  const current = scenes[index];
  const progress = scenes.map((_, dot) => `<span class="intro-dot${dot === index ? ' is-active' : dot < index ? ' is-done' : ''}"></span>`).join('');
  const actions = current.final
    ? '<button type="button" class="wasteland-command-button" data-action="dismiss-wasteland-cinematic">[ ASSUMIR COMANDO DO VAULT ]</button>'
    : `<button type="button" class="wasteland-command-button" data-action="intro-next" autofocus>[ CONTINUAR &gt; ]</button><button type="button" class="intro-skip" data-action="intro-skip">[ PULAR HISTÓRIA ]</button>`;
  return `<section class="wasteland-cinematic-card intro-scene" role="dialog" aria-modal="true" aria-labelledby="wasteland-cinematic-title" data-intro-scene="${index}">
    <div class="radiation-symbol" aria-hidden="true">${current.icon}</div>
    <p id="wasteland-cinematic-title" class="wasteland-cinematic-label">${current.final ? escapeHtml(current.title) : `/// CAPÍTULO ${index + 1} DE ${scenes.length - 1} · ${escapeHtml(current.title)} ///`}</p>
    <pre class="wasteland-cinematic-text">${escapeHtml(current.text)}</pre>
    <div class="intro-progress" aria-label="Cena ${index + 1} de ${scenes.length}">${progress}</div>
    <div class="intro-actions">${actions}</div>
  </section>`;
}

export function triggerNuclearFallout({ onThemeChange, onComplete } = {}) {
  if (typeof document === 'undefined' || !document.body) return false;
  document.getElementById('flash-nuclear')?.remove();
  const flash = document.createElement('div');
  flash.id = 'flash-nuclear';
  flash.setAttribute('aria-hidden', 'true');
  document.body.appendChild(flash);
  void flash.offsetWidth;
  document.body.classList.add('theme-wasteland', 'wasteland-mode');
  onThemeChange?.();
  requestAnimationFrame(() => flash.classList.add('flash-nuclear--fade'));
  window.setTimeout(() => {
    flash.remove();
    onComplete?.();
  }, 4000);
  return true;
}

export function mountDashboard(root) {
  if (!root) {
    throw new Error('Elemento raiz do dashboard não encontrado.');
  }
  const localCityPreview = CITY_MODE_ENABLED && typeof window !== 'undefined'
    && ['localhost', '127.0.0.1'].includes(window.location.hostname)
    && new URLSearchParams(window.location.search).get('preview') === 'city';
  const createLocalCityPreview = () => {
    const wastelandState = transicionarParaWasteland({
      ...createGameState(),
      scrap: 8_000,
      oil: 300,
    }, 'city-preview');
    const cityState = startCity({
      ...wastelandState,
      presidentClass: 'worker',
      ending: { id: 'republic', month: 36 },
      president_selection_pending: false,
      wasteland_cinematic_pending: false,
      wasteland_cinematic_ready: false,
    });
    return { ...cityState, city: { ...cityState.city, speed: 1 } };
  };
  let state = localCityPreview ? createLocalCityPreview() : loadState();
  let savedBeforeOnline = null;
  // Imagens do Vault: no War nao entram na tela de abertura; chegam em segundo plano, ao abrir MODOS ou ao trocar de modo.
  const assetPrefetch = createAssetPrefetcher(Object.values(DEFAULT_ASSETS));
  // Comeca alguns segundos depois que o jogador chega ao menu (ou entra direto na partida), nunca durante a abertura.
  const prefetchSoon = () => window.setTimeout(() => assetPrefetch.start(), 4000);
  const modeIntro = mountModeIntro({ isOff: () => !modeIntroEnabled(readUiPrefs()), setOff: (off) => writeUiPref(MODE_INTRO_OFF_PREF, off) });
  let onlineSession = null;
  let onlineGeneration = 0;
  const invitedRoom = getRoomFromUrl();
  let onlineInfo = invitedRoom ? { status: 'invite', roomId: invitedRoom, members: [], host: false } : null;
  if (invitedRoom) { savedBeforeOnline = state; state = createGameState('bra', state.playerProfile); }
  const bots = createBotRunner({ getState: () => state, commit: (next) => commit(next),
    isPaused: () => titleOpen || Boolean(onlineInfo) || document.hidden || !isWarPhase(state) });
  let warClockLast = Date.now();
  let warRollSkip = null;
  const warClock = window.setInterval(() => {
    const now = Date.now();
    const elapsed = Math.min(now - warClockLast, 10 * 60_000);
    warClockLast = now;
    const mode = state.missionMode;
    if (!mode?.active || mode.finished || mode.handoffRequired || !mode.turnDeadline) return;
    // O tempo nao corre com o menu aberto, a aba escondida ou a sala online pausada: o prazo e adiado.
    const paused = onlineInfo ? Boolean(onlineInfo.host && onlineInfo.paused) : (titleOpen || document.hidden);
    if (paused) { state = extendMissionDeadline(state, elapsed); return; }
    const remaining = Math.max(0, mode.turnDeadline - Date.now());
    const display = root.querySelector('.war-turn-clock');
    if (display) {
      display.textContent = `TEMPO: ${Math.ceil(remaining / 1000)}s`;
      display.classList.toggle('is-urgent', remaining <= 10_000);
    }
    if (remaining > 0) return;
    if (onlineInfo) {
      if (onlineInfo.host && onlineInfo.status === 'connected' && !onlineInfo.paused) onlineSession?.command('end-turn');
      return;
    }
    commit(expireMissionTurn(state));
  }, 250);
  window.addEventListener('pagehide', () => window.clearInterval(warClock), { once: true });
  document.addEventListener('visibilitychange', () => bots.sync());
  window.addEventListener('pagehide', () => { bots.stop(); onlineSession?.close(); });

  function leaveOnline() {
    onlineGeneration += 1;
    onlineSession?.close(); onlineSession = null; onlineInfo = null;
    if (savedBeforeOnline) state = savedBeforeOnline;
    savedBeforeOnline = null;
    history.replaceState(null, '', location.pathname + location.search);
  }
  async function enterOnline(roomId) {
    const name = root.querySelector('[data-war-online-name]')?.value.trim() || onlineInfo?.name || state.playerProfile?.name || 'Jogador';
    const generation = ++onlineGeneration;
    onlineSession?.close(); onlineSession = null;
    savedBeforeOnline ??= state;
    state = createGameState('bra', state.playerProfile);
    mapUi = { ...mapUi, missionVisible: false, selected: null };
    onlineInfo = { status: 'connecting', roomId, name, members: [], host: !roomId };
    render();
    try {
      const session = await connectWarRoom({ roomId, name, state, onUpdate(info, snapshot) {
        if (generation !== onlineGeneration) return;
        onlineInfo = { ...info, name };
        if (snapshot) state = applyWarSnapshot(state, snapshot);
        render();
      } });
      if (generation !== onlineGeneration) session.close();
      else onlineSession = session;
    } catch (error) {
      if (generation !== onlineGeneration) return;
      onlineInfo = { ...onlineInfo, status: 'error', error: error.message };
      render();
    }
  }
  const persistState = (nextState) => localCityPreview || onlineInfo ? '' : saveState(nextState);
  // A interface principal é recriada por estado. Traduzimos somente os blocos
  // que acabaram de ser renderizados; observar o body inteiro fazia cada troca
  // de texto disparar outra varredura completa e deixava o modo Presidente lento.
  const localizeDocument = () => {
    if (typeof document === 'undefined' || !document.body) return;
    const language = getUiLanguage(state);
    // O catálogo já nasce em português. Evite varrer o DOM inteiro no idioma
    // padrão a cada mês, clique ou atualização de modal.
    if (language === 'pt-BR') return;
    translateDom(root, language);
    document.body.querySelectorAll('[role="presentation"]').forEach((modal) => translateDom(modal, language));
  };
  let activeTab = 'overview';
  let storageNotice = '';
  let diplomacyQuery = '';
  let militaryUi = { folds: (readUiPrefs().militaryFolds && typeof readUiPrefs().militaryFolds === 'object') ? readUiPrefs().militaryFolds : {} };
  let missionUi = { preview: null };
  // Todo painel da area de conteudo ganha um botao de minimizar; o estado fica nas preferencias, por aba e titulo.
  const panelFoldKey = (panel) => `${activeTab}:${panel.querySelector('h2')?.textContent?.trim() ?? ''}`;
  const readPanelFolds = () => { const value = readUiPrefs().panelFolds; return value && typeof value === 'object' ? value : {}; };
  function enhancePanelFolds() {
    const area = root.querySelector('.content-area');
    if (!area) return;
    const folds = readPanelFolds();
    for (const panel of area.querySelectorAll('section.panel')) {
      if (panel.querySelector('.panel-toggle, .panel-fold-btn') || panel.classList.contains('branch-block') || !panel.querySelector('h2')) continue;
      const key = panelFoldKey(panel);
      const folded = folds[key] === true;
      panel.classList.toggle('is-folded', folded);
      panel.dataset.foldKey = key;
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'quiet-action panel-fold-btn';
      button.dataset.action = 'panel-fold';
      button.setAttribute('aria-expanded', String(!folded));
      button.textContent = folded ? '[ + ]' : '[ − ]';
      button.title = folded ? 'Expandir' : 'Minimizar';
      const heading = panel.querySelector(':scope > .panel-heading');
      if (heading) heading.appendChild(button);
      else { const bar = document.createElement('div'); bar.className = 'panel-toggle-bar'; bar.appendChild(button); panel.insertBefore(bar, panel.firstChild); }
    }
  }
  let mapUi = { selected: null, filter: 'all', region: 'world', identityCollapsed: readUiPrefs().identityCollapsed === true, strategicCollapsed: readUiPrefs().strategicCollapsed === true, resource: null };
  const treatyModal = document.getElementById('modal-tratado');
  const crisisModal = document.getElementById('modal-crise');
  const unModal = document.getElementById('modal-onu');
  const softPowerModal = document.getElementById('modal-soft-power');
  const nukeModal = document.getElementById('modal-nuke');
  const nukeTarget = document.getElementById('nuke-target');
  const nukeCode = document.getElementById('nuke-code');
  const nukeFeedback = document.getElementById('nuke-feedback');
  const congressModal = document.getElementById('modal-congresso');
  const constitutionModal = document.getElementById('modal-constituicao');
  const deadHandModal = document.getElementById('modal-dead-hand');
  const escapeModal = document.getElementById('modal-fuga');
  const dilemmaModal = document.getElementById('modal-dilema-final');
  const interrogationModal = document.getElementById('modal-interrogatorio');
  const storyModal = document.getElementById('modal-historia');
  const briefingModal = document.getElementById('modal-briefing');
  const allianceModal = document.getElementById('modal-alianca');
  const hostileAlertModal = document.getElementById('modal-alerta-hostil');
  const governmentModal = document.getElementById('modal-auto-golpe');
  const wastelandCinematicModal = document.getElementById('modal-wasteland-cinematic');
  const bunkerGeneratorModal = document.getElementById('modal-bunker-gerador');
  const expeditionReportModal = document.getElementById('modal-expedition-report');
  const offlineReportModal = document.getElementById('modal-offline-report');
  const encyclopediaModal = document.getElementById('modal-enciclopedia');
  const doorModal = document.getElementById('modal-porta');
  const raidModal = document.getElementById('modal-ataque');
  const audio = createAudioEngine({ settings: (() => { try { return JSON.parse(localStorage.getItem(AUDIO_KEY) ?? '{}'); } catch { return {}; } })() });
  const soundControl = document.createElement('div');
  soundControl.className = 'sound-control';
  soundControl.innerHTML = soundControlView(audio.settings);
  document.body.append(soundControl);
  const saveAudio = (settings) => { try { localStorage.setItem(AUDIO_KEY, JSON.stringify(settings)); } catch { /* so nesta sessão */ } };
  soundControl.addEventListener('click', (event) => {
    if (!event.target.closest('[data-sound-toggle]')) return;
    const settings = audio.setSettings({ muted: !audio.settings.muted });
    saveAudio(settings);
    soundControl.innerHTML = soundControlView(settings);
  });
  soundControl.addEventListener('input', (event) => {
    if (!event.target.matches('[data-sound-volume]')) return;
    saveAudio(audio.setSettings({ volume: Number(event.target.value) / 100, muted: false }));
    const toggle = soundControl.querySelector('[data-sound-toggle]');
    if (toggle) { toggle.textContent = '🔊'; toggle.setAttribute('aria-pressed', 'false'); }
  });
  // Navegadores so liberam audio apos um gesto; cada clique de botão também faz o "tique" da interface.
  document.addEventListener('pointerdown', () => audio.unlock(), { capture: true });
  document.addEventListener('keydown', () => audio.unlock(), { capture: true });
  const mapView = (svg) => svg.getAttribute('viewBox').split(' ').map(Number);
  const applyMapView = (svg, x, y, w, h) => {
    const nx = Math.min(1000 - w, Math.max(0, x));
    const ny = Math.min(500 - h, Math.max(0, y));
    svg.setAttribute('viewBox', `${nx} ${ny} ${w} ${h}`);
    mapUi = { ...mapUi, cx: nx + w / 2, cy: ny + h / 2 };
  };
  let mapDrag = null;
  document.addEventListener('pointerdown', (event) => {
    const svg = event.target.closest?.('.world-map-svg');
    if (!svg || Number(svg.dataset.zoom) <= 1 || event.button !== 0) return;
    mapDrag = { svg, x: event.clientX, y: event.clientY, view: mapView(svg), moved: false };
  });
  document.addEventListener('pointermove', (event) => {
    if (!mapDrag) return;
    const dx = event.clientX - mapDrag.x;
    const dy = event.clientY - mapDrag.y;
    if (!mapDrag.moved && Math.hypot(dx, dy) < 5) return;
    mapDrag.moved = true;
    const rect = mapDrag.svg.getBoundingClientRect();
    const [x, y, w, h] = mapDrag.view;
    applyMapView(mapDrag.svg, x - (dx / rect.width) * w, y - (dy / rect.height) * h, w, h);
  });
  const endMapDrag = () => { if (mapDrag?.moved) { const blocked = (e) => { e.stopPropagation(); e.preventDefault(); }; document.addEventListener('click', blocked, { capture: true, once: true }); } mapDrag = null; };
  document.addEventListener('pointerup', endMapDrag);
  document.addEventListener('pointercancel', () => { mapDrag = null; });
  document.addEventListener('wheel', (event) => {
    const svg = event.target.closest?.('.world-map-svg');
    if (!svg || !event.ctrlKey) return;
    event.preventDefault();
    const current = Number(mapUi.zoom) || 1;
    const next = Math.min(8, Math.max(1, event.deltaY < 0 ? current * 1.25 : current / 1.25));
    if (next === current) return;
    mapUi = { ...mapUi, zoom: next, ...(next === 1 ? { cx: undefined, cy: undefined } : { cx: mapUi.cx, cy: mapUi.cy }) };
    render();
  }, { passive: false });
  document.addEventListener('click', (event) => {
    const button = event.target.closest('button');
    if (button && !button.disabled && !button.closest('.sound-control')) audio.play('click');
  }, { capture: true });
  let hadSave = (() => { try { return localStorage.getItem(STORAGE_KEY) !== null; } catch { return false; } })();
  let tutorial = (() => { try { return createTutorial(JSON.parse(localStorage.getItem(TUTORIAL_KEY) ?? '{}')); } catch { return createTutorial(); } })();
  const saveTutorial = () => { try { localStorage.setItem(TUTORIAL_KEY, JSON.stringify(tutorial)); } catch { /* so nesta sessão */ } };
  const tutorialCoach = document.createElement('aside');
  tutorialCoach.className = 'tutorial-coach';
  tutorialCoach.setAttribute('aria-live', 'polite');
  tutorialCoach.hidden = true;
  document.body.append(tutorialCoach);
  let titleOpen = !localCityPreview;
  // A capa pintada do Vault é a única tela de entrada. O menu só aparece
  // depois que os assets terminam de carregar e o jogador confirma a entrada.
  let titleView = localCityPreview ? 'main' : 'boot';
  let onboarding = (() => { try { return createOnboarding(JSON.parse(localStorage.getItem(ONBOARDING_KEY) ?? '{}')); } catch { return createOnboarding(); } })();
  const saveOnboarding = () => { try { localStorage.setItem(ONBOARDING_KEY, JSON.stringify(onboarding)); } catch { /* so nesta sessão */ } };
  if (!onboarding.profileDone && typeof navigator !== 'undefined') {
    const language = guessLanguage(navigator.language);
    if (language !== state.playerProfile?.language) {
      state = updatePlayerProfile(state, { language });
      persistState(state);
    }
  }
  let afterProfile = 'new';
  let storyIndex = 0;
  let storyReplay = false;
  let bootStarted = false;
  let bootReady = false;
  let coverFrame = null;
  const uiLanguage = () => state.playerProfile?.language ?? 'pt-BR';
  let titleAshFrame = null;
  const titleScreen = document.createElement('div');
  titleScreen.className = 'title-screen-host';
  document.body.append(titleScreen);

  function updateTutorial() {
    if (isWarPhase(state)) { tutorialCoach.hidden = true; return; }
    const synced = syncTutorial(tutorial, state);
    if (synced.done.length !== tutorial.done.length) { tutorial = synced; saveTutorial(); }
    const step = getTutorialStep(tutorial, state);
    const tip = step ? null : getContextTip(tutorial, state);
    const markup = tutorialCoachView(step, tip);
    const key = step ? `step:${step.id}` : tip ? `tip:${tip.id}` : '';
    let navigated = false;
    if (tutorialCoach.dataset.key !== key) {
      tutorialCoach.dataset.key = key;
      tutorialCoach.innerHTML = markup;
      if (key) audio.play('chime');
      // Cada passo do guia leva direto para a aba que ele explica.
      if (step?.tab && activeTab !== step.tab && !titleOpen) { activeTab = step.tab; navigated = true; }
    }
    tutorialCoach.hidden = titleOpen || !markup;
    if (navigated) render();
    document.querySelectorAll('.tab-button.tutorial-highlight').forEach((button) => button.classList.remove('tutorial-highlight'));
    if (step?.tab && !titleOpen) document.querySelector(`.tab-button[data-tab="${step.tab}"]`)?.classList.add('tutorial-highlight');
  }

  tutorialCoach.addEventListener('click', (event) => {
    const goto = event.target.closest('[data-tutorial-tab]');
    if (goto) { activeTab = goto.dataset.tutorialTab; render(); return; }
    const ack = event.target.closest('[data-tutorial-ack]');
    const tip = event.target.closest('[data-tutorial-tip]');
    if (ack) tutorial = completeTutorialStep(tutorial, ack.dataset.tutorialAck);
    else if (tip) tutorial = markTipSeen(tutorial, tip.dataset.tutorialTip);
    else if (event.target.closest('[data-tutorial-skip]')) tutorial = setTutorialEnabled(tutorial, false);
    else return;
    saveTutorial();
    updateTutorial();
    // Terminado o guia, o briefing que esperava aparece.
    if (state.pendingBriefing && !getTutorialStep(tutorial, state)) render();
  });

  // Cinzas caindo atras do logo; o laco para quando a tela de titulo fecha.
  function animateTitleAsh() {
    const canvas = titleScreen.querySelector('.title-ash');
    if (!canvas || typeof requestAnimationFrame !== 'function') return;
    if (titleAshFrame !== null) cancelAnimationFrame(titleAshFrame);
    const ctx = canvas.getContext('2d');
    const flakes = Array.from({ length: 90 }, () => ({ x: Math.random(), y: Math.random(), size: 1 + Math.random() * 2.5, speed: .02 + Math.random() * .05, drift: Math.random() * Math.PI * 2 }));
    let last = null;
    const frame = (time) => {
      if (!titleOpen || !canvas.isConnected) { titleAshFrame = null; return; }
      const step = last === null ? 0 : Math.min(.05, (time - last) / 1000);
      last = time;
      canvas.width = canvas.clientWidth;
      canvas.height = canvas.clientHeight;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const flake of flakes) {
        flake.y += flake.speed * step;
        flake.x += Math.sin(time / 1700 + flake.drift) * .004 * step;
        if (flake.y > 1.02) { flake.y = -.02; flake.x = Math.random(); }
        ctx.fillStyle = `rgba(255, ${170 + Math.round(flake.size * 20)}, 90, ${.25 + flake.size * .15})`;
        ctx.fillRect(flake.x * canvas.width, flake.y * canvas.height, flake.size, flake.size);
      }
      titleAshFrame = requestAnimationFrame(frame);
    };
    titleAshFrame = requestAnimationFrame(frame);
  }

  function renderTitle() {
    titleScreen.hidden = !titleOpen;
    tutorialCoach.hidden = true;
    if (!titleOpen) { titleScreen.innerHTML = ''; return; }
    const viewChanged = titleScreen.dataset.view !== titleView;
    titleScreen.dataset.view = titleView;
    const language = uiLanguage();
    const settings = audio.settings ?? {};
    if (titleView === 'boot') {
      if (viewChanged) titleScreen.innerHTML = bootScreenView({ language, tip: getBootTips(language)[0], progress: 0, ready: bootReady });
      if (!bootStarted) startBoot();
      if (viewChanged) animateCover();
    } else if (titleView === 'profile') {
      titleScreen.innerHTML = profileOnboardingView({ language, name: state.playerProfile?.name ?? '', volume: settings.volume ?? .7, muted: Boolean(settings.muted),
        tutorialEnabled: tutorial.enabled, backAction: afterProfile === 'continue' ? '' : 'main' });
    } else if (titleView === 'story') {
      const scenes = getStoryScenes(language, state.playerProfile?.name);
      titleScreen.innerHTML = storyOnboardingView({ language, scene: scenes[Math.min(storyIndex, scenes.length - 1)], replay: storyReplay });
    } else if (titleView === 'modes') assetPrefetch.start();
    if (!['boot', 'profile', 'story'].includes(titleView)) titleScreen.innerHTML = titleScreenView({ view: titleView, hasSave: hadSave, audio: audio.settings, tutorialEnabled: tutorial.enabled, currentMode: getGameMode(state), savedModes: savedModeIds(readSlots()) });
    titleScreen.querySelector('[autofocus]')?.focus();
    if (viewChanged || titleAshFrame === null) animateTitleAsh();
    audio.setMood('vault_night');
  }

  function closeTitle() {
    titleOpen = false;
    prefetchSoon();
    updateLevelTab();
    renderTitle();
    syncAudioMood();
    updateTutorial();
    root.querySelector('button, canvas')?.focus();
    bots.sync();
  }

  function animateCover() {
    const canvas = titleScreen.querySelector('.cover-art');
    if (!canvas || typeof requestAnimationFrame !== 'function') return;
    if (coverFrame !== null) cancelAnimationFrame(coverFrame);
    const ctx = canvas.getContext('2d');
    const frame = (time) => {
      if (!titleOpen || titleView !== 'boot' || !canvas.isConnected) { coverFrame = null; return; }
      const width = Math.min(1280, canvas.clientWidth || 960);
      const height = Math.round(width * (canvas.clientHeight || 600) / (canvas.clientWidth || 960));
      if (canvas.width !== width) canvas.width = width;
      if (canvas.height !== height) canvas.height = height;
      drawCoverArt(ctx, width, height, time);
      coverFrame = requestAnimationFrame(frame);
    };
    coverFrame = requestAnimationFrame(frame);
  }

  function startBoot() {
    bootStarted = true;
    const language = uiLanguage();
    const tips = getBootTips(language);
    // No War a abertura espera so a capa; Vault e Cidade precisam das imagens do abrigo ja na abertura.
    const urls = getGameMode(state) === 'presidency' ? [DEFAULT_ASSETS.cover_art] : Object.values(DEFAULT_ASSETS);
    let loaded = 0;
    const started = performance.now();
    const settle = () => { loaded += 1; };
    if (typeof Image === 'function') {
      for (const url of urls) {
        const image = new Image();
        image.onload = settle;
        image.onerror = settle;
        image.src = url;
      }
    } else loaded = urls.length;
    const tick = () => {
      const bar = titleScreen.querySelector('[data-boot-fill]');
      if (titleView !== 'boot') return;
      const elapsed = performance.now() - started;
      const real = urls.length ? loaded / urls.length : 1;
      const progress = Math.min(real, elapsed / MIN_BOOT_MS);
      const percent = Math.round(progress * 100);
      if (bar) bar.style.width = percent + '%';
      const label = titleScreen.querySelector('[data-boot-label]');
      const number = titleScreen.querySelector('[data-boot-percent]');
      const tip = titleScreen.querySelector('[data-boot-tip]');
      if (number) number.textContent = percent + '%';
      if (tip) tip.textContent = tips[Math.floor(elapsed / 1400) % tips.length];
      if (progress >= 1) {
        bootReady = true;
        if (label) label.textContent = onboardingText(language, 'ready');
        titleScreen.querySelector('.title-boot')?.setAttribute('data-boot-ready', '1');
        return;
      }
      window.setTimeout(tick, 60);
    };
    tick();
  }

  function leaveBoot() {
    if (titleView !== 'boot' || !bootReady) return;
    if (onlineInfo?.status === 'invite') { closeTitle(); return; }
    titleView = 'main';
    renderTitle();
    prefetchSoon();
  }

  function startNewGame() {
    if (onlineInfo) leaveOnline();
    tutorial = { ...restartTutorial(), enabled: tutorial.enabled };
    saveTutorial();
    activeTab = 'overview';
    falloutCinematicStarted = false;
    introScene = 0;
    commit(createGameState('bra', state.playerProfile));
    closeTitle();
  }

  function showStoryOrStart() {
    if (isWarPhase(state)) { startNewGame(); return; }
    if (onboarding.skipStory) { startNewGame(); return; }
    storyIndex = 0;
    storyReplay = false;
    titleView = 'story';
    renderTitle();
  }

  function finishStory() {
    if (storyReplay) { titleView = 'main'; renderTitle(); return; }
    startNewGame();
  }

  titleScreen.addEventListener('click', (event) => {
    if (titleView === 'boot') { leaveBoot(); return; }
    const switchButton = event.target.closest('[data-title-switch]');
    if (switchButton) {
      const { titleSwitch: targetMode, fresh } = switchButton.dataset;
      closeTitle();
      doSwitchMode(targetMode, false, fresh === '1');
      return;
    }
    const action = event.target.closest('[data-title-action]')?.dataset.titleAction;
    if (!action) return;
    if (action === 'continue') {
      if (!onboarding.profileDone) { afterProfile = 'continue'; titleView = 'profile'; renderTitle(); return; }
      closeTitle();
      return;
    }
    if (action === 'new-game') {
      afterProfile = 'new';
      if (!onboarding.profileDone) { titleView = 'profile'; renderTitle(); return; }
      showStoryOrStart();
      return;
    }
    if (action === 'profile-continue') {
      const name = titleScreen.querySelector('[data-onb-name]')?.value ?? '';
      commit(updatePlayerProfile(state, { name }));
      onboarding = { ...onboarding, profileDone: true };
      saveOnboarding();
      if (afterProfile === 'continue') closeTitle(); else showStoryOrStart();
      return;
    }
    if (action === 'story-replay') { storyIndex = 0; storyReplay = true; titleView = 'story'; renderTitle(); return; }
    if (action === 'story-next') { storyIndex += 1; renderTitle(); return; }
    if (action === 'story-skip' || action === 'story-start') { finishStory(); return; }
    if (action === 'restart-tutorial') {
      tutorial = restartTutorial();
      saveTutorial();
      renderTitle();
      const status = titleScreen.querySelector('[data-title-status]');
      if (status) status.textContent = '> Tutorial reiniciado. Ele volta na próxima vez que você jogar.';
      return;
    }
    if (action === 'fullscreen') {
      const page = document.documentElement;
      if (document.fullscreenElement) void document.exitFullscreen?.();
      else void page.requestFullscreen?.().catch(() => {});
      return;
    }
    titleView = action;
    renderTitle();
  });

  titleScreen.addEventListener('input', (event) => {
    if (event.target.matches('[data-title-volume]')) {
      const settings = audio.setSettings({ volume: Number(event.target.value) / 100, muted: false });
      saveAudio(settings);
      soundControl.innerHTML = soundControlView(settings);
      const mute = titleScreen.querySelector('[data-title-mute]');
      if (mute) mute.checked = false;
    }
  });

  titleScreen.addEventListener('change', (event) => {
    if (event.target.matches('[data-onb-language]')) {
      const name = titleScreen.querySelector('[data-onb-name]')?.value ?? '';
      commit(updatePlayerProfile(state, { name, language: event.target.value }));
      renderTitle();
      return;
    }
    if (event.target.matches('[data-onb-never]')) {
      onboarding = { ...onboarding, skipStory: event.target.checked };
      saveOnboarding();
      return;
    }
    if (event.target.matches('[data-title-mute]')) {
      const settings = audio.setSettings({ muted: event.target.checked });
      saveAudio(settings);
      soundControl.innerHTML = soundControlView(settings);
    }
    if (event.target.matches('[data-title-tutorial]')) {
      tutorial = setTutorialEnabled(tutorial, event.target.checked);
      saveTutorial();
    }
  });

  document.addEventListener('keydown', (event) => {
    if (titleOpen && titleView === 'boot') {
      if (!['Shift', 'Control', 'Alt', 'Meta', 'Tab'].includes(event.key)) leaveBoot();
      return;
    }
    if (titleOpen && titleView === 'story' && event.key === 'Escape') { finishStory(); return; }
    if (titleOpen && ['options', 'credits', 'confirm-new', 'modes'].includes(titleView) && event.key === 'Escape') {
      titleView = 'main';
      renderTitle();
    }
  });

  const levelsModal = document.getElementById('modal-niveis');
  let levelsMode = null;

  // Aba do topo com o nivel; o painel da trilha so e refeito quando o nivel muda, mantendo a rolagem.
  function updateLevelTab() {
    if (isWarPhase(state)) return;
    const slot = root.querySelector('[data-level-tab]');
    if (slot) slot.innerHTML = levelTabView(state);
    const panel = levelsModal?.querySelector('[data-levels-panel]');
    if (panel && !levelsModal.hidden && Number(panel.dataset.level) !== getLevel(state)) renderLevelsPanel();
  }

  function renderLevelsPanel({ scrollToCurrent = false } = {}) {
    if (!levelsModal) return;
    const scroll = levelsModal.querySelector('[data-levels-panel]')?.scrollTop ?? 0;
    levelsModal.innerHTML = levelTrackView(state, levelsMode ?? undefined);
    const panel = levelsModal.querySelector('[data-levels-panel]');
    if (!panel) return;
    if (scrollToCurrent) levelsModal.querySelector('.is-current')?.scrollIntoView({ block: 'center' });
    else panel.scrollTop = scroll;
  }

  function openLevels() {
    if (!levelsModal) return;
    levelsMode = getGameMode(state);
    levelsModal.hidden = false;
    renderLevelsPanel({ scrollToCurrent: true });
    bunkerController?.pause();
  }

  function closeLevels() {
    if (!levelsModal || levelsModal.hidden) return;
    levelsModal.hidden = true;
    levelsModal.innerHTML = '';
    if (![bunkerGeneratorModal, wastelandCinematicModal, doorModal, raidModal].some((modal) => modal && !modal.hidden)) bunkerController?.resume();
  }

  levelsModal?.addEventListener('click', (event) => {
    const modeButton = event.target.closest('[data-level-mode]');
    if (modeButton) { levelsMode = modeButton.dataset.levelMode; renderLevelsPanel(); return; }
    if (event.target === levelsModal || event.target.closest('[data-action="close-levels"]')) closeLevels();
  });
  document.addEventListener('keydown', (event) => { if (event.key === 'Escape') closeLevels(); });

  function announceLevels(previous, next) {
    const entries = getNewLevelEntries(previous, next);
    entries.forEach((entry) => showLevelToast(codexToastStack, entry, getUiLanguage(next)));
    if (entries.length) audio.play(entries.some((entry) => entry.tier !== 'normal') ? 'reward' : 'chime');
  }

  function syncAudioMood() {
    if (titleOpen) return;
    audio.setMood(getMusicMood(state));
    audio.setStorm(isStormWeather(state));
  }
  let achievementStore = (() => { try { return createAchievementStore(JSON.parse(localStorage.getItem(ACHIEVEMENTS_KEY) ?? '{}')); } catch { return createAchievementStore(); } })();
  let trophies = (() => { try { return createTrophies(JSON.parse(localStorage.getItem(TROPHIES_KEY) ?? '{}')); } catch { return createTrophies(); } })();
  const codexToastStack = document.querySelector('.codex-toast-stack');
  let encyclopedia = loadEncyclopedia();
  const entitlements = loadEntitlements();
  let skinTrial = null;
  let skinTrialTimer = null;
  const congressLawTitle = document.getElementById('congresso-lei-titulo');
  const congressLawDescription = document.getElementById('congresso-lei-descricao');
  let pendingCongressLawId = null;
  let pendingNukeTargetId = null;
  let falloutCinematicStarted = false;
  let bunkerController = null;
  let cityController = null;
  let bunkerBuildMode = false;
  let bunkerBuildType = 'dormitory';
  let locationRequestPending = false;
  let activeShelterRoom = null;
  let presidentSelectionMenu = null;
  let introScene = 0;
  let dialogueTimer = null;
  let dialogueTextComplete = false;
  let dialogueFullText = '';
  let dialogueCharactersRendered = 0;

  function openShelterRoom(room, { requestLocation = true } = {}) {
    if (!room || !bunkerGeneratorModal) return;
    activeShelterRoom = room;
    const isGenerator = room.type === 'generator';
    const description = {
      vault: 'Porta blindada e centro de comando dos sobreviventes.',
      elevator: 'Ligação vertical entre os andares habitados.',
      dormitory: 'Leitos modulares. Capacidade de abrigo ampliada.',
      generator: room.operational ? 'Unidade energética operacional.' : 'Unidade energética aguardando manutenção.',
      greenhouse: 'Cultivo hidropônico para sustentar o Vault.',
      laboratory: 'Centro de pesquisa científica. Produz Ciência conforme o nível e os especialistas alocados.',
      life_support: 'Unidade de ventilação e refrigeração. Produz oxigênio e consome energia para manter os setores habitáveis.',
      arsenal: 'Produz 1 arma por nível a cada mês. Equipamento para a defesa do Vault.',
      medical: 'Produz 2 curativos por nível e melhora o crescimento da população.',
      radio: 'Transmite sinais para atrair 3 sobreviventes por nível a cada mês.',
      office: 'Coordena operações e gera 5 sucatas por nível a cada mês.',
      detention: 'Cela reforçada para conter habitantes em rebelião. Dissidentes presos deixam de sabotar o Vault.',
      presidential_suite: 'Alojamento do comandante. O guarda-roupa permite adquirir e equipar vestimentas cosméticas.',
      radiation_clinic: 'Mesa de exame forrada de chumbo, contador Geiger e geladeira de vacinas. Leve Layd até aqui para aplicar as doses.',
    }[room.type];
    bunkerGeneratorModal.innerHTML = `<section class="bunker-dialog" role="dialog" aria-modal="true" aria-labelledby="bunker-room-title"><p class="eyebrow">/// GESTÃO DO VAULT ///</p>${renderRoomManagement(state, room)}<pre>&gt; ANDAR ${room.floor + 1} / SETOR ${room.column}
&gt; ${description}</pre>${room.type === 'vault' ? expeditionLogisticsView(state) : ''}${isGenerator ? generatorFuelView(state) : ''}${room.type === 'radio' ? oilTradeView(state) : ''}${room.type === 'radiation_clinic' ? laydCareView(state, true) : room.type === 'presidential_suite' ? laydCareView(state, false) : ''}<div class="action-row">${room.type === 'presidential_suite' ? '<button type="button" class="primary-action" data-action="open-wardrobe">[ ABRIR GUARDA-ROUPA ]</button>' : ''}${isGenerator && !room.operational ? `<button type="button" class="primary-action" data-action="repair-generator" data-floor="${room.floor}" data-column="${room.column}" ${state.scrap >= 25 ? '' : 'disabled'}>[ REPARAR: 25 SUCATAS ]</button>` : ''}${room.type === 'arsenal' ? `<button type="button" class="primary-action" data-action="equip-guard" ${state.shelter_supplies?.weapons > 0 ? '' : 'disabled'}>[ EQUIPAR GUARDA: 1 ARMA ]</button>` : ''}${room.type === 'medical' ? `<button type="button" class="primary-action" data-action="treat-radiation" ${state.shelter_supplies?.medkits > 0 ? '' : 'disabled'}>[ TRATAR RADIAÇÃO: 1 CURATIVO ]</button>` : ''}${room.type === 'radio' ? `<button type="button" class="primary-action" data-action="broadcast-radio" ${state.scrap >= 10 ? '' : 'disabled'}>[ TRANSMITIR SINAL: 10 SUCATAS ]</button>` : ''}${room.type === 'office' ? (state.geopolitics?.contacts ?? []).map((contact) => `<button type="button" class="quiet-action" data-action="vault-scout" data-contact="${escapeHtml(contact.id)}" ${state.scrap >= 25 ? '' : 'disabled'}>[ BATEDORES: ${escapeHtml(contact.name)} ]</button>`).join('') : ''}<button type="button" class="quiet-action" data-action="close-bunker-modal">[ VOLTAR AO VAULT ]</button></div></section>`;
    bunkerGeneratorModal.hidden = false;
    bunkerController?.pause();
    if (requestLocation && room.type === 'vault' && !state.expeditionLocation && !locationRequestPending) {
      locationRequestPending = true;
      void resolveExpeditionLocation().then((location) => {
        state = { ...state, expeditionLocation: location };
        storageNotice = persistState(state);
        if (activeShelterRoom?.type === 'vault' && !bunkerGeneratorModal.hidden) {
          openShelterRoom(activeShelterRoom, { requestLocation: false });
        }
      }).finally(() => { locationRequestPending = false; });
    }
  }

  let oilFeedback = null;
  let oilPanelSlot = null;
  let oilPanelTimer = null;
  let oilPreviewFrame = null;

  function animateOilPreview() {
    if (typeof requestAnimationFrame !== 'function' || oilPreviewFrame !== null) return;
    const frame = (time) => {
      const canvas = bunkerGeneratorModal.hidden ? null : bunkerGeneratorModal.querySelector('[data-oil-preview]');
      if (!canvas) { oilPreviewFrame = null; return; }
      const status = getDerrickStatus(normalizeOilField(state.oil_derricks)[oilPanelSlot]);
      drawOilDerrickPreview(canvas.getContext('2d'), { level: Number(canvas.dataset.oilPreview), time, width: canvas.width, height: canvas.height,
        pumping: Boolean(status && !status.upgrading && !status.full), scenery: scenery() });
      oilPreviewFrame = requestAnimationFrame(frame);
    };
    oilPreviewFrame = requestAnimationFrame(frame);
  }

  let fortPanelOpen = false;
  // Arte do forte e sprite dos guardas: o mesmo conjunto aparece na superfície,
  // na prévia de gestão e no relatório de batalha.
  // Criadas na primeira vez que alguem pede (so no Vault), nao ao abrir o jogo.
  const makeImage = (src) => (typeof Image === 'function' ? Object.assign(new Image(), { src }) : null);
  let soldierSheet = null;
  let fortSheet = null;
  let sceneryImages = null;
  const soldierImage = () => { soldierSheet ??= makeImage(DEFAULT_ASSETS.npc_walk_sheet); return soldierSheet?.complete && soldierSheet.naturalWidth ? soldierSheet : null; };
  const fortImage = () => { fortSheet ??= makeImage(DEFAULT_ASSETS.surface_fort); return fortSheet?.complete && fortSheet.naturalWidth ? fortSheet : null; };
  const scenery = () => {
    if (typeof Image !== 'function') return null;
    sceneryImages ??= { sky: makeImage(DEFAULT_ASSETS.bg_sky), mountains: makeImage(DEFAULT_ASSETS.bg_mountains), ground: makeImage(DEFAULT_ASSETS.fg_wasteland) };
    return Object.values(sceneryImages).every((image) => image.complete && image.naturalWidth) ? sceneryImages : null;
  };
  let raidAnimation = null;

  function animateFortPreview() {
    if (typeof requestAnimationFrame !== 'function') return;
    const frame = (time) => {
      const canvas = !fortPanelOpen || bunkerGeneratorModal.hidden ? null : bunkerGeneratorModal.querySelector('[data-fort-preview]');
      if (!canvas) return;
      drawFortPreview(canvas.getContext('2d'), { level: Number(canvas.dataset.fortPreview), garrison: Number(canvas.dataset.garrison), time, width: canvas.width, height: canvas.height,
        soldierImage: soldierImage(), fortImage: fortImage(), scenery: scenery() });
      requestAnimationFrame(frame);
    };
    requestAnimationFrame(frame);
  }

  function currentSkinId() { return getActiveTrial(skinTrial)?.skinId ?? state.equippedSkin; }
  function openMarketPanel() {
    if (!bunkerGeneratorModal) return;
    closeOilPanel();
    activeShelterRoom = null;
    bunkerGeneratorModal.innerHTML = marketView(state, currentSkinId());
    bunkerGeneratorModal.hidden = false;
    bunkerController?.pause();
  }

  function openLaydPanel() {
    if (!bunkerGeneratorModal) return;
    closeOilPanel();
    activeShelterRoom = null;
    bunkerGeneratorModal.innerHTML = `<section class="bunker-dialog oil-dialog layd-dialog" role="dialog" aria-modal="true" aria-labelledby="layd-title"><p class="eyebrow">/// COMPANHEIRA ///</p><h2 id="layd-title">LAYD</h2>${laydCareView(state, false)}<div class="action-row oil-actions"><button type="button" class="quiet-action" data-action="close-bunker-modal">[ VOLTAR AO VAULT ]</button></div></section>`;
    bunkerGeneratorModal.hidden = false;
    bunkerController?.pause();
  }

  function openFortPanel() {
    if (!bunkerGeneratorModal) return;
    const wasOpen = fortPanelOpen && !bunkerGeneratorModal.hidden;
    closeOilPanel();
    activeShelterRoom = null;
    fortPanelOpen = true;
    bunkerGeneratorModal.innerHTML = fortView(state);
    bunkerGeneratorModal.hidden = false;
    bunkerController?.pause();
    if (!wasOpen) animateFortPreview();
    if (oilPanelTimer === null) {
      oilPanelTimer = window.setInterval(() => {
        const live = bunkerGeneratorModal.hidden ? null : bunkerGeneratorModal.querySelector('[data-fort-live]');
        if (!live || !fortPanelOpen) { closeOilPanel(); return; }
        const markup = fortLiveView(state);
        if (live.innerHTML !== markup) live.innerHTML = markup;
        const preview = bunkerGeneratorModal.querySelector('[data-fort-preview]');
        const status = getFortStatus(state.surface_fort);
        if (preview && status) preview.dataset.fortPreview = String(status.activeLevel);
      }, 1_000);
    }
  }

  // O relatório do ataque toca a batalha uma vez; re-renderizar o Vault não a reinicia.
  function syncRaidModal() {
    if (!raidModal) return;
    const report = state.pendingRaid;
    const key = report ? `${report.turn}:${report.faction}:${report.attack}` : '';
    if (raidModal.dataset.key === key) return;
    raidModal.dataset.key = key;
    raidModal.innerHTML = raidReportView(report);
    raidModal.hidden = !report;
    if (!report) { raidAnimation = null; return; }
    bunkerController?.pause();
    const canvas = raidModal.querySelector('[data-raid-battle]');
    if (!canvas || typeof requestAnimationFrame !== 'function') return;
    const run = { start: null };
    raidAnimation = run;
    const fort = state.surface_fort;
    const frame = (time) => {
      if (raidAnimation !== run || !canvas.isConnected) return;
      run.start ??= time;
      drawRaidBattle(canvas.getContext('2d'), report, { fort, elapsed: time - run.start, time, width: canvas.width, height: canvas.height,
        soldierImage: soldierImage(), fortImage: fortImage(), scenery: scenery() });
      requestAnimationFrame(frame);
    };
    requestAnimationFrame(frame);
  }

  raidModal?.addEventListener('click', (event) => {
    if (!event.target.closest('[data-action="raid-dismiss"]')) return;
    commit(dismissRaid(state));
  });

  function closeOilPanel() {
    fortPanelOpen = false;
    oilPanelSlot = null;
    if (oilPanelTimer !== null) { window.clearInterval(oilPanelTimer); oilPanelTimer = null; }
  }

  function openOilPanel(slot) {
    if (!bunkerGeneratorModal) return;
    activeShelterRoom = null;
    oilPanelSlot = slot;
    bunkerGeneratorModal.innerHTML = oilDerrickView(state, slot);
    bunkerGeneratorModal.hidden = false;
    bunkerController?.pause();
    animateOilPreview();
    if (oilPanelTimer === null) {
      oilPanelTimer = window.setInterval(() => {
        const live = bunkerGeneratorModal.hidden ? null : bunkerGeneratorModal.querySelector('[data-oil-live]');
        if (!live || oilPanelSlot === null) { closeOilPanel(); return; }
        const markup = oilDerrickLiveView(state, oilPanelSlot);
        if (live.innerHTML !== markup) live.innerHTML = markup;
        // Quando a obra termina, a miniatura passa a mostrar o nivel novo.
        const preview = bunkerGeneratorModal.querySelector('[data-oil-preview]');
        const status = getDerrickStatus(normalizeOilField(state.oil_derricks)[oilPanelSlot]);
        if (preview && status) preview.dataset.oilPreview = String(Math.max(1, status.activeLevel));
      }, 1_000);
    }
  }

  // Toque no poco: com petróleo pronto ele e recolhido na hora; senão abre o painel de gestão.
  function handleOilDerrick(slot) {
    const status = getDerrickStatus(normalizeOilField(state.oil_derricks)[slot]);
    if (status?.ready) {
      oilFeedback = { slot, amount: status.stored, at: performance.now() };
      audio.play('oil');
      commit(collectOil(state, slot));
      return;
    }
    openOilPanel(slot);
  }

  let wardrobeAssets = null;
  let wardrobeAssetsReady = null;
  let wardrobeFrame = null;

  // Anima as previas enquanto o guarda-roupa estiver aberto; o laco para sozinho quando os canvas somem.
  function startWardrobePreviews() {
    if (typeof requestAnimationFrame !== 'function') return;
    if (wardrobeFrame !== null) cancelAnimationFrame(wardrobeFrame);
    if (!wardrobeAssets) {
      wardrobeAssets = new AssetManager({ character_sheet: DEFAULT_ASSETS.character_sheet, npc_walk_sheet: DEFAULT_ASSETS.npc_walk_sheet });
      wardrobeAssetsReady = wardrobeAssets.preload();
    }
    void wardrobeAssetsReady.then(() => {
      const frame = (time) => {
        const canvases = bunkerGeneratorModal.hidden ? [] : [...bunkerGeneratorModal.querySelectorAll('[data-skin-preview]')];
        if (!canvases.length) { wardrobeFrame = null; return; }
        for (const canvas of canvases) {
          drawSkinPreview(canvas.getContext('2d'), { assets: wardrobeAssets, presidentClass: state.presidentClass,
            skinId: canvas.dataset.skinPreview, time, width: canvas.width, height: canvas.height });
        }
        wardrobeFrame = requestAnimationFrame(frame);
      };
      wardrobeFrame = requestAnimationFrame(frame);
    });
  }

  function openWardrobe() {
    if (!bunkerGeneratorModal || activeShelterRoom?.type !== 'presidential_suite') return;
    bunkerGeneratorModal.innerHTML = renderWardrobeView(state, { discovered: Object.keys(encyclopedia.entries),
      entitled: entitlements.skins, trial: getActiveTrial(skinTrial) });
    bunkerGeneratorModal.hidden = false;
    bunkerController?.pause();
    startWardrobePreviews();
  }

  function refreshShelterSlots() {
    const select = root.querySelector('#shelter-build-slot');
    if (!select) return;
    const slots = findBuildSlots(state.shelter_grid, bunkerBuildType);
    const previous = select.value;
    select.innerHTML = slots.map(({ floor, column }) => `<option value="${floor}:${column}">Andar ${floor + 1} · setor ${column === 0 ? 'elevador' : column} · ${formatNumber.format(getShelterBuildCost(bunkerBuildType, floor, state.presidentClass))} sucatas</option>`).join('');
    if (slots.some(({ floor, column }) => `${floor}:${column}` === previous)) select.value = previous;
    const [floor] = select.value.split(':').map(Number);
    const selectedCost = slots.length && Number.isInteger(floor) ? getShelterBuildCost(bunkerBuildType, floor, state.presidentClass) : null;
    const place = root.querySelector('[data-action="shelter-place"]');
    if (place) {
      place.textContent = selectedCost === null ? '[ SEM SETOR DISPONÍVEL ]' : `[ CONSTRUIR: ${formatNumber.format(selectedCost)} SUCATAS ]`;
      place.disabled = !slots.length || state.scrap < selectedCost;
    }
  }

  function render() {
    applyImagePrefs();
    const bunkerSnapshot = bunkerController?.getSnapshot();
    bunkerController?.destroy();
    bunkerController = null;
    cityController?.destroy();
    cityController = null;
    presidentSelectionMenu?.destroy();
    presidentSelectionMenu = null;
    if (typeof document !== 'undefined' && document.body) {
      const flashPending = Boolean(state.is_wasteland && state.wasteland_cinematic_pending);
      document.body.classList.toggle('wasteland-mode', Boolean(state.is_wasteland && !flashPending));
      document.body.classList.toggle('theme-wasteland', Boolean(state.is_wasteland && !flashPending));
      document.body.classList.toggle('war-mode', isWarPhase(state));
      document.documentElement.lang = getUiLanguage(state);
    }
    const language = getUiLanguage(state);
    if (isWarPhase(state)) {
      // A antiga fase Presidente é substituída pelo tabuleiro, inclusive em saves antigos.
      document.querySelectorAll('[role="presentation"]').forEach((modal) => { modal.hidden = true; });
      tutorialCoach.hidden = true;
      root.innerHTML = warScreenView(state, { ...mapUi, online: onlineInfo, canSwitch: canSwitchMode(state, normalizeModesDone(readUiPrefs()[MODES_DONE_PREF])) });
      if (storageNotice) {
        const warning = document.createElement('p');
        warning.className = 'storage-notice';
        warning.textContent = storageNotice;
        root.prepend(warning);
      }
      localizeDocument();
      root.querySelector('.war-handoff button')?.focus();
      bots.sync();
      return;
    }
    const playerName = getPlayerDisplayName(state);
    const projection = projectBudget(state.economy, state.budget);
    const tabs = [
      ['overview', uiText(language, 'nav.overview')],
      ['history', uiText(language, 'nav.history')],
      ['profile', uiText(language, 'nav.profile')],
    ];
    const content = activeTab === 'history' ? storyModeView(state) : activeTab === 'profile' ? profileView(state, { audio: audio.settings, tutorialEnabled: tutorial.enabled, achievements: achievementStore, trophies }) : state.city ? cityView(state) : bunkerView(state);
    const topbarActions = state.is_wasteland
      ? `<span class="bunker-era">${escapeHtml(state.country.nome)}</span><button type="button" class="quiet-action" data-action="reset">${escapeHtml(uiText(language, 'top.newGame'))}</button>`
      : `<label class="country-picker"><span>${escapeHtml(uiText(language, 'top.country'))}</span><select data-action="select-country" aria-label="${escapeHtml(uiText(language, 'top.country'))}">${COUNTRIES.slice().sort((a, b) => a.nome.localeCompare(b.nome, 'pt-BR')).map((country) => `<option value="${country.id}" ${country.id === state.country.id ? 'selected' : ''}>${country.nome}</option>`).join('')}</select></label><button type="button" class="quiet-action" data-action="reset">${escapeHtml(uiText(language, 'top.restart'))}</button>`;
    root.innerHTML = `<div class="app-shell">
      <aside class="sidebar"><div class="brand"><span class="brand-mark">LO</span><div><strong>LAST OFFICE</strong><small>${escapeHtml(playerName)}</small></div></div><nav class="tab-list" aria-label="${escapeHtml(uiText(language, 'nav.overview'))}">${tabs.map(([id, label]) => `<button type="button" class="tab-button ${activeTab === id ? 'active' : ''}" data-action="tab" data-tab="${id}">${escapeHtml(label)}</button>`).join('')}</nav><div class="sidebar-footer"><span>${escapeHtml(playerName)}</span><strong>${state.calendar.year}</strong></div></aside>
      <section class="workspace"><header class="topbar"><div><p class="eyebrow">${escapeHtml(playerName)} · ${state.city ? 'RECONSTRUÇÃO PÓS-BOMBA' : (state.title ?? 'Presidente')}</p><h1>${state.city ? 'MODO CIDADE' : state.is_wasteland ? 'ANO ZERO PÓS-BOMBA' : `${monthName(language, state.calendar.month)} de ${state.calendar.year}`}</h1></div><div class="topbar-actions"><span data-level-tab>${levelTabView(state)}</span>${topbarActions}</div></header>
      ${(state.city || state.is_wasteland) ? modeSwitchBar(state, { disabled: !canSwitchMode(state, normalizeModesDone(readUiPrefs()[MODES_DONE_PREF])) }) : ''}
      <section class="metrics">${metric(uiText(language, 'metric.gdp'), formatMoney(state.economy.gdp))}${metric(uiText(language, 'metric.inflation'), formatPercent(state.economy.inflation), state.economy.inflation > 0.1 ? 'negative' : '')}${metric(uiText(language, 'metric.unemployment'), formatPercent(state.economy.unemployment))}${metric(uiText(language, 'metric.support'), `${getFactionSupport(state.factions).toFixed(0)}%`, getFactionSupport(state.factions) >= 55 ? 'positive' : '')}${metric(uiText(language, 'metric.cash'), formatMoney(state.economy.cash))}${metric(uiText(language, 'metric.defcon'), `DEFCON: ${state.global_defcon}`, `defcon-${state.global_defcon}`)}${metric(uiText(language, 'metric.balance'), formatMoney(projection.monthlyBalance), projection.monthlyBalance >= 0 ? 'positive' : 'negative')}</section>
      ${storageNotice ? `<p class="storage-notice">${storageNotice}</p>` : ''}
      ${state.notice === STORY_NOTICE ? `<p class="storage-notice story-notification" role="status">${STORY_NOTICE}</p>` : ''}
      <section class="content-area">${content}</section>${renderNews(state)}
    </section>${renderMissionOverlay(state, missionUi)}</div>`;
    enhancePanelFolds();
    if (state.city) {
      cityController = createCityController(root, {
        getState: () => state,
        language: getUiLanguage(state),
        onChange: (next, { persist, rerender }) => {
          const previous = state;
          state = checkStoryChapters(awardXp(previous, next));
          announceLevels(previous, state);
          updateLevelTab();
          if (persist) storageNotice = persistState(state);
          if (rerender) render();
        },
        onSound: (name) => audio.play(name),
      });
    } else if (state.is_wasteland) {
      if (state.president_selection_pending) {
        presidentSelectionMenu = createPresidentSelectionMenu(root.querySelector('#presidentSelectCanvas'), (classId) => {
          const next = startGame(state, classId);
          if (next !== state) commit(next);
        });
      } else {
        bunkerController = createRpgBunkerEngine(root.querySelector('#shelterCanvas'), {
          grid: state.shelter_grid,
          player: bunkerSnapshot?.player ?? state.rpg_player,
          inhabitants: state.inhabitants,
          cabinFloor: bunkerSnapshot?.cabinFloor,
          environment: bunkerSnapshot?.environment ?? state.environment,
          weather: bunkerSnapshot?.weather ?? state.weather,
          isNight: state.isNight,
          oxygenDeprived: state.oxygen_deprived,
          currentDay: state.currentDay,
          language: getUiLanguage(state),
          presidentClass: state.presidentClass,
          equippedSkin: getActiveTrial(skinTrial)?.skinId ?? state.equippedSkin,
          lootbox: {
            opened: Boolean(state.pendingLoot && state.lootbox_opened),
            clickCount: state.lootbox_click_count,
            revealed: state.lootbox_revealed,
            revealedAt: state.lootbox_revealed_at,
            shakeStartedAt: state.lootbox_shake_started_at,
          },
          onLootboxClick: () => {
            const next = advanceLootboxClick(state, performance.now());
            if (next.lootbox_click_count !== state.lootbox_click_count) playLootboxSound(next.lootbox_click_count);
            const revealCardsAfterBurst = next.lootbox_revealed && !next.lootbox_cards_visible;
            commit(next);
            if (revealCardsAfterBurst) {
              window.setTimeout(() => {
                if (state.pendingLoot && state.lootbox_revealed && !state.lootbox_cards_visible) {
                  commit({ ...state, lootbox_cards_visible: true });
                }
              }, 900);
            }
          },
          onBuild: (type, floor, column) => commit(buildShelterRoom(state, type, floor, column)),
          oilDerricks: state.oil_derricks,
          oilFeedback,
          onOilDerrick: handleOilDerrick,
          surfaceFort: state.surface_fort,
          onFort: openFortPanel,
          darkMarket: isMarketOpen(state) ? state.dark_market : null,
          onMarket: openMarketPanel,
          companion: isLaydVisible(state),
          laydSick: Boolean(state.companion?.sick),
          lightingGenerators: getLightingGenerators(state),
          dog: bunkerSnapshot?.dog ?? null,
          onPet: () => playBark(),
          onPlayerChanged: (player) => {
            state = { ...state, rpg_player: player };
            storageNotice = persistState(state);
          },
          onInhabitantsChanged: (inhabitants) => {
            state = { ...state, inhabitants };
            storageNotice = persistState(state);
          },
          onEnvironmentChanged: (environment, { persist, weatherChanged }) => {
            state = { ...state, environment: { elapsedMs: environment.elapsedMs }, isNight: environment.isNight,
              ...(environment.weather ? { weather: environment.weather } : {}) };
            const hud = root.querySelector('[data-environment-hud]');
            if (hud) hud.outerHTML = bunkerEnvironmentHudView(environment, environment.isNight, state.inhabitants, state.shelter_guards, state.presidentClass, state.weather);
            syncAudioMood();
            if (weatherChanged && state.weather?.type === 'radstorm') audio.play('thunder');
            if (weatherChanged && activeShelterRoom?.type === 'vault' && !bunkerGeneratorModal.hidden) {
              openShelterRoom(activeShelterRoom, { requestLocation: false });
            }
            if (persist) storageNotice = persistState(state);
            if (weatherChanged || persist) syncDiscoveries();
            updateTutorial();
          },
          onDayPassed: (days) => {
            state = { ...state, currentDay: Math.max(1, (Number(state.currentDay) || 1) + days) };
            storageNotice = persistState(state);
          },
          onDialogue: (npc, text) => {
            audio.play('talk');
            if (dialogueTimer !== null) window.clearInterval(dialogueTimer);
            dialogueTextComplete = false;
            dialogueFullText = String(text ?? '');
            dialogueCharactersRendered = 0;
            const modal = root.querySelector('[data-dialogue-modal]');
            if (!modal) return;
            modal.outerHTML = renderDialogueView(npc, '', getPlayerDisplayName(state));
            const activeModal = root.querySelector('[data-dialogue-modal]');
            activeModal.hidden = false;
            const textNode = activeModal.querySelector('[data-dialogue-text]');
            dialogueTimer = window.setInterval(() => {
              if (!textNode) {
                window.clearInterval(dialogueTimer);
                dialogueTimer = null;
                dialogueTextComplete = true;
                return;
              }
              textNode.textContent += dialogueFullText[dialogueCharactersRendered++];
              if (isDialogueTextComplete(dialogueCharactersRendered, dialogueFullText.length)) {
                window.clearInterval(dialogueTimer);
                dialogueTimer = null;
                dialogueTextComplete = true;
              }
            }, DIALOGUE_CHAR_INTERVAL_MS);
          },
          onDialogueAdvance: () => {
            if (dialogueTextComplete || isDialogueTextComplete(dialogueCharactersRendered, dialogueFullText.length)) return false;
            if (dialogueTimer !== null) window.clearInterval(dialogueTimer);
            dialogueTimer = null;
            dialogueTextComplete = true;
            const textNode = root.querySelector('[data-dialogue-text]');
            if (textNode) textNode.textContent = dialogueFullText;
            return true;
          },
          onDialogueClose: (npc) => {
            if (dialogueTimer !== null) window.clearInterval(dialogueTimer);
            dialogueTimer = null;
            dialogueTextComplete = false;
            dialogueFullText = '';
            const modal = root.querySelector('[data-dialogue-modal]');
            if (modal) modal.hidden = true;
            const result = applyDialoguePacification(state, npc.id);
            if (result.pacified) {
              state = result.state;
              storageNotice = persistState(state);
            }
            return result.pacified ? {
              loyalty: result.npc.loyalty,
              revoltChance: result.npc.revoltChance,
              lastTalkedDay: result.npc.lastTalkedDay,
              rebellionCheckDone: result.npc.rebellionCheckDone,
              needs: result.npc.needs,
            } : false;
          },
          onRoom: openShelterRoom,
          playerName: getPlayerDisplayName(state),
          escape: state.layd_escape ? ESCAPE_STAGES[state.layd_escape.stage] : null,
          onEscape: (room, options) => commit(advanceLaydEscape(state, room, options)),
          mission: isMissionPending(state.pendingBunkerEvent)
            ? { ...state.pendingBunkerEvent, title: getWastelandEvent(state.pendingBunkerEvent.id)?.title } : null,
          onMission: () => commit(arriveAtMission(state)),
          onDetain: (inhabitantId) => commit(detainRebel(state, inhabitantId)),
          onHint: (hint) => {
            const tooltip = root.querySelector('[data-bunker-tooltip]');
            if (!tooltip) return;
            tooltip.textContent = translateUiText(hint, getUiLanguage(state));
            tooltip.hidden = !hint;
          },
          onAssetsReady: (failed) => {
            if (!failed.length) return;
            const status = root.querySelector('[data-shelter-status]');
            if (status) status.textContent = `TEXTURAS INDISPONÍVEIS: ${failed.join(', ')}`;
          },
        });
        bunkerController?.setBuildType(bunkerBuildType);
        bunkerController?.setBuildMode(bunkerBuildMode);
        const buildToggle = root.querySelector('[data-action="shelter-build-mode"]');
        if (buildToggle) buildToggle.setAttribute('aria-pressed', String(bunkerBuildMode));
        const buildControls = root.querySelector('.bunker-build-controls');
        if (buildControls) buildControls.hidden = !bunkerBuildMode;
        root.querySelectorAll('[data-action="shelter-module"]').forEach((button) => button.setAttribute('aria-pressed', String(button.dataset.module === bunkerBuildType)));
        if (state.pendingExpeditionReports?.length || (state.pendingBunkerEvent && !isMissionPending(state.pendingBunkerEvent)) || state.pendingLoot) bunkerController?.pause();
        refreshShelterSlots();
      }
    }
    const offlineMarkup = state.is_wasteland ? offlineReportView(state) : '';
    if (offlineReportModal) {
      offlineReportModal.innerHTML = offlineMarkup;
      offlineReportModal.hidden = !offlineMarkup;
      if (offlineMarkup) bunkerController?.pause();
    }
    if (expeditionReportModal) {
      const reportMarkup = state.pendingBunkerEvent || offlineMarkup ? '' : expeditionReportView(state);
      expeditionReportModal.innerHTML = reportMarkup;
      expeditionReportModal.hidden = !reportMarkup;
    }
    if (treatyModal) {
      const treatyMarkup = renderPeaceTreaty(state);
      treatyModal.hidden = !treatyMarkup;
      treatyModal.innerHTML = treatyMarkup;
    }
    if (crisisModal) {
      const crisisMarkup = renderCrisis(state);
      crisisModal.hidden = !crisisMarkup;
      crisisModal.innerHTML = crisisMarkup;
    }
    if (unModal) {
      const unMarkup = renderUnAssembly(state);
      unModal.hidden = !unMarkup;
      unModal.innerHTML = unMarkup;
    }
    if (softPowerModal) {
      const softPowerMarkup = renderSoftPower(state);
      softPowerModal.hidden = !softPowerMarkup;
      softPowerModal.innerHTML = softPowerMarkup;
    }
    if (deadHandModal) {
      const deadHandMarkup = renderDeadHandTerminal(state);
      deadHandModal.hidden = !deadHandMarkup;
      deadHandModal.innerHTML = deadHandMarkup;
    }
    if (escapeModal) { const markup = renderEscapeEnding(state); escapeModal.hidden = !markup; escapeModal.innerHTML = markup; }
    if (dilemmaModal) { const markup = renderFinalDilemma(state); dilemmaModal.hidden = !markup; dilemmaModal.innerHTML = markup; }
    if (interrogationModal) { const markup = renderInterrogation(state); interrogationModal.hidden = !markup; interrogationModal.style.display = markup ? '' : 'none'; interrogationModal.innerHTML = markup; }
    if (storyModal) { const markup = renderStoryCard(state); storyModal.hidden = !markup; storyModal.innerHTML = markup; }
    // O briefing espera o guia terminar para nao esconder a explicacao das abas.
    const guideRunning = Boolean(getTutorialStep(tutorial, state)) && getTutorialPhase(state) === 'presidency';
    if (briefingModal) { const markup = guideRunning ? '' : renderPresidentialBriefing(state); briefingModal.hidden = !markup; briefingModal.innerHTML = markup; }
    if (allianceModal) { const markup = renderAllianceInvocation(state); allianceModal.hidden = !markup; allianceModal.innerHTML = markup; }
    if (hostileAlertModal) { const markup = renderHostileAlert(state); hostileAlertModal.hidden = !markup; hostileAlertModal.innerHTML = markup; }
    if (governmentModal) { const markup = renderGovernmentModal(state); governmentModal.hidden = !markup; governmentModal.innerHTML = markup; }
    syncRaidModal();
    if (levelsModal && !levelsModal.hidden) bunkerController?.pause();
    if (doorModal) {
      const doorMarkup = state.is_wasteland && !state.wasteland_cinematic_ready ? doorView(state, trophies) : '';
      doorModal.innerHTML = doorMarkup;
      doorModal.hidden = !doorMarkup;
      if (doorMarkup) bunkerController?.pause();
    }
    if (wastelandCinematicModal) {
      const markup = renderWastelandCinematic(state, { scene: introScene });
      wastelandCinematicModal.hidden = !markup;
      wastelandCinematicModal.innerHTML = markup;
    }
    if (activeTab === 'history') {
      const historyLog = root.querySelector('#story-manifesto, #history-log');
      if (historyLog) historyLog.scrollTop = historyLog.scrollHeight;
    }
    if (activeTab === 'diplomacy') filterDiplomacyRows(root, diplomacyQuery);
    localizeDocument();
  }

  function startFalloutCinematicIfNeeded() {
    if (isWarPhase(state)) return;
    if (!state.wasteland_cinematic_pending || falloutCinematicStarted) return;
    falloutCinematicStarted = true;
    audio.play('boom');
    triggerNuclearFallout({
      onComplete: () => commit({ ...state, wasteland_cinematic_pending: false, wasteland_cinematic_ready: true, notice: 'Os portões do Vault estão selados. Assuma o comando.' }),
    });
  }

  function syncDiscoveries() {
    if (isWarPhase(state)) return;
    const { encyclopedia: next, added } = recordDiscoveries(encyclopedia, detectDiscoveries(state),
      { day: state.currentDay, now: Date.now() });
    if (!added.length) return;
    encyclopedia = next;
    saveEncyclopedia(encyclopedia);
    for (const item of added) showCodexToast(codexToastStack, item);
    audio.play('chime');
    if (encyclopediaModal && !encyclopediaModal.hidden) encyclopediaModal.innerHTML = encyclopediaView(encyclopedia);
  }

  function playStateSounds(previous, next) {
    const rooms = (grid) => (grid ?? []).flat().filter(Boolean).length;
    if (!previous.pendingRaid && next.pendingRaid) audio.play('alarm');
    else if (!isMissionPending(previous.pendingBunkerEvent) && isMissionPending(next.pendingBunkerEvent)) audio.play('alarm');
    else if (next.ending && !previous.ending) audio.play('door');
    else if (/^Missão concluída/.test(next.notice ?? '') && next.notice !== previous.notice) audio.play('reward');
    else if (rooms(next.shelter_grid) > rooms(previous.shelter_grid)) audio.play('build');
  }

  function commit(nextState) {
    const previous = state;
    if (isWarPhase(nextState)) {
      state = nextState;
      storageNotice = onlineInfo ? '' : persistState(state);
      render();
      syncAudioMood();
      recordModeDone(state);
      return;
    }
    state = awardXp(previous, nextState);
    storageNotice = persistState(state);
    render();
    syncAudioMood();
    playStateSounds(previous, state);
    startFalloutCinematicIfNeeded();
    syncDiscoveries();
    updateTutorial();
    announceLevels(previous, state);
    updateLevelTab();
    checkAchievements();
    recordRankingOnGameOver(previous, state);
    recordModeDone(state);
  }

  // A partida atual fica guardada no slot do seu modo; se o modo escolhido ja tem uma guardada, a troca volta para ela
  // (a menos que o jogador peca uma nova, com fresh). Uma partida encerrada nao e guardada.
  function doSwitchMode(mode, confirmFirst = false, fresh = false) {
    const done = normalizeModesDone(readUiPrefs()[MODES_DONE_PREF]);
    if (!MODES.some((item) => item.id === mode) || !canSwitchMode(state, done)) return;
    recordModeDone(state);
    assetPrefetch.start();
    let slots = saveToSlots(readSlots(), state);
    const resumable = !fresh && slots[mode];
    if (confirmFirst && typeof window !== 'undefined' && typeof window.confirm === 'function') {
      const text = resumable ? 'A partida atual fica guardada e você volta para a que estava em andamento nesse modo. Continuar?'
        : fresh && slots[mode] ? 'Começa uma partida nova nesse modo e descarta a guardada. A atual fica guardada. Continuar?'
          : 'Começa uma partida nova nesse modo. A atual fica guardada para você voltar depois. Continuar?';
      if (!window.confirm(text)) return;
    }
    let next = null;
    let resumedRun = false;
    if (resumable) {
      try { next = renewMissionDeadline(hydrateGameState(slots[mode])); resumedRun = true; } catch { next = null; }
    }
    if (!next) {
      const found = (trophies?.endings ?? []).find((id) => CITY_ORIGINS[id]);
      const origin = CITY_ORIGINS[state.ending?.id] ? state.ending.id : (found ?? 'republic');
      next = trocarDeModo(state, mode, origin);
    }
    slots = clearSlot(slots, mode);
    const saved = writeSlots(slots);
    activeTab = 'overview';
    commit(saved ? next : { ...next, notice: 'Não foi possível guardar a partida anterior neste navegador.' });
    // Partida nova no modo: explica como ele funciona (quem voltou a uma partida guardada ja conhece).
    if (!resumedRun) modeIntro.open(mode);
  }

  // Guarda na conta os modos ja zerados: a troca de modo continua liberada nas proximas partidas.
  function recordModeDone(next) {
    const current = normalizeModesDone(readUiPrefs()[MODES_DONE_PREF]);
    const updated = markModeDone(current, next);
    if (JSON.stringify(updated) !== JSON.stringify(current)) writeUiPref(MODES_DONE_PREF, updated);
  }

  // Ao fim de uma partida a pontuacao entra no ranking sozinha (uma vez por campanha).
  function recordRankingOnGameOver(previous, next) {
    if (!next.regime?.gameOver || previous.regime?.gameOver || next.is_wasteland || next.city) return;
    saveRankingEntry(makeRankingEntry(next));
  }

  // Conquistas da conta: avalia o estado depois de cada acao, guarda as novas e avisa com um aviso na tela.
  function checkAchievements() {
    const fresh = findNewAchievements(state, achievementStore, trophies);
    if (!fresh.length) return;
    achievementStore = recordAchievements(achievementStore, fresh, state);
    try { localStorage.setItem(ACHIEVEMENTS_KEY, JSON.stringify(achievementStore)); } catch { /* sem armazenamento: conquista so nesta sessao */ }
    for (const item of fresh) showAchievementToast(codexToastStack, item);
  }

  window.logHistoryEvent = (type, text) => commit(registrarEventoHistorico(state, type, text));
  window.criarLiga = (targetId) => commit(criarLiga(state, targetId));

  function fecharModalVotacao() {
    pendingCongressLawId = null;
    if (congressModal) congressModal.hidden = true;
  }

  function abrirModalVotacao(lawId) {
    const law = LAWS.find((item) => item.id === lawId);
    const lawState = law ? state.laws[law.stateKey] : null;
    if (!law || lawState?.voteCompleted || !congressModal) return;

    pendingCongressLawId = lawId;
    congressLawTitle.textContent = law.title;
    congressLawDescription.textContent = law.description;
    congressModal.hidden = false;
  }

  function confirmarVotoCongresso() {
    if (!pendingCongressLawId) return;
    const lawId = pendingCongressLawId;
    fecharModalVotacao();
    commit(confirmarVotoLei(state, lawId));
  }

  window.abrirModalVotacao = abrirModalVotacao;
  window.confirmarVotoSim = confirmarVotoCongresso;

  function fecharModalConstituicao() {
    if (constitutionModal) constitutionModal.hidden = true;
  }

  function abrirModalConstituicao() {
    if (!canPromulgarConstituicao(state) || !constitutionModal) return;
    constitutionModal.hidden = false;
  }

  function fecharModalNuclear() {
    pendingNukeTargetId = null;
    if (nukeModal) nukeModal.hidden = true;
  }

  function abrirCodigosNucleares(contactId) {
    const target = state.geopolitics.contacts.find((contact) => contact.id === contactId);
    if (!target?.atWar || !canAutorizarAniquilacaoNuclear(state) || !nukeModal) return;

    pendingNukeTargetId = contactId;
    nukeTarget.textContent = target.name;
    nukeCode.value = '';
    nukeFeedback.textContent = '';
    nukeModal.hidden = false;
    nukeCode.focus();
  }

  function confirmarAniquilacaoNuclear() {
    if (!pendingNukeTargetId) return;
    if (nukeCode.value.trim() !== 'KABOOM') {
      nukeFeedback.textContent = 'CODIGO INVALIDO. SISTEMA BLOQUEADO.';
      return;
    }

    const nextState = autorizarAniquilacaoNuclear(state, pendingNukeTargetId, nukeCode.value.trim());
    if (nextState.is_wasteland) {
      fecharModalNuclear();
      commit(nextState);
      return;
    }
    const target = nextState.geopolitics.contacts.find((contact) => contact.id === pendingNukeTargetId);
    if (!target?.wasteland) {
      nukeFeedback.textContent = nextState.notice;
      return;
    }

    fecharModalNuclear();
    commit(nextState);
  }

  function resolvePendingTreaty(choice) {
    const targetId = state.geopolitics.peaceTreaty?.targetId;
    if (targetId) commit(resolvePeaceTreaty(state, targetId, choice));
  }

  window.uiAnexar = () => resolvePendingTreaty('annex');
  window.uiSaquear = () => resolvePendingTreaty('loot');
  window.uiFantoche = () => resolvePendingTreaty('puppet');

  treatyModal?.addEventListener('click', (event) => {
    const action = event.target.closest('[data-action]')?.dataset.action;
    if (action === 'ui-annex') window.uiAnexar();
    if (action === 'ui-loot') window.uiSaquear();
    if (action === 'ui-puppet') window.uiFantoche();
    if (action === 'ui-demilitarize') resolvePendingTreaty('demilitarize');
    if (action === 'ui-reparations') resolvePendingTreaty('reparations');
  });

  crisisModal?.addEventListener('click', (event) => {
    const optionId = event.target.closest('[data-action="crisis-option"]')?.dataset.option;
    if (optionId) commit(resolveEvent(state, optionId));
  });

  unModal?.addEventListener('click', (event) => {
    const vote = event.target.closest('[data-action="un-vote"]')?.dataset.vote;
    if (vote) commit(votarNaONU(state, vote));
  });

  softPowerModal?.addEventListener('click', (event) => {
    const action = event.target.closest('[data-action]')?.dataset.action;
    if (action === 'global-games-bid') commit(candidatarJogosMundiais(state));
    if (action === 'global-games-decline') commit(recusarJogosMundiais(state));
  });

  congressModal?.addEventListener('click', (event) => {
    const action = event.target.closest('[data-action]')?.dataset.action;
    if (action === 'confirm-congress-vote') window.confirmarVotoSim();
    if (action === 'abandon-congress-vote') fecharModalVotacao();
  });

  constitutionModal?.addEventListener('click', (event) => {
    const control = event.target.closest('[data-action]');
    if (!control) return;
    if (control.dataset.action === 'constitution-cancel') fecharModalConstituicao();
    if (control.dataset.action === 'constitution-select') {
      fecharModalConstituicao();
      commit(promulgarNovaConstituicao(state, control.dataset.pillar));
    }
  });

  nukeModal?.addEventListener('click', (event) => {
    const action = event.target.closest('[data-action]')?.dataset.action;
    if (action === 'confirm-nuke-launch') confirmarAniquilacaoNuclear();
    if (action === 'cancel-nuke-launch') fecharModalNuclear();
  });

  deadHandModal?.addEventListener('click', (event) => {
    if (event.target.closest('[data-action="dead-hand-reset"]')) {
      activeTab = 'overview';
      commit(createGameState(state.country.id, state.playerProfile));
    }
  });

  escapeModal?.addEventListener('click', (event) => { if (event.target.closest('[data-action="escape-reset"]')) { activeTab = 'overview'; commit(createGameState(state.country.id, state.playerProfile)); } });
  dilemmaModal?.addEventListener('click', (event) => {
    const action = event.target.closest('[data-action]')?.dataset.action;
    if (action === 'final-escape') commit(fugirEmSilencio(state));
    if (action === 'final-dead-hand') commit(afundarComONavio(state));
    if (action === 'final-both') commit(destruirDoHelicoptero(state));
  });
  interrogationModal?.addEventListener('click', (event) => {
    const control = event.target.closest('[data-action]');
    if (control?.dataset.action === 'interrogation-method') {
      interrogationModal.style.display = 'none';
      commit(escolherSitioNegro(state, control.dataset.method));
    }
    if (control?.dataset.action === 'interrogation-reward') commit(reivindicarSitioNegro(state, control.dataset.reward));
  });

  storyModal?.addEventListener('click', (event) => {
    const control = event.target.closest('[data-action]');
    const action = control?.dataset.action;
    if (!action) return;
    const nextState = resolveStoryCardAction(state, action, control.dataset.option ?? null);
    if (nextState === state) return;
    commit(nextState);
    if (action === 'resolve-story-card') root.querySelector('#shelterCanvas')?.focus();
  });

  briefingModal?.addEventListener('click', (event) => {
    const control = event.target.closest('[data-action="presidential-briefing"]');
    if (!control || !state.pendingBriefing) return;
    commit(resolvePresidentialBriefing(state, control.dataset.option));
  });

  allianceModal?.addEventListener('click', (event) => {
    const decision = event.target.closest('[data-action="article5"]')?.dataset.decision;
    if (decision) commit(respondArticle5(state, decision));
  });

  hostileAlertModal?.addEventListener('click', (event) => {
    if (event.target.closest('[data-action="dismiss-hostile-alert"]')) commit(dispensarAlertaHostil(state));
  });

  governmentModal?.addEventListener('click', (event) => {
    const government = event.target.closest('[data-action="government-select"]')?.dataset.government;
    if (government) commit(resolverAutoGolpe(state, government));
  });

  doorModal?.addEventListener('click', (event) => {
    const choice = event.target.closest('[data-action="choose-ending"]');
    if (choice) {
      const next = chooseEnding(state, choice.dataset.ending);
      if (next.ending) {
        trophies = recordTrophy(trophies, next.ending.id);
        try { localStorage.setItem(TROPHIES_KEY, JSON.stringify(trophies)); } catch { /* sem armazenamento: trofeu so nesta sessão */ }
      }
      commit(next);
      return;
    }
    const laydChoice = event.target.closest('[data-action="layd-flee"], [data-action="layd-surrender"]');
    if (laydChoice) {
      commit(resolveLaydDiscovery(state, laydChoice.dataset.action === 'layd-flee' ? 'flee' : 'surrender'));
      return;
    }
    if (event.target.closest('[data-action="door-later"]')) {
      const adopting = !hasLayd(state);
      commit(adoptLayd({ ...state, door_prompt: false }));
      if (adopting) playBark();
      return;
    }
    if (CITY_MODE_ENABLED && event.target.closest('[data-action="start-city"]')) {
      commit(checkStoryChapters(startCity(state)));
      return;
    }
    const switchButton = event.target.closest('[data-action="switch-mode"]');
    if (switchButton) {
      doSwitchMode(switchButton.dataset.mode, false, switchButton.dataset.fresh === '1');
      return;
    }
    if (event.target.closest('[data-action="ending-new-game"]')) {
      activeTab = 'overview';
      commit(createGameState(state.country.id.replace(/-wasteland$/, ''), state.playerProfile));
    }
  });

  wastelandCinematicModal?.addEventListener('click', (event) => {
    if (event.target.closest('[data-action="intro-next"]')) {
      introScene += 1;
      render();
      wastelandCinematicModal.querySelector('.wasteland-command-button')?.focus();
      return;
    }
    if (event.target.closest('[data-action="intro-skip"]')) {
      introScene = getIntroScenes(state).length - 1;
      render();
      wastelandCinematicModal.querySelector('.wasteland-command-button')?.focus();
      return;
    }
    if (!event.target.closest('[data-action="dismiss-wasteland-cinematic"]')) return;
    introScene = 0;
    falloutCinematicStarted = false;
    commit({ ...state, wasteland_cinematic_pending: false, wasteland_cinematic_ready: false, notice: 'Comando do Vault assumido. A superficie aguarda.' });
  });

  bunkerGeneratorModal?.addEventListener('change', (event) => {
    const sector = event.target.closest('[data-expedition-sector]');
    const info = bunkerGeneratorModal.querySelector('[data-surface-map-info]');
    if (sector && info) info.textContent = `> ${sector.dataset.sectorInfo}`;
  });

  bunkerGeneratorModal?.addEventListener('click', (event) => {
    const button = event.target.closest('[data-action]');
    const action = button?.dataset.action;
    if (action && action.startsWith('layd-')) {
      const update = {
        'layd-vaccine': () => applyVaccine(state, button.dataset.clinic === '1'),
        'layd-buy-ration': () => buyRation(state),
        'layd-divert-food': () => divertFood(state),
        'layd-hide': () => toggleHideLayd(state),
      }[action];
      if (update) {
        audio.play('click');
        const room = activeShelterRoom;
        commit(update());
        if (room) openShelterRoom(room, { requestLocation: false }); else openLaydPanel();
      }
      return;
    }
    if (action === 'open-wardrobe') { openWardrobe(); return; }
    if (action === 'wardrobe-back') { openShelterRoom(activeShelterRoom, { requestLocation: false }); return; }
    if (action === 'skin-trial') {
      const trial = startSkinTrial(button.dataset.skin);
      if (!trial || !isSkinAvailableForClass(getSkin(trial.skinId), state.presidentClass)) return;
      skinTrial = trial;
      if (skinTrialTimer !== null) window.clearTimeout(skinTrialTimer);
      skinTrialTimer = window.setTimeout(() => {
        skinTrial = null;
        skinTrialTimer = null;
        render();
        if (!bunkerGeneratorModal.hidden && bunkerGeneratorModal.querySelector('.wardrobe-dialog')) openWardrobe();
      }, trial.endsAt - Date.now());
      render();
      openWardrobe();
      return;
    }
    if (action === 'skin-buy' || action === 'skin-equip') {
      const next = action === 'skin-buy'
        ? purchaseSkin(state, button.dataset.skin, { discovered: Object.keys(encyclopedia.entries) })
        : equipSkin(state, button.dataset.skin, { entitled: entitlements.skins });
      if (next !== state) commit(next);
      openWardrobe();
      return;
    }
    if (action === 'generator-fuel-toggle' || action === 'oil-sell') {
      audio.play(action === 'oil-sell' ? 'reward' : 'click');
      commit(action === 'oil-sell' ? sellOil(state, button.dataset.contact) : toggleGeneratorFuel(state));
      if (activeShelterRoom) openShelterRoom(activeShelterRoom, { requestLocation: false });
      return;
    }
    if (action === 'upgrade-shelter-room') {
      const floor = Number(button.dataset.floor);
      const column = Number(button.dataset.column);
      commit(upgradeShelterRoom(state, floor, column));
      openShelterRoom(getRoom(state.shelter_grid, floor, column));
      return;
    }
    if (action === 'market-trade') {
      audio.play('click');
      commit(tradeAtMarket(state, button.dataset.offer, currentSkinId()));
      openMarketPanel();
      return;
    }
    if (action === 'fort-build' || action === 'fort-upgrade' || action === 'fort-garrison' || action === 'fort-recruit') {
      const update = {
        'fort-build': () => buildFort(state),
        'fort-upgrade': () => upgradeFort(state),
        'fort-garrison': () => assignGarrison(state, Number(button.dataset.amount)),
        'fort-recruit': () => recruitSoldiers(state),
      }[action];
      audio.play(action === 'fort-garrison' || action === 'fort-recruit' ? 'click' : 'build');
      commit(update());
      openFortPanel();
      return;
    }
    if (action === 'oil-build' || action === 'oil-collect' || action === 'oil-upgrade') {
      const slot = Number(button.dataset.slot);
      if (action === 'oil-collect') {
        const status = getDerrickStatus(normalizeOilField(state.oil_derricks)[slot]);
        if (status?.stored) oilFeedback = { slot, amount: status.stored, at: performance.now() };
        audio.play('oil');
      } else audio.play('build');
      const update = { 'oil-build': buildOilDerrick, 'oil-collect': collectOil, 'oil-upgrade': upgradeOilDerrick }[action];
      commit(update(state, slot));
      openOilPanel(slot);
      return;
    }
    if (action === 'close-bunker-modal') {
      bunkerGeneratorModal.hidden = true;
      activeShelterRoom = null;
      closeOilPanel();
      bunkerController?.resume();
    }
    if (action === 'start-expedition') {
      const destination = bunkerGeneratorModal.querySelector('[data-expedition-sector]:checked')?.value ?? null;
      bunkerGeneratorModal.hidden = true;
      activeShelterRoom = null;
      bunkerController?.resume();
      commit(startExpedition(state, button.dataset.inhabitant, destination));
      root.querySelector('#shelterCanvas')?.focus();
    }
    if (action === 'repair-generator' || action === 'equip-guard' || action === 'treat-radiation' || action === 'broadcast-radio' || action === 'vault-scout') {
      bunkerGeneratorModal.hidden = true;
      activeShelterRoom = null;
      bunkerController?.resume();
      const floor = Number(button.dataset.floor);
      const column = Number(button.dataset.column);
      const next = action === 'repair-generator' ? repairShelterGenerator(state, floor, column)
        : action === 'equip-guard' ? equipShelterGuard(state)
            : action === 'treat-radiation' ? useShelterMedkit(state)
              : action === 'broadcast-radio' ? broadcastShelterSignal(state)
                : enviarBatedoresWasteland(state, button.dataset.contact);
      commit(next);
    }
  });

  encyclopediaModal?.addEventListener('click', (event) => {
    const category = event.target.closest('[data-encyclopedia-category]');
    if (category) {
      encyclopediaModal.innerHTML = encyclopediaView(encyclopedia, category.dataset.encyclopediaCategory);
      return;
    }
    if (!event.target.closest('[data-action="close-encyclopedia"]') && event.target !== encyclopediaModal) return;
    encyclopediaModal.hidden = true;
    bunkerController?.resume();
    root.querySelector('#shelterCanvas')?.focus();
  });

  offlineReportModal?.addEventListener('click', (event) => {
    if (!event.target.closest('[data-action="dismiss-offline-report"]')) return;
    commit(dismissOfflineReport(state));
    root.querySelector('#shelterCanvas')?.focus();
  });

  expeditionReportModal?.addEventListener('click', (event) => {
    if (event.target.closest('[data-action="collect-expedition-loot"]')) {
      commit(collectExpeditionLoot(state));
      root.querySelector('#shelterCanvas')?.focus();
      return;
    }
    if (!event.target.closest('[data-action="dismiss-expedition-report"]')) return;
    commit(dismissExpeditionReport(state));
    root.querySelector('#shelterCanvas')?.focus();
  });

  root.addEventListener('click', (event) => {
    if (event.target.closest('.bunker-stage') && bunkerController?.isDialogueOpen()) {
      bunkerController?.advanceDialogue();
      return;
    }
    const dicePick = event.target.closest('[data-dice-pick]');
    if (dicePick && isWarPhase(state)) { setDicePick(dicePick); return; }
    const control = event.target.closest('[data-action]');
    if (!control || control.disabled) return;
    const { action } = control.dataset;
    if (action === 'war-skip-dice') { warRollSkip?.(); return; }
    if (isWarPhase(state) && mapUi.rolling) return;
    // Rola a batalha offline com o resultado real: cada dado trava no seu valor, um por vez (clique para pular).
    const rollBattle = (compute, sendOnline) => {
      if (onlineInfo) { animateDice(() => sendOnline()); return; }
      if (getCurrentMissionPlayer(state)?.isBot) return;
      const base = state;
      const next = compute();
      const last = next?.missionMode?.lastBattle;
      if (next === base || !last || last === base.missionMode?.lastBattle || !last.attackDice?.length) { commit(next); return; }
      const faces = ['⚀', '⚁', '⚂', '⚃', '⚄', '⚅'];
      mapUi = { ...mapUi, rolling: { attack: last.attackDice.length, defense: Math.max(1, last.defenseDice.length) } };
      render();
      const timers = [];
      let done = false;
      const spin = window.setInterval(() => { for (const el of root.querySelectorAll('.war-die.is-rolling')) el.textContent = faces[Math.floor(Math.random() * 6)]; }, 70);
      const finish = () => {
        if (done) return;
        done = true;
        timers.forEach((id) => window.clearTimeout(id));
        window.clearInterval(spin);
        warRollSkip = null;
        mapUi = { ...mapUi, rolling: false };
        // Se o turno mudou durante a animacao (tempo esgotado), o resultado calculado nao vale mais.
        if (state === base) {
          commit(next);
          const outcome = state.missionMode?.lastBattle;
          if (outcome?.won) audio.play('chime'); else if (outcome?.defeated) audio.play('alarm');
        } else render();
      };
      const lock = (side, index, value) => {
        const el = root.querySelector(`[data-die-side="${side}"][data-die-index="${index}"]`);
        if (!el) return;
        el.textContent = faces[value - 1];
        el.classList.remove('is-rolling');
        el.classList.add('is-locked');
        audio.play('click');
      };
      let at = 350;
      last.attackDice.forEach((value, index) => { timers.push(window.setTimeout(() => lock('attack', index, value), at)); at += 170; });
      at += 120;
      last.defenseDice.forEach((value, index) => { timers.push(window.setTimeout(() => lock('defense', index, value), at)); at += 170; });
      timers.push(window.setTimeout(finish, at + 350));
      warRollSkip = finish;
    };
    let warTick = 0;
    const animateDice = (resolve) => {
      mapUi = { ...mapUi, rolling: true };
      render();
      const faces = ['⚀', '⚁', '⚂', '⚃', '⚄', '⚅'];
      const spinTimer = window.setInterval(() => {
        const dice = root.querySelector('[data-dice-faces]');
        if (!dice) { window.clearInterval(spinTimer); return; }
        dice.textContent = Array.from({ length: 3 }, () => faces[Math.floor(Math.random() * faces.length)]).join('　');
        warTick += 1;
        if (warTick % 3 === 0) audio.play('click');
      }, 70);
      window.setTimeout(() => {
        window.clearInterval(spinTimer);
        mapUi = { ...mapUi, rolling: false };
        resolve();
        const last = state.missionMode?.lastBattle;
        if (last?.won) audio.play('chime'); else if (last?.defeated) audio.play('alarm'); else if (last) audio.play('click');
      }, 720);
    };
    if (isWarPhase(state)) {
      if (state.missionMode?.handoffRequired && !['mission-mode-reveal', 'war-menu', 'war-new', 'switch-mode'].includes(action)) return;
      if (action === 'switch-mode') { doSwitchMode(control.dataset.mode, false, control.dataset.fresh === '1'); return; }
      if (action === 'war-history-toggle') { mapUi = { ...mapUi, historyCollapsed: !mapUi.historyCollapsed }; render(); return; }
      if (action === 'war-menu') { bots.stop(); hadSave = true; titleOpen = true; titleView = 'main'; renderTitle(); return; }
      if (action === 'war-online-create') { enterOnline(null); return; }
      if (action === 'war-online-accept' || action === 'war-online-reconnect') { enterOnline(onlineInfo.roomId); return; }
      if (action === 'war-online-join') {
        try {
          const url = new URL(root.querySelector('[data-war-invite]')?.value);
          const roomId = new URLSearchParams(url.hash.slice(1)).get('war-room');
          if (!/^[a-f0-9-]{36}$/.test(roomId ?? '')) throw new Error();
          enterOnline(roomId);
        } catch { mapUi.setupError = 'Cole um link de convite válido do LAST OFFICE.'; render(); }
        return;
      }
      if (action === 'war-online-copy') {
        const fallback = () => {
          root.querySelector('[data-war-share]')?.select(); control.textContent = 'COPIE O LINK SELECIONADO';
        };
        if (navigator.clipboard) navigator.clipboard.writeText(onlineInfo.link).then(() => { control.textContent = 'LINK COPIADO'; }).catch(fallback);
        else fallback();
        return;
      }
      if (action === 'war-online-leave') { leaveOnline(); render(); return; }
      if (action === 'war-online-start') { onlineSession?.start(); return; }
      if (action === 'war-online-color') { onlineSession?.pickColor(control.dataset.color); return; }
      if (action === 'war-rematch') {
        if (onlineInfo) { if (onlineInfo.host) onlineSession?.rematch(); return; }
        mapUi = { region: 'world', zoom: 1, selected: null, missionVisible: false };
        commit(rematchMission(state)); return;
      }
      if (action === 'war-color') {
        const group = control.closest('[data-war-colors]');
        const current = group?.querySelector('[aria-pressed="true"]')?.dataset.color;
        const taken = [...root.querySelectorAll('[data-war-colors]')].find((other) => other !== group && other.querySelector('[aria-pressed="true"]')?.dataset.color === control.dataset.color);
        const paint = (box, color) => box.querySelectorAll('[data-color]').forEach((swatch) => swatch.setAttribute('aria-pressed', String(swatch.dataset.color === color)));
        if (taken && current) paint(taken, current);
        if (group) paint(group, control.dataset.color);
        return;
      }
      if (action === 'war-start') {
        const count = Number(root.querySelector('[data-war-count]')?.value) || 2;
        const names = [...root.querySelectorAll('[data-war-name]')].slice(0, count).map((input) => input.value.trim());
        mapUi = { region: 'world', zoom: 1, missionVisible: false, selected: null };
        const playStyle = root.querySelector('[data-war-style]')?.value ?? 'local';
        const difficulty = root.querySelector('[data-war-difficulty]')?.value ?? 'medium';
        const colors = [...root.querySelectorAll('[data-war-colors]')].slice(0, count).map((group) => group.querySelector('[aria-pressed="true"]')?.dataset.color);
        commit(startMissionMatch(state, count, names, Math.random, { playStyle, difficulty, colors }));
        return;
      }
      if (action === 'war-new') {
        if (onlineInfo) { if (window.confirm('Sair da sala online? O criador deve manter a aba aberta durante a partida.')) { leaveOnline(); render(); } return; }
        if (state.missionMode?.active && !state.missionMode.finished && !window.confirm('Encerrar a partida de War atual e configurar outra?')) return;
        mapUi = { region: 'world', zoom: 1, selected: null, missionVisible: false };
        commit(exitMissionMatch(state)); return;
      }
      if (action === 'war-mission') { mapUi = { ...mapUi, missionVisible: !mapUi.missionVisible }; render(); return; }
      if (action === 'mission-mode-end-turn') {
        if (onlineInfo) { onlineSession?.command('end-turn'); return; }
        if (getCurrentMissionPlayer(state)?.isBot) return;
        mapUi = { ...mapUi, missionVisible: false, selected: null, attackSourceId: null };
        commit(advanceMissionTurn(state)); return;
      }
      if (action === 'war-mobilize') {
        const amount = Number(root.querySelector('[data-war-troops]')?.value) || 1;
        if (onlineInfo) { onlineSession?.command('mobilize', control.dataset.country, amount); return; }
        mapUi = { ...mapUi, selected: mapUi.attackSourceId === control.dataset.country ? null : control.dataset.country };
        commit(mobilizeTroops(state, control.dataset.country, amount));
        return;
      }
      if (action === 'war-fortify') {
        if (onlineInfo) { onlineSession?.command('fortify', control.dataset.country); return; }
        mapUi = { ...mapUi, selected: mapUi.attackSourceId === control.dataset.country ? null : control.dataset.country };
        commit(fortifyTerritory(state, control.dataset.country));
        return;
      }
      if (action === 'mission-mode-reveal') {
        mapUi = { ...mapUi, missionVisible: false };
        commit(revealMissionTurn(state)); return;
      }
      if (action === 'competitive-attack') {
        const sourceId = mapUi.attackSourceId ?? root.querySelector('[data-war-source]')?.value;
        const attackingTroops = Number(root.querySelector('[data-war-attack-troops]')?.value) || 1;
        const diceCount = Number(root.querySelector('[data-war-attack-dice]')?.value) || 3;
        const targetId = control.dataset.contact;
        rollBattle(() => conquerTerritory(state, targetId, sourceId, attackingTroops, Math.random, diceCount), () => onlineSession?.command('attack', targetId, attackingTroops, sourceId, diceCount));
        return;
      }
      if (action === 'war-battle-continue') {
        const continueDice = Number(root.querySelector('[data-war-continue-dice]')?.value) || 3;
        rollBattle(() => continueBattle(state, Math.random, continueDice), () => onlineSession?.command('continue-battle', undefined, undefined, undefined, continueDice));
        return;
      }
      if (action === 'war-battle-retreat') {
        if (onlineInfo) { onlineSession?.command('retreat-battle'); return; }
        if (!getCurrentMissionPlayer(state)?.isBot) commit(retreatBattle(state));
        return;
      }
      if (action === 'war-select-target') { mapUi = { ...mapUi, selected: control.dataset.country }; render(); return; }
      if (action === 'war-source-clear') { mapUi = { ...mapUi, attackSourceId: null }; render(); return; }
      // O tabuleiro só aceita ações próprias; atalhos antigos não alteram a campanha.
      if (!['map-country', 'map-region', 'map-zoom'].includes(action)) return;
    }
    if (action === 'close-dialogue') { bunkerController?.advanceDialogue(); return; }
    if (action === 'open-expedition-lootbox') {
      const next = openExpeditionLootbox(state);
      if (next === state) return;
      commit(next);
      root.querySelector('#shelterCanvas')?.focus();
      return;
    }
    if (action === 'open-encyclopedia' && encyclopediaModal) {
      encyclopediaModal.innerHTML = encyclopediaView(encyclopedia);
      encyclopediaModal.hidden = false;
      bunkerController?.pause();
      encyclopediaModal.querySelector('[data-action="close-encyclopedia"]')?.focus();
      return;
    }
    if (action === 'shelter-build-mode') {
      bunkerBuildMode = !bunkerBuildMode;
      control.setAttribute('aria-pressed', String(bunkerBuildMode));
      root.querySelector('.bunker-build-controls').hidden = !bunkerBuildMode;
      bunkerController?.setBuildMode(bunkerBuildMode);
      return;
    }
    if (action === 'shelter-module') {
      bunkerBuildType = control.dataset.module;
      root.querySelectorAll('[data-action="shelter-module"]').forEach((button) => button.setAttribute('aria-pressed', String(button === control)));
      bunkerController?.setBuildType(bunkerBuildType);
      refreshShelterSlots();
      return;
    }
    if (action === 'shelter-place') {
      const [floor, column] = root.querySelector('#shelter-build-slot')?.value.split(':').map(Number) ?? [];
      const next = buildShelterRoom(state, bunkerBuildType, floor, column);
      commit(next);
      if (getRoom(next.shelter_grid, floor, column)?.type === 'presidential_suite') {
        openShelterRoom(getRoom(next.shelter_grid, floor, column), { requestLocation: false });
      }
      return;
    }
    if (action === 'select-president') { commit(startGame(state, control.dataset.class)); return; }
    if (action === 'shelter-open-room') {
      const [floor, column] = root.querySelector('#shelter-room-select')?.value.split(':').map(Number) ?? [];
      openShelterRoom(getRoom(state.shelter_grid, floor, column));
      return;
    }
    if (action === 'tab') { activeTab = control.dataset.tab; render(); return; }
    if (action === 'map-country') {
      const countryId = control.dataset.country;
      const humanId = onlineInfo?.playerId ?? (state.missionMode?.playStyle === 'bots' ? 'player-1' : state.missionMode?.currentPlayerId);
      if (isWarPhase(state) && getCountryOwner(state, countryId) === humanId) {
        mapUi = { ...mapUi, attackSourceId: countryId, selected: null };
      } else {
        mapUi = { ...mapUi, selected: countryId };
      }
      render(); return;
    }
    if (action === 'map-region') { mapUi = { ...mapUi, region: control.dataset.region, zoom: 1, cx: undefined, cy: undefined }; render(); return; }
    if (action === 'map-zoom') {
      const dir = control.dataset.dir;
      const current = Number(mapUi.zoom) || 1;
      const next = dir === 'reset' ? 1 : Math.min(8, Math.max(1, dir === 'in' ? current * 1.5 : current / 1.5));
      mapUi = { ...mapUi, zoom: next, ...(next === 1 ? { cx: undefined, cy: undefined } : {}) };
      render();
      return;
    }
    if (action === 'map-filter') { mapUi = { ...mapUi, filter: control.dataset.filter }; render(); return; }
    if (action === 'congress-demand') { commit(answerCongressDemand(state, control.dataset.accept === 'yes')); return; }
    if (action === 'map-resource') {
      const resource = control.dataset.resource || null;
      mapUi = { ...mapUi, resource: mapUi.resource === resource ? null : resource };
      render();
      if (mapUi.resource) requestAnimationFrame(() => document.querySelector('.world-map-svg')?.scrollIntoView({ behavior: 'smooth', block: 'center' }));
      return;
    }
    if (action === 'toggle-strategic') {
      mapUi = { ...mapUi, strategicCollapsed: !mapUi.strategicCollapsed };
      writeUiPref('strategicCollapsed', mapUi.strategicCollapsed);
      render();
      return;
    }
    if (action === 'toggle-identity') {
      mapUi = { ...mapUi, identityCollapsed: !mapUi.identityCollapsed };
      writeUiPref('identityCollapsed', mapUi.identityCollapsed);
      render();
      return;
    }
    if (action === 'rename-org') {
      const typed = root.querySelector('[data-org-name]')?.value ?? '';
      commit(renomearOrganizacao(state, control.dataset.name ?? typed));
      return;
    }
    if (action === 'restore-org-name') { commit(restaurarNomeOriginal(state)); return; }
    if (action === 'move-capital') { commit(mudarSedeDoGoverno(state, control.dataset.target)); return; }
    if (action === 'nuclear-treaty') { commit(proporNaoProliferacao(state, control.dataset.contact)); return; }
    if (action === 'nuclear-sabotage') { commit(sabotarProgramaNuclear(state, control.dataset.contact)); return; }
    if (action === 'attack-mode') { mapUi = { ...mapUi, attackFrom: control.dataset.base }; render(); return; }
    if (action === 'attack-cancel') { mapUi = { ...mapUi, attackFrom: null }; render(); return; }
    if (action === 'launch-offensive') { mapUi = { ...mapUi, attackFrom: null }; commit(atacarDaBase(state, control.dataset.base, control.dataset.target)); return; }
    if (action === 'stop-offensive') { commit(suspenderOfensiva(state, control.dataset.target)); return; }
    if (action === 'request-reinforcements') { commit(pedirReforcos(state, control.dataset.base)); return; }
    if (action === 'send-troops') { commit(enviarTropas(state, control.dataset.contact)); return; }
    if (action === 'recall-troops') { commit(retirarTropas(state, control.dataset.contact)); return; }
    if (action === 'request-troops') { commit(pedirTropas(state, control.dataset.contact)); return; }
    if (action === 'propose-pact') {
      const years = Number(root.querySelector(`[data-pact-years="${control.dataset.contact}"]`)?.value) || 1;
      commit(proporPacto(state, control.dataset.contact, years));
      return;
    }
    if (action === 'order-proxy') {
      const from = root.querySelector(`[data-proxy-from="${control.dataset.target}"]`)?.value;
      commit(encomendarAtaque(state, from, control.dataset.target));
      return;
    }
    if (action === 'contract-answer') { commit(responderContrato(state, control.dataset.accept === 'yes')); return; }
    if (action === 'embassy-hire') { commit(contratarEmbaixador(state, control.dataset.contact)); return; }
    if (action === 'embassy-dismiss') { commit(demitirEmbaixador(state, control.dataset.contact)); return; }
    if (action === 'spy-install') { commit(instalarAgente(state, control.dataset.contact)); return; }
    if (action === 'spy-op') { commit(operacaoEspionagem(state, control.dataset.contact, control.dataset.op)); return; }
    if (action === 'switch-mode') { doSwitchMode(control.dataset.mode, true, control.dataset.fresh === '1'); return; }
    if (action === 'image-reset') { writeUiPref('imageQuality', 'high'); writeUiPref('uiScale', 1); render(); return; }
    if (action === 'score-register') { saveRankingEntry(makeRankingEntry(state)); render(); return; }
    if (action === 'panel-fold') {
      const panel = control.closest('section.panel');
      const key = panel?.dataset.foldKey;
      if (!panel || !key) return;
      const folded = !panel.classList.contains('is-folded');
      panel.classList.toggle('is-folded', folded);
      control.textContent = folded ? '[ + ]' : '[ − ]';
      control.title = folded ? 'Expandir' : 'Minimizar';
      control.setAttribute('aria-expanded', String(!folded));
      writeUiPref('panelFolds', { ...readPanelFolds(), [key]: folded });
      return;
    }
    if (action === 'challenge-start') { commit(aceitarDesafio(state, control.dataset.challenge)); return; }
    if (action === 'challenge-abandon') { commit(abandonarDesafio(state, control.dataset.challenge)); return; }
    if (action === 'mission-preview') { missionUi = { ...missionUi, preview: control.dataset.mission }; render(); return; }
    if (action === 'mission-close') { missionUi = { ...missionUi, preview: null }; render(); return; }
    if (action === 'mission-accept') { const id = missionUi.preview; missionUi = { ...missionUi, preview: null }; activeTab = 'missions'; commit(aceitarMissao(state, id)); return; }
    if (action === 'mission-abandon') { commit(abandonarMissao(state)); return; }
    if (action === 'mission-epilogue-close') { commit(fecharEpilogoMissao(state)); return; }
    if (action === 'mission-mode-start') {
      const count = Number(root.querySelector('[data-mission-player-count]')?.value) || 2;
      const names = String(root.querySelector('[data-mission-names]')?.value ?? '').split(',').map((name) => name.trim()).filter(Boolean);
      activeTab = 'competition';
      commit(startMissionMatch(state, count, names));
      return;
    }
    if (action === 'mission-mode-reveal') { commit(revealMissionTurn(state)); return; }
    if (action === 'mission-mode-end-turn') { commit(advanceMissionTurn(state)); return; }
    if (action === 'mission-mode-exit') { activeTab = 'overview'; commit(exitMissionMatch(state)); return; }
    if (action === 'competitive-attack') { commit(conquerTerritory(state, control.dataset.contact)); return; }
    if (action === 'renew-pact') {
      const years = Number(root.querySelector(`[data-renew-years="${control.dataset.contact}"]`)?.value) || 1;
      commit(renovarPacto(state, control.dataset.contact, years));
      return;
    }
    if (action === 'bribe-member') { commit(subornarMembro(state, control.dataset.contact)); return; }
    if (action === 'invite-bloc') { commit(convidarParaBloco(state, control.dataset.contact)); return; }
    if (action === 'leave-bloc') { commit(tirarDoBloco(state, control.dataset.contact)); return; }
    if (action === 'dissolve-bloc') { commit(dissolverBloco(state)); return; }
    if (action === 'release-puppet') { commit(soltarComoFantoche(state, control.dataset.contact)); return; }
    if (action === 'donate-territory') {
      const ally = control.closest('.release-controls')?.querySelector('select')?.value;
      commit(doarTerritorio(state, control.dataset.contact, ally));
      return;
    }
    if (action === 'liberate') { commit(libertarPais(state, control.dataset.contact, control.dataset.keep === 'yes')); return; }
    if (action === 'break-pact') { commit(romperPacto(state, control.dataset.contact)); return; }
    if (action === 'pact-answer') { commit(responderPacto(state, control.dataset.accept === 'yes')); return; }
    if (action === 'trade-war') { commit(acaoGuerraComercial(state, control.dataset.kind, control.dataset.option)); return; }
    if (action === 'inspection') { commit(answerInspection(state, control.dataset.accept === 'yes')); return; }
    if (action === 'summit') { commit(answerSummit(state, control.dataset.option)); return; }
    if (action === 'opposition-bill') { commit(answerOppositionBill(state, control.dataset.choice)); return; }
    if (action === 'election-action') { commit(applyElectionAction(state, control.dataset.kind)); return; }
    if (action === 'unrest-action') { commit(applyUnrestAction(state, control.dataset.kind)); return; }
    if (action === 'city-story') { activeTab = 'history'; render(); return; }
    if (action === 'city-return') { activeTab = 'overview'; render(); return; }
    if (action === 'tax') { commit(changeTax(state, control.dataset.tax, Number(control.dataset.delta))); return; }
    if (action === 'slush-fund') { commit(desviarFundosParaCaixa2(state)); return; }
    if (action === 'leader-double') { commit(infiltrarSosiaLider(state, control.dataset.contact)); return; }
    if (action === 'treaty') { commit(proposeTreaty(state, control.dataset.contact)); return; }
    if (action === 'resource-import') { commit(importarRecursos(state, control.dataset.contact, control.dataset.resource, Number(control.dataset.amount))); return; }
    if (action === 'alliance') { window.criarLiga(control.dataset.contact); return; }
    if (action === 'war') { commit(startWar(state, control.dataset.contact)); return; }
    if (action === 'insult') { commit(insultarNacao(state, control.dataset.contact)); return; }
    if (action === 'peace') { commit(resolvePeaceTreaty(state, control.dataset.contact, control.dataset.choice)); return; }
    if (action === 'league-create') { commit(createLeague(state, 'Liga Global')); return; }
    if (action === 'league-invite') { commit(inviteToLeague(state, control.dataset.contact)); return; }
    if (action === 'sabotage') { commit(sabotar(state, control.dataset.contact)); return; }
    if (action === 'fund-rebels') { commit(financiarRebeldes(state, control.dataset.contact)); return; }
    if (action === 'cyber-attack') { commit(lancarCiberataque(state, control.dataset.contact)); return; }
    if (action === 'synthetic-virus') { commit(lancarVirusSintetico(state, control.dataset.contact)); return; }
    if (action === 'false-flag') { commit(executarFalsaBandeira(state, control.dataset.contact)); return; }
    if (action === 'nuclear-codes') { abrirCodigosNucleares(control.dataset.contact); return; }
    if (action === 'union-absorb') { commit(absorverPaisParaUniao(state, control.dataset.contact)); return; }
    if (action === 'socialist-revolution') { commit(decretarRevolucaoSocialista(state)); return; }
    if (action === 'constitution-open') { abrirModalConstituicao(); return; }
    if (action === 'auto-coup-open') { commit(executarAutoGolpe(state)); return; }
    if (action === 'sanction') { commit(imporSancao(state, control.dataset.contact)); return; }
    if (action === 'ultimatum') { commit(exigirAnexacao(state, control.dataset.contact)); return; }
    if (action === 'nuclear-strike') { commit(lancarAtaqueNuclear(state, control.dataset.contact)); return; }
    if (action === 'recruit') { commit(recrutarSoldado(state)); return; }
    if (action === 'equipment') { commit(comprarMaterialMilitar(state, control.dataset.kind)); return; }
    if (action === 'toggle-fold') {
      const branch = control.dataset.branch;
      militaryUi = { ...militaryUi, folds: { ...militaryUi.folds, [branch]: !militaryUi.folds[branch] } };
      writeUiPref('militaryFolds', militaryUi.folds);
      render();
      return;
    }
    if (action === 'buy-equipment') { commit(comprarItem(state, control.dataset.item)); return; }
    if (action === 'send-equipment') {
      const destination = root.querySelector(`[data-equip-dest="${control.dataset.item}"]`)?.value;
      commit(enviarEquipamento(state, control.dataset.item, destination));
      return;
    }
    if (action === 'recall-equipment') { commit(retirarEquipamento(state, control.dataset.contact, control.dataset.item)); return; }
    if (action === 'buy-tank') { commit(comprarBlindado(state)); return; }
    if (action === 'buy-ship') { commit(comprarNavio(state)); return; }
    if (action === 'buy-jet') { commit(comprarCaca(state)); return; }
    if (action === 'nuclear-plan') { commit(iniciarPlanoNuclear(state)); return; }
    if (action === 'nuclear') { commit(fundNuclear(state, control.dataset.kind, Number(control.dataset.amount))); return; }
    if (action === 'minister-hire') { commit(hireMinister(state, control.dataset.minister)); return; }
    if (action === 'minister-dismiss') { commit(dismissMinister(state, control.dataset.minister)); return; }
    if (action === 'coup') { commit(attemptAutogolpe(state)); return; }
    if (action === 'research') { commit(researchTechnology(state, control.dataset.technology)); return; }
    if (action === 'military-research') { commit(pesquisarTecnologiaMilitar(state, control.dataset.technology)); return; }
    if (action === 'automate-industry') { commit(automatizarIndustria(state)); return; }
    if (action === 'internal-project') { commit(construirProjetoInterno(state, control.dataset.project)); return; }
    if (action === 'mega-vault') { commit(construirMegaVault(state)); return; }
    if (action === 'wasteland-project') { commit(construirProjetoWasteland(state, control.dataset.project)); return; }
    if (action === 'wasteland-scout') { commit(enviarBatedoresWasteland(state, control.dataset.contact)); return; }
    if (action === 'dead-hand-project') { commit(iniciarProjetoMaoMorta(state)); return; }
    if (action === 'nationalize-megacorps') { commit(estatizarMegacorporacoes(state)); return; }
    if (action === 'negotiate') { commit(negotiate(state, control.dataset.bloc)); return; }
    if (action === 'vote') { commit(voteLaborLaw(state)); return; }
    if (action === 'open-law-vote') { window.abrirModalVotacao(control.dataset.law); return; }
    if (action === 'open-levels') { openLevels(); return; }
    if (action === 'profile-save') {
      const input = root.querySelector('[data-profile-name]');
      commit(updatePlayerProfile(state, { name: input?.value ?? '' }));
      return;
    }
    if (action === 'profile-restart-tutorial') {
      tutorial = restartTutorial();
      saveTutorial();
      updateTutorial();
      return;
    }
    if (action === 'profile-fullscreen') {
      const page = document.documentElement;
      if (document.fullscreenElement) void document.exitFullscreen?.();
      else void page.requestFullscreen?.().catch(() => {});
      return;
    }
    if (action === 'open-door') { commit({ ...state, door_prompt: true }); return; }
    if (action === 'open-layd') { openLaydPanel(); return; }
    if (action === 'advance') { commit(state.is_wasteland ? advanceDay(state) : advanceMonth(state)); return; }
    if (action === 'advance-days') { commit(advanceDay(state, Number(control.dataset.days) || 1)); return; }
    if (action === 'country') { activeTab = 'overview'; commit(createGameState(control.dataset.country, state.playerProfile)); return; }
    if (action === 'reset') { activeTab = 'overview'; commit(createGameState(state.country.id, state.playerProfile)); }
  });

  root.addEventListener('change', (event) => {
    if (isWarPhase(state)) {
      if (event.target.matches('[data-war-style]')) { mapUi.setupMode = event.target.value; mapUi.setupError = ''; render(); return; }
      if (event.target.matches('[data-war-count]')) {
        const count = Number(event.target.value);
        root.querySelectorAll('[data-war-name-row]').forEach((row) => { row.hidden = Number(row.dataset.warNameRow) >= (mapUi.setupMode === 'bots' ? 1 : count); });
      }
      if (event.target.matches('[data-war-source]')) {
        mapUi = { ...mapUi, attackSourceId: event.target.value };
        render();
        return;
      }
      if (event.target.matches('[data-war-country]')) {
        const countryId = event.target.value || null;
        const humanId = onlineInfo?.playerId ?? (state.missionMode?.playStyle === 'bots' ? 'player-1' : state.missionMode?.currentPlayerId);
        mapUi = countryId && getCountryOwner(state, countryId) === humanId
          ? { ...mapUi, attackSourceId: countryId, selected: null }
          : { ...mapUi, selected: countryId };
        render();
      }
      return;
    }
    if (event.target.matches('#shelter-build-slot')) {
      refreshShelterSlots();
      return;
    }
    if (event.target.matches('[data-action="budget"]')) {
      commit(setBudget(state, event.target.dataset.budget, Number(event.target.value)));
      return;
    }
    if (event.target.matches('[data-action="select-country"]')) {
      activeTab = 'overview';
      commit(createGameState(event.target.value, state.playerProfile));
      return;
    }
    if (event.target.matches('[data-profile-difficulty]')) {
      commit(updatePlayerProfile(state, { difficulty: event.target.value }));
      return;
    }
    if (event.target.matches('[data-profile-language]')) {
      commit(updatePlayerProfile(state, { language: event.target.value }));
      return;
    }
    if (event.target.matches('[data-profile-name]')) {
      commit(updatePlayerProfile(state, { name: event.target.value }));
      return;
    }
    if (event.target.matches('[data-profile-mute]')) {
      const settings = audio.setSettings({ muted: event.target.checked });
      saveAudio(settings);
      soundControl.innerHTML = soundControlView(settings);
      return;
    }
    if (event.target.matches('[data-profile-tutorial]')) {
      tutorial = setTutorialEnabled(tutorial, event.target.checked);
      saveTutorial();
    }
  });

  root.addEventListener('change', (event) => {
    if (event.target.matches('[data-war-attack-troops], [data-war-attack-dice], [data-war-continue-dice]')) { refreshWarOdds(); return; }
    if (event.target.matches('[data-image-quality]')) { writeUiPref('imageQuality', event.target.value); render(); return; }
    if (event.target.matches('[data-image-scale]')) { writeUiPref('uiScale', Number(event.target.value) / 100); render(); return; }
    if (!event.target.matches('[data-map-search]')) return;
    const fold = (text) => String(text).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
    const wanted = fold(event.target.value);
    const found = (state.world ?? state.geopolitics.contacts).find((item) => fold(item.name) === wanted) ?? (state.world ?? state.geopolitics.contacts).find((item) => wanted.length >= 3 && fold(item.name).startsWith(wanted));
    if (!found) return;
    const view = mapCountryCenter(found.id);
    mapUi = { ...mapUi, selected: found.id, zoom: Math.max(Number(mapUi.zoom) || 1, 4), ...(view ? { cx: view[0], cy: view[1] } : {}) };
    render();
    requestAnimationFrame(() => document.querySelector('.world-map-svg')?.scrollIntoView({ behavior: 'smooth', block: 'center' }));
  });

  // Atualiza as chances do War ao mexer em tropas ou dados, sem redesenhar a tela.
  // Botoes 1/2/3 do numero de dados: atualizam o campo escondido, o destaque e as chances.
  const setDicePick = (pick) => {
    const group = pick.closest('.war-dice-field');
    const input = group?.querySelector('input[type="hidden"]');
    if (!input) return;
    input.value = pick.dataset.dicePick;
    for (const button of group.querySelectorAll('[data-dice-pick]')) {
      const on = button === pick;
      button.classList.toggle('is-selected', on);
      button.setAttribute('aria-checked', String(on));
    }
    audio.play('click');
    refreshWarOdds();
  };
  const refreshWarOdds = () => {
    for (const box of root.querySelectorAll('[data-war-odds]')) {
      const continuing = box.dataset.mode === 'continue';
      const attacking = continuing ? Number(box.dataset.attacking) : Math.max(0, Math.floor(Number(root.querySelector('[data-war-attack-troops]')?.value) || 0));
      const dice = Number(root.querySelector(continuing ? '[data-war-continue-dice]' : '[data-war-attack-dice]')?.value) || 3;
      box.innerHTML = battleOddsHtml(attacking, Number(box.dataset.defenders), box.dataset.fortified === '1', dice);
    }
  };

  root.addEventListener('input', (event) => {
    if (event.target.matches('[data-war-attack-troops], [data-war-attack-dice], [data-war-continue-dice]')) { refreshWarOdds(); return; }
    if (event.target.matches('[data-action="diplomacy-search"]')) {
      diplomacyQuery = event.target.value;
      filterDiplomacyRows(root, diplomacyQuery);
      return;
    }
    if (event.target.matches('[data-profile-volume]')) {
      const settings = audio.setSettings({ volume: Number(event.target.value) / 100, muted: false });
      saveAudio(settings);
      soundControl.innerHTML = soundControlView(settings);
      const mute = root.querySelector('[data-profile-mute]');
      if (mute) mute.checked = false;
    }
  });

  // Atalhos 1, 2 e 3 escolhem o numero de dados (o foco costuma ficar no corpo da pagina, fora do #app).
  document.addEventListener('keydown', (event) => {
    if (!isWarPhase(state) || !['1', '2', '3'].includes(event.key) || event.ctrlKey || event.metaKey || event.altKey || event.target.matches?.('input, textarea, select')) return;
    const pick = root.querySelector(`.war-dice-picker [data-dice-pick="${event.key}"]`);
    if (pick) { event.preventDefault(); pick.click(); }
  });

  root.addEventListener('keydown', (event) => {
    if (!isWarPhase(state) || !['Enter', ' '].includes(event.key)) return;
    if (event.target.matches('.war-country')) { event.preventDefault(); event.target.dispatchEvent(new MouseEvent('click', { bubbles: true })); }
  });

  render();
  renderTitle();
  syncAudioMood();
  startFalloutCinematicIfNeeded();
  syncDiscoveries();
}
