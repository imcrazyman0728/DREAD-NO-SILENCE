(() => {
  // === DOM References ===
  const badgeEl = document.getElementById("connection-badge");
  const viewHome = document.getElementById("view-home");
  const viewRoom = document.getElementById("view-room");

  const tabHost = document.getElementById("tab-host");
  const tabJoin = document.getElementById("tab-join");
  const panelHost = document.getElementById("panel-host");
  const panelJoin = document.getElementById("panel-join");

  const hostForm = document.getElementById("host-form");
  const hostGmNameInput = document.getElementById("host-gm-name");
  const playerCountInput = document.getElementById("player-count");
  const btnDecPlayers = document.getElementById("btn-dec-players");
  const btnIncPlayers = document.getElementById("btn-inc-players");
  const slotsContainer = document.getElementById("player-slots-container");
  const hostErrorEl = document.getElementById("host-error");
  const btnStartHost = document.getElementById("btn-start-host");

  const joinForm = document.getElementById("join-form");
  const joinRoomIdInput = document.getElementById("join-room-id");
  const joinPlayerNameInput = document.getElementById("join-player-name");
  const joinErrorEl = document.getElementById("join-error");
  const btnJoinRoom = document.getElementById("btn-join-room");

  const displayRoomId = document.getElementById("display-room-id");
  const btnCopyCode = document.getElementById("btn-copy-code");
  const btnCopyLink = document.getElementById("btn-copy-link");
  const copyFeedback = document.getElementById("copy-feedback");
  const rosterCount = document.getElementById("roster-count");
  const rosterList = document.getElementById("roster-list");
  const rosterAddRow = document.getElementById("roster-add-row");
  const addPlayerNameInput = document.getElementById("add-player-name-input");
  const btnAddPlayer = document.getElementById("btn-add-player");
  const displayMyRole = document.getElementById("display-my-role");
  const btnLeaveRoom = document.getElementById("btn-leave-room");

  const gmControls = document.getElementById("gm-controls");
  const riggedDiceInput = document.getElementById("rigged-dice-input");
  const npcColorInput = document.getElementById("npc-color-input");
  const npcNameInput = document.getElementById("npc-name-input");
  const btnAddNpc = document.getElementById("btn-add-npc");
  const npcListEl = document.getElementById("npc-list");
  const speakerSelect = document.getElementById("speaker-select");
  const slowmodeInput = document.getElementById("slowmode-input");
  const colonyDangerInput = document.getElementById("colony-danger-input");
  const slowmodeBadge = document.getElementById("slowmode-badge");
  const deadStatusBadge = document.getElementById("dead-status-badge");
  const btnTriggerOmen = document.getElementById("btn-trigger-omen");
  const omenBanner = document.getElementById("omen-banner");
  const btnTriggerBoss = document.getElementById("btn-trigger-boss");
  const chapterTitleInput = document.getElementById("chapter-title-input");
  const chapterTitleColor = document.getElementById("chapter-title-color");
  const chapterSubtitleInput = document.getElementById("chapter-subtitle-input");
  const chapterSubtitleColor = document.getElementById("chapter-subtitle-color");
  const btnTriggerChapter = document.getElementById("btn-trigger-chapter");
  const btnOpenBattleMenu = document.getElementById("btn-open-battle-menu");
  const mapCard = document.getElementById("map-card");
  const battleCard = document.getElementById("battle-card");
  const battleBgmStatus = document.getElementById("battle-bgm-status");
  const bgmVolumeSlider = document.getElementById("bgm-volume-slider");
  const bgmVolumeVal = document.getElementById("bgm-volume-val");
  const btnGlobalBgmMute = document.getElementById("btn-global-bgm-mute");
  const globalBgmStatus = document.getElementById("global-bgm-status");
  const gmBgmUrl = document.getElementById("gm-bgm-url");
  const gmBgmStart = document.getElementById("gm-bgm-start");
  const gmBgmEnd = document.getElementById("gm-bgm-end");
  const btnGmBgmPlay = document.getElementById("btn-gm-bgm-play");
  const btnGmBgmStop = document.getElementById("btn-gm-bgm-stop");
  const battleFieldPill = document.getElementById("battle-field-pill");
  const colonyDangerPill = document.getElementById("colony-danger-pill");
  const battleRoundPill = document.getElementById("battle-round-pill");
  const battleTurnPill = document.getElementById("battle-turn-pill");
  const btnToggleForceControl = document.getElementById("btn-toggle-force-control");
  const battleForcedNotice = document.getElementById("battle-forced-notice");
  const btnBattleMute = document.getElementById("btn-battle-mute");
  const btnEndBattle = document.getElementById("btn-end-battle");
  const battleEnemyList = document.getElementById("battle-enemy-list");
  const battleAllyList = document.getElementById("battle-ally-list");
  const battleDicePool = document.getElementById("battle-dice-pool");
  const battleTurnControls = document.getElementById("battle-turn-controls");
  const btnBattleSkillMode = document.getElementById("btn-battle-skill-mode");
  const btnBattleAct = document.getElementById("btn-battle-act");
  const btnBattleGuard = document.getElementById("btn-battle-guard");
  const btnBattleExtinguish = document.getElementById("btn-battle-extinguish");
  const btnBattleFlee = document.getElementById("btn-battle-flee");
  const btnBattleEndTurn = document.getElementById("btn-battle-end-turn");
  const battleSkillBox = document.getElementById("battle-skill-box");
  const battleSkillSelect = document.getElementById("battle-skill-select");
  const battleTargetSelect = document.getElementById("battle-target-select");
  const btnExecBattleSkill = document.getElementById("btn-exec-battle-skill");
  const battleGmBar = document.getElementById("battle-gm-bar");
  const battleGmTarget = document.getElementById("battle-gm-target");
  const battleGmDmgType = document.getElementById("battle-gm-dmg-type");
  const battleGmDmg = document.getElementById("battle-gm-dmg");
  const btnGmDealDmg = document.getElementById("btn-gm-deal-dmg");
  const btnGmCounter = document.getElementById("btn-gm-counter");
  const battleGmDiceStat = document.getElementById("battle-gm-dice-stat");
  const battleGmDiceVal = document.getElementById("battle-gm-dice-val");
  const btnGmGiveDice = document.getElementById("btn-gm-give-dice");
  const btnGmTempTurn = document.getElementById("btn-gm-temp-turn");
  const battleGmAddUnit = document.getElementById("battle-gm-add-unit");
  const battleGmAddSide = document.getElementById("battle-gm-add-side");
  const btnGmAddToBattle = document.getElementById("btn-gm-add-to-battle");
  const battleSetupModal = document.getElementById("battle-setup-modal");
  const btnCloseBattleModal = document.getElementById("btn-close-battle-modal");
  const battleSetupForm = document.getElementById("battle-setup-form");
  const battlePickAllies = document.getElementById("battle-pick-allies");
  const battlePickEnemies = document.getElementById("battle-pick-enemies");
  const battleFieldType = document.getElementById("battle-field-type");
  const battleBgmUrl = document.getElementById("battle-bgm-url");
  const battleBgmStart = document.getElementById("battle-bgm-start");
  const battleBgmEnd = document.getElementById("battle-bgm-end");
  const battleAmbush = document.getElementById("battle-ambush");
  const battleNoEscape = document.getElementById("battle-no-escape");
  const battleIsBoss = document.getElementById("battle-is-boss");
  const battleSetupError = document.getElementById("battle-setup-error");
  const bossIntroOverlay = document.getElementById("boss-intro-overlay");
  const bossBanner = document.getElementById("boss-banner");
  const bossWarningTop = document.getElementById("boss-warning-top");
  const bossWarningBottom = document.getElementById("boss-warning-bottom");
  const bossWarningTopTrack = document.getElementById("boss-warning-top-track");
  const bossWarningBottomTrack = document.getElementById("boss-warning-bottom-track");
  const bossSmileLeft = document.getElementById("boss-smile-left");
  const bossSmileRight = document.getElementById("boss-smile-right");
  const bossTitleImg = document.getElementById("boss-title-img");
  const bossSubtitle = document.getElementById("boss-subtitle");
  const chapterIntroOverlay = document.getElementById("chapter-intro-overlay");
  const chapterIntroTitle = document.getElementById("chapter-intro-title");
  const chapterIntroSubtitle = document.getElementById("chapter-intro-subtitle");
  const typingIndicator = document.getElementById("typing-indicator");
  const btnExportSession = document.getElementById("btn-export-session");
  const btnImportSession = document.getElementById("btn-import-session");
  const importSessionFile = document.getElementById("import-session-file");
  const btnChatImage = document.getElementById("btn-chat-image");
  const chatImageFile = document.getElementById("chat-image-file");

  const btnExportLog = document.getElementById("btn-export-log");
  const btnImportLog = document.getElementById("btn-import-log");
  const importLogFile = document.getElementById("import-log-file");

  const sheetPlayerSelect = document.getElementById("sheet-player-select");
  const sheetReadonlyBadge = document.getElementById("sheet-readonly-badge");
  const btnToggleSheet = document.getElementById("btn-toggle-sheet");
  const sheetBody = document.getElementById("sheet-body");
  const sheetTabBtns = Array.from(document.querySelectorAll("[data-sheet-tab]"));
  const sheetPanelStats = document.getElementById("sheet-panel-stats");
  const sheetPanelPassives = document.getElementById("sheet-panel-passives");
  const sheetPanelSkills = document.getElementById("sheet-panel-skills");
  const sheetPanelItems = document.getElementById("sheet-panel-items");
  const passiveAddForm = document.getElementById("passive-add-form");
  const passivePresetRow = document.getElementById("passive-preset-row");
  const passivePresetSelect = document.getElementById("passive-preset-select");
  const btnGivePassivePreset = document.getElementById("btn-give-passive-preset");
  const nicotineToggleRow = document.getElementById("nicotine-toggle-row");
  const nicotineCravingCb = document.getElementById("nicotine-craving-cb");
  const caffeineToggleRow = document.getElementById("caffeine-toggle-row");
  const caffeineCravingCb = document.getElementById("caffeine-craving-cb");
  const houndNameRow = document.getElementById("hound-name-row");
  const houndNameInput = document.getElementById("hound-name-input");
  const passiveNameInput = document.getElementById("passive-name-input");
  const passiveDescInput = document.getElementById("passive-desc-input");
  const passiveFlavorInput = document.getElementById("passive-flavor-input");
  const btnAddPassive = document.getElementById("btn-add-passive");
  const passiveListEl = document.getElementById("passive-list");
  const skillPresetRow = document.getElementById("skill-preset-row");
  const skillPresetSelect = document.getElementById("skill-preset-select");
  const btnGiveSkillPreset = document.getElementById("btn-give-skill-preset");
  const skillAddForm = document.getElementById("skill-add-form");
  const skillNameInput = document.getElementById("skill-name-input");
  const skillEffectType = document.getElementById("skill-effect-type");
  const skillUseType = document.getElementById("skill-use-type");
  const skillDiceStat = document.getElementById("skill-dice-stat");
  const skillCountdownMax = document.getElementById("skill-countdown-max");
  const skillPowerInput = document.getElementById("skill-power-input");
  const skillDamageType = document.getElementById("skill-damage-type");
  const skillDescInput = document.getElementById("skill-desc-input");
  const skillFlavorInput = document.getElementById("skill-flavor-input");
  const btnAddSkill = document.getElementById("btn-add-skill");
  const skillListEl = document.getElementById("skill-list");
  const itemAddForm = document.getElementById("item-add-form");
  const weaponPresetRow = document.getElementById("weapon-preset-row");
  const weaponPresetSelect = document.getElementById("weapon-preset-select");
  const btnGiveWeaponPreset = document.getElementById("btn-give-weapon-preset");
  const itemNameInput = document.getElementById("item-name-input");
  const itemGrantType = document.getElementById("item-grant-type");
  const itemSkillEffect = document.getElementById("item-skill-effect");
  const itemSkillUse = document.getElementById("item-skill-use");
  const itemSkillStat = document.getElementById("item-skill-stat");
  const itemSkillCd = document.getElementById("item-skill-cd");
  const itemSkillPower = document.getElementById("item-skill-power");
  const itemSkillDmgType = document.getElementById("item-skill-dmg-type");
  const itemDescInput = document.getElementById("item-desc-input");
  const itemFlavorInput = document.getElementById("item-flavor-input");
  const btnAddItem = document.getElementById("btn-add-item");
  const itemListEl = document.getElementById("item-list");
  const sheetSectionInfo = document.getElementById("sheet-section-info");
  const sheetSectionStats = document.getElementById("sheet-section-stats");
  const sheetSectionSan = document.getElementById("sheet-section-san");
  const sheetSectionEnemy = document.getElementById("sheet-section-enemy");
  const sheetRenameRow = document.getElementById("sheet-rename-row");
  const sheetEntityName = document.getElementById("sheet-entity-name");
  const btnRenameEntity = document.getElementById("btn-rename-entity");
  const sheetInputs = Array.from(document.querySelectorAll("[data-sheet-field]"));

  const mapReadonlyBadge = document.getElementById("map-readonly-badge");
  const mapGmTopActions = document.getElementById("map-gm-top-actions");
  const btnUploadMap = document.getElementById("btn-upload-map");
  const mapImageFile = document.getElementById("map-image-file");
  const btnClearMap = document.getElementById("btn-clear-map");
  const btnToggleMapHidden = document.getElementById("btn-toggle-map-hidden");
  const btnToggleUncertainty = document.getElementById("btn-toggle-uncertainty");
  const uncertaintyRadiusWrap = document.getElementById("uncertainty-radius-wrap");
  const uncertaintyRadiusInput = document.getElementById("uncertainty-radius-input");
  const uncertaintyRadiusVal = document.getElementById("uncertainty-radius-val");
  const savedMapNameInput = document.getElementById("saved-map-name");
  const btnSaveMap = document.getElementById("btn-save-map");
  const savedMapSelect = document.getElementById("saved-map-select");
  const btnLoadSavedMap = document.getElementById("btn-load-saved-map");
  const btnDeleteSavedMap = document.getElementById("btn-delete-saved-map");
  const btnToggleMarkerHidden = document.getElementById("btn-toggle-marker-hidden");
  const mapHiddenVeil = document.getElementById("map-hidden-veil");
  const mapFogCanvas = document.getElementById("map-fog-canvas");
  const mapScaleInput = document.getElementById("map-scale-input");
  const mapScaleValue = document.getElementById("map-scale-value");
  const btnZoomOut = document.getElementById("btn-zoom-out");
  const btnZoomIn = document.getElementById("btn-zoom-in");
  const mapZoomLabel = document.getElementById("map-zoom-label");
  const btnToggleIso = document.getElementById("btn-toggle-iso");
  const btnResetMapView = document.getElementById("btn-reset-map-view");
  const btnToggleMap = document.getElementById("btn-toggle-map");
  const mapBody = document.getElementById("map-body");
  const mapViewport = document.getElementById("map-viewport");
  const mapIsoWrap = document.getElementById("map-iso-wrap");
  const mapGmControls = document.getElementById("map-gm-controls");
  const markerNameInput = document.getElementById("marker-name-input");
  const markerRoleSelect = document.getElementById("marker-role-select");
  const btnPickMarkerImg = document.getElementById("btn-pick-marker-img");
  const markerImageFile = document.getElementById("marker-image-file");
  const markerImgStatus = document.getElementById("marker-img-status");
  const btnAddMarker = document.getElementById("btn-add-marker");
  const enemyPresetSelect = document.getElementById("enemy-preset-select");
  const btnSpawnEnemyPreset = document.getElementById("btn-spawn-enemy-preset");
  const selectedMarkerBar = document.getElementById("selected-marker-bar");
  const selectedMarkerName = document.getElementById("selected-marker-name");
  const selectedMarkerSize = document.getElementById("selected-marker-size");
  const selectedMarkerSizeVal = document.getElementById("selected-marker-size-val");
  const btnDeleteMarker = document.getElementById("btn-delete-marker");
  const mapStage = document.getElementById("map-stage");
  const mapImage = document.getElementById("map-image");
  const mapPlaceholder = document.getElementById("map-placeholder");
  const mapMarkersLayer = document.getElementById("map-markers-layer");

  const markerContextMenu = document.getElementById("marker-context-menu");
  const ctxTypePlayer = document.getElementById("ctx-type-player");
  const ctxPlayerSelect = document.getElementById("ctx-player-select");
  const ctxTypeNpc = document.getElementById("ctx-type-npc");
  const ctxNpcSelect = document.getElementById("ctx-npc-select");
  const ctxTypeEnemyHumanoid = document.getElementById("ctx-type-enemy-humanoid");
  const ctxTypeEnemyParasite = document.getElementById("ctx-type-enemy-parasite");
  const ctxToggleMarkerHidden = document.getElementById("ctx-toggle-marker-hidden");

  const markerInspectMenu = document.getElementById("marker-inspect-menu");
  const inspectMenuTitle = document.getElementById("inspect-menu-title");
  const inspectBtnSheet = document.getElementById("inspect-btn-sheet");
  const inspectBtnPassives = document.getElementById("inspect-btn-passives");
  const inspectBtnSkills = document.getElementById("inspect-btn-skills");
  const inspectBtnItems = document.getElementById("inspect-btn-items");

  const sessionLog = document.getElementById("session-log");
  const chatForm = document.getElementById("chat-form");
  const chatInput = document.getElementById("chat-input");

  // === Application State ===
  const state = {
    peer: null,
    isHost: false,
    roomId: "",
    myName: "",
    gmName: "GM",
    // Host-only: [{ name: string, connected: boolean, peerId: string | null, sheet: object }]
    slots: [],
    // Host-only: Map<peerId, DataConnection>
    connections: new Map(),
    // Client-only: DataConnection to Host
    hostConn: null,
    // Host-only: Array<{ name: string, color: string, sheet: object }>
    npcs: [],
    // All: [{ time, kind, sender, isGm, isNpc, npcColor, text }]
    logHistory: [],
    // Selected character sheet key ("player:<name>" or "npc:<name>")
    selectedSheetKey: "",
    activeSheetTab: "stats",
    inspectTargetKey: "",
    // Tactical Map state
    mapState: {
      imageData: "",
      scale: 100,
      isometric: false,
      hiddenForPlayers: false,
      uncertainty: false,
      uncertaintyRadius: 20,
      markers: [],
    },
    savedMaps: [],
    mapView: {
      panX: 0,
      panY: 0,
      rotation: 0,
      zoom: 1,
    },
    pendingMarkerImage: "",
    selectedMarkerId: null,
    contextMarkerId: null,
    slowModeSeconds: 0,
    lastPlayerActionAt: 0,
    colonyCoreDanger: 0,
    bgmVolume: 75,
    ambientBgm: null,
    battle: {
      active: false,
      round: 1,
      phase: "ally",
      fieldType: "normal",
      turnOrder: [],
      turnIndex: 0,
      noEscape: false,
      forceControl: false,
      allies: [],
      enemies: [],
      unitStates: {},
      bgm: { videoId: "", startSec: 0, endSec: 0 },
    },
    selectedBattleDiceId: null,
    selectedBattleDiceIds: [],
    battleMuted: false,
  };

  const WEAPON_PRESETS = {
    손도끼: {
      name: "손도끼 [도끼]",
      grantType: "skill",
      weaponTag: "axe",
      effectType: "attack",
      useType: "set",
      diceStat: "str",
      diceCount: 1,
      countdownMax: 0,
      countdownCur: 0,
      power: 0,
      damageType: "slash",
      returnDiceOnHit: true,
      desc: "[도끼/참격] (세트된 값)만큼 물리 피해. [적중시] 세트한 주사위 반환.",
    },
    소방도끼: {
      name: "소방도끼 [도끼]",
      grantType: "skill",
      weaponTag: "axe",
      effectType: "attack",
      useType: "set",
      diceStat: "str",
      diceCount: 2,
      countdownMax: 0,
      countdownCur: 0,
      power: 0,
      damageType: "slash",
      severOn10Plus: true,
      desc: "[도끼/참격] 힘 주사위 2개 합만큼 물리 피해. [적중시] 10+ 피해 시 부위 절단.",
    },
    전기톱: {
      name: "전기톱 [도끼]",
      grantType: "skill",
      weaponTag: "axe",
      effectType: "attack",
      useType: "countdown",
      diceStat: "str",
      diceCount: 1,
      countdownMax: 5,
      countdownCur: 5,
      power: 7,
      fixedPowerOnly: true,
      damageType: "slash",
      applyStatusOnHit: "출혈 3",
      desc: "[도끼/참격] 카운트다운(5): 물리 피해 7, 출혈 3 부여.",
    },
    대걸레: {
      name: "대걸레 [창]",
      grantType: "skill",
      weaponTag: "spear",
      effectType: "attack",
      useType: "set",
      diceStat: "str_wis",
      diceCount: 1,
      maxDiceValue: 4,
      countdownMax: 0,
      countdownCur: 0,
      power: 0,
      damageType: "pierce",
      desc: "[창/관통] (무기 부적합) 4 이하 힘/지력 주사위 값만큼 물리 피해.",
    },
    "목제 창": {
      name: "목제 창 [창]",
      grantType: "skill",
      weaponTag: "spear",
      effectType: "attack",
      useType: "set",
      diceStat: "str_wis",
      diceCount: 1,
      countdownMax: 0,
      countdownCur: 0,
      power: 0,
      damageType: "pierce",
      desc: "[창/관통] 힘 또는 지력 주사위 값만큼 물리 피해.",
    },
    "쇠 꼬챙이": {
      name: "쇠 꼬챙이 [창]",
      grantType: "skill",
      weaponTag: "spear",
      effectType: "attack",
      useType: "set",
      diceStat: "str_wis",
      diceCount: 1,
      countdownMax: 0,
      countdownCur: 0,
      power: 0,
      damageType: "pierce",
      spearPierceOnThrow: true,
      desc: "[창/관통] 힘/지력 주사위 값만큼 물리 피해. [투창] 적중 시 '꿰뚫림' 부여.",
    },
    "쇠 파이프": {
      name: "쇠 파이프 [긴 둔기]",
      grantType: "skill",
      weaponTag: "long_blunt",
      effectType: "attack",
      useType: "set",
      diceStat: "str",
      diceCount: 1,
      countdownMax: 0,
      countdownCur: 0,
      power: 0,
      damageType: "blunt",
      critMultiplier: 3,
      desc: "[긴 둔기/타격/치명타×3] 힘 주사위 값만큼 물리 피해.",
    },
    "목제/철제 베트": {
      name: "목제/철제 베트 [긴 둔기]",
      grantType: "skill",
      weaponTag: "long_blunt",
      effectType: "attack",
      useType: "set",
      diceStat: "str",
      diceCount: 2,
      countdownMax: 0,
      countdownCur: 0,
      power: 0,
      damageType: "blunt",
      critMultiplier: 3,
      bluntSmashOn10Plus: true,
      desc: "[긴 둔기/타격/치명타×3] 힘 주사위 2개 합만큼 물리 피해. [적중시] 10+ 피해 시 박살.",
    },
    네일베트: {
      name: "네일베트 [긴 둔기]",
      grantType: "skill",
      weaponTag: "long_blunt",
      effectType: "attack",
      useType: "countdown",
      diceStat: "str",
      diceCount: 1,
      countdownMax: 8,
      countdownCur: 8,
      power: 12,
      fixedPowerOnly: true,
      damageType: "blunt",
      critMultiplier: 3,
      applyStatusesOnHit: ["출혈 2", "박살"],
      desc: "[긴 둔기/타격/치명타×3] 카운트다운(8): 물리 피해 12, 출혈 2·박살 부여.",
    },
    조약돌: {
      name: "조약돌 [짧은 둔기]",
      grantType: "skill",
      weaponTag: "short_blunt",
      effectType: "attack",
      useType: "set",
      diceStat: "str",
      diceCount: 1,
      maxDiceValue: 3,
      returnDiceOnHit: true,
      countdownMax: 0,
      countdownCur: 0,
      power: 0,
      damageType: "blunt",
      desc: "[짧은 둔기/타격] (무기 부적합) 3 이하 힘 주사위 값만큼 물리 피해. 공격 후 사용한 주사위 반환.",
    },
    프라이팬: {
      name: "프라이팬 [짧은 둔기]",
      grantType: "skill",
      weaponTag: "short_blunt",
      effectType: "attack",
      useType: "set",
      diceStat: "str",
      diceCount: 1,
      returnDiceOnHit: true,
      countdownMax: 0,
      countdownCur: 0,
      power: 0,
      damageType: "blunt",
      desc: "[짧은 둔기/타격] 세트된 힘 주사위 값만큼 물리 피해. 공격 후 사용한 주사위 반환.",
    },
    망치: {
      name: "망치 [짧은 둔기]",
      grantType: "skill",
      weaponTag: "short_blunt",
      effectType: "attack",
      useType: "set",
      diceStat: "str",
      diceCount: 1,
      returnDiceOnHit: true,
      destroyEnemyDieOn5Plus: true,
      countdownMax: 0,
      countdownCur: 0,
      power: 0,
      damageType: "blunt",
      desc: "[짧은 둔기/타격] 세트된 힘 주사위 값만큼 피해. 공격 후 주사위 반환. [적중시] 5+ 피해 시 적 주사위 1개 파괴.",
    },
    너클: {
      name: "너클 [짧은 둔기]",
      grantType: "skill",
      weaponTag: "short_blunt",
      effectType: "attack",
      useType: "countdown",
      diceStat: "str",
      diceCount: 1,
      countdownMax: 3,
      countdownCur: 3,
      power: 6,
      fixedPowerOnly: true,
      returnAllCountdownDice: true,
      damageType: "blunt",
      desc: "[짧은 둔기/타격] 카운트다운(3): 물리 피해 6. 수치 차감에 사용된 모든 주사위 반환.",
    },
    "스크류 드라이버/식칼": {
      name: "스크류 드라이버/식칼 [단검]",
      grantType: "skill",
      weaponTag: "dagger",
      effectType: "attack",
      useType: "set",
      diceStat: "agi",
      diceCount: 1,
      maxDiceValue: 3,
      countdownMax: 0,
      countdownCur: 0,
      power: 0,
      damageType: "pierce",
      desc: "[단검/관통/은신 확정치명타] (무기 부적합) 3 이하 민첩 주사위 값만큼 물리 피해.",
    },
    "사냥용 나이프": {
      name: "사냥용 나이프 [단검]",
      grantType: "skill",
      weaponTag: "dagger",
      effectType: "attack",
      useType: "set",
      diceStat: "agi",
      diceCount: 1,
      maxDiceValue: 3,
      maxUsesPerTurn: 2,
      bonusIfDiceValue3: 3,
      countdownMax: 0,
      countdownCur: 0,
      power: 0,
      damageType: "pierce",
      desc: "[단검/관통/턴당 2회] 3 이하 민첩 주사위 값만큼 물리 피해. 3눈 사용 시 +3 추가 피해.",
    },
    손목검: {
      name: "손목검 [단검]",
      grantType: "skill",
      weaponTag: "dagger",
      effectType: "attack",
      useType: "set",
      diceStat: "agi",
      diceCount: 1,
      maxDiceValue: 3,
      maxUsesPerTurn: 2,
      gainShieldEqualToDamage: true,
      countdownMax: 0,
      countdownCur: 0,
      power: 0,
      damageType: "pierce",
      desc: "[단검/관통/턴당 2회] 3 이하 민첩 주사위 값만큼 물리 피해 및 동일 수치 방어도 획득.",
    },
    "우산/회칼": {
      name: "우산/회칼 [도검]",
      grantType: "skill",
      weaponTag: "sword",
      effectType: "attack",
      useType: "set",
      diceStat: "str",
      diceCount: 1,
      maxDiceValue: 3,
      critBonus: 2,
      countdownMax: 0,
      countdownCur: 0,
      power: 0,
      damageType: "slash",
      desc: "[도검/참격/치명타+10%] (무기 부적합) 3 이하 힘 주사위 값만큼 물리 피해.",
    },
    마체테: {
      name: "마체테 [도검]",
      grantType: "skill",
      weaponTag: "sword",
      effectType: "attack",
      useType: "set",
      diceStat: "str_and_agi",
      diceCount: 2,
      critBonus: 2,
      macheteBleedFromAgi: true,
      countdownMax: 0,
      countdownCur: 0,
      power: 0,
      damageType: "slash",
      desc: "[도검/참격/치명타+10%] 힘·민첩 주사위 1개씩 세트: [힘]만큼 물리 피해, [민첩]만큼 출혈 부여.",
    },
    "수련용 진검": {
      name: "수련용 진검 [도검]",
      grantType: "skill",
      weaponTag: "sword",
      effectType: "attack",
      useType: "set",
      diceStat: "str_and_agi",
      diceCount: 2,
      critBonus: 2,
      countdownMax: 0,
      countdownCur: 0,
      power: 0,
      damageType: "slash",
      desc: "[도검/참격/치명타+10%] 힘·민첩 주사위 1개씩 세트: 두 주사위 합만큼 물리 피해.",
    },
    "글록 17": {
      name: "글록 17 [총기류]",
      grantType: "skill",
      weaponTag: "firearm",
      effectType: "attack",
      useType: "set",
      diceStat: "wis_agi",
      diceCount: 1,
      maxUsesPerTurn: 999,
      ammoMax: 17,
      ammoCur: 17,
      ammoType: "9x19mm",
      countdownMax: 0,
      countdownCur: 0,
      power: 0,
      damageType: "pierce",
      desc: "[총기/관통/원거리/턴당 무제한] 지력/민첩 주사위 값만큼 물리 피해 및 탄약 소비 (9x19mm 17발).",
    },
    K3: {
      name: "K3 [총기류]",
      grantType: "skill",
      weaponTag: "firearm",
      effectType: "attack",
      useType: "set",
      diceStat: "wis_and_agi",
      diceCount: 2,
      refundOneOnHit: true,
      ammoMax: 30,
      ammoCur: 30,
      ammoType: "7.62×63mm",
      countdownMax: 0,
      countdownCur: 0,
      power: 0,
      damageType: "pierce",
      desc: "[총기/관통/원거리] 지력·민첩 주사위 1개씩 세트: 합만큼 피해, 주사위 1개 반환, 합만큼 탄약 소비 (7.62×63mm 30발).",
    },
    "M1918 브라우닝": {
      name: "M1918 브라우닝 [총기류]",
      grantType: "skill",
      weaponTag: "firearm",
      effectType: "attack",
      useType: "set",
      diceStat: "wis_and_agi",
      diceCount: 2,
      critVsHumanoid: true,
      ammoMax: 20,
      ammoCur: 20,
      ammoType: "9x19mm",
      countdownMax: 0,
      countdownCur: 0,
      power: 0,
      damageType: "pierce",
      desc: "[총기/관통/원거리] 지력·민첩 주사위 합만큼 피해·탄약 소비. 인간형 대상 확정 크리티컬 (9x19mm 20발).",
    },
    "9x19mm 탄환": {
      name: "9x19mm",
      grantType: "ammo",
      ammoType: "9x19mm",
      quantity: 20,
      desc: "총기 재장전용 탄환 (9x19mm).",
    },
    "7.62×63mm 탄환": {
      name: "7.62×63mm",
      grantType: "ammo",
      ammoType: "7.62×63mm",
      quantity: 30,
      desc: "총기 재장전용 탄환 (7.62×63mm).",
    },
  };

  const ENEMY_EXP_TABLE = {
    보균체: 1,
    감염체: 2,
    구조체: 5,
    인간: 7,
    "B. P. W 발현자": 8,
    기둥: 10,
    "콜로니 코어": 15,
    우수종: 20,
  };

  const LEVEL_TABLE = [
    { level: 1, exp: 3, statPoints: 1, label: "스탯 포인트 +1" },
    { level: 2, exp: 5, maxSan: 2, label: "최대 정신력 +2" },
    { level: 3, exp: 7, label: "신규 스킬 습득" },
    { level: 4, exp: 10, statPoints: 2, label: "스탯 포인트 +2" },
    { level: 5, exp: 12, maxSan: 3, label: "최대 정신력 +3" },
    { level: 6, exp: 15, label: "신규 스킬 습득" },
    { level: 7, exp: 18, statPoints: 3, label: "스탯 포인트 +3" },
    { level: 8, exp: 20, maxSan: 5, label: "최대 정신력 +5" },
    { level: 9, exp: 25, label: "신규 스킬 습득" },
    { level: 10, exp: 30, label: "무기 숙달 스킬 습득" },
  ];

  const PERSONALITY_DEFS = {
    순수: {
      quote: "사그라지기 너무나도 쉬운 불씨.",
      passive: {
        name: "[일상] 순수",
        desc: "민첩 판정 보정치 +1. 전투 중 적 처치 시 해당 스킬을 같은 위력으로 다른 적에게 즉시 재사용 가능.",
      },
      engage: {
        name: "[인게이지] 순수",
        desc: "즉발 — 민첩 주사위 하나의 값을 1 상승시킨다.",
        effectType: "skill",
        useType: "instant",
        diceStat: "agi",
        personalityEffect: "pure_boost_agi",
      },
    },
    냉정: {
      quote: "효율을 추구하고 인간성을 버린 불씨.",
      passive: {
        name: "[일상] 냉정",
        desc: "지능 판정 보정치 +1. 전투 중 적에게 절단·꿰뚫림·박살을 부여할 때마다 6눈 주사위 1개를 얻음.",
      },
      engage: {
        name: "[인게이지] 냉정",
        desc: "카운트다운(8, 지력) — 발동 시 6눈 주사위 2개를 얻는다.",
        effectType: "util",
        useType: "countdown",
        diceStat: "wis",
        countdownMax: 8,
        personalityEffect: "calm_gain_two_6",
      },
    },
    광기: {
      quote: "미처버렸기에 더욱 살아가기 적합한 불씨.",
      passive: {
        name: "[일상] 광기",
        desc: "힘 판정 보정치 +1. 전투 중 피격 시 다음 턴 동안 무기에 '2회 사용 가능' 부여.",
      },
      engage: {
        name: "[인게이지] 광기",
        desc: "세트(힘) — 세트된 값만큼 정신력 피해를 받고, 다음 무기 피해량 +(세트된 값).",
        effectType: "skill",
        useType: "set",
        diceStat: "str",
        personalityEffect: "madness_san_for_dmg",
      },
    },
    활발: {
      quote: "재앙속에서 언젠가는 꺼질 불씨.",
      passive: {
        name: "[일상] 활발",
        desc: "대인 관계 판정 보정치 +2. 살아있는 인간을 처치할 때 정신력 피해를 더 많이 받음.",
      },
      engage: {
        name: "[인게이지] 활발",
        desc: "즉발 — 다른 플레이어에게 자신의 주사위 1개를 건네주고 그 주사윗값만큼 자신의 정신력 회복.",
        effectType: "skill",
        useType: "instant",
        targetAlly: true,
        personalityEffect: "lively_give_die",
      },
    },
    우울: {
      quote: "재앙에 가장 잘 어울리는 불씨.",
      passive: {
        name: "[일상] 우울",
        desc: "대인 관계 판정 보정치 -2. 살아있는 인간을 처치할 때 정신력 피해를 덜 받음.",
      },
      engage: {
        name: "[인게이지] 우울",
        desc: "즉발 — 다른 플레이어의 주사위 1개를 강탈하고 강탈한 주사윗값만큼 자신의 정신력 회복.",
        effectType: "skill",
        useType: "instant",
        targetAlly: true,
        personalityEffect: "gloomy_steal_die",
      },
    },
    공명: {
      quote: "꺼진 불씨.",
      passive: {
        name: "[일상] 공명",
        desc: "동화됨. 플레이어 처치 시 감염시킴. (자아를 잃고 종말자에게 공명한 기생체에게 인게이지는 없음)",
      },
      engage: null,
    },
  };

  const PASSIVE_PRESETS = {
    "직업 - 퇴역군인[북한]": {
      name: "직업 - 퇴역군인[북한]",
      desc: "[일상] 대인관계 판정 보정치 -1, 힘 판정 보정치 +1. [인게이지] 턴 시작 시 힘 또는 민첩 주사위 1개 값 +1.",
    },
    "성격 - 순수": {
      name: "성격 - 순수",
      desc: "[일상] 민첩 판정 보정치 +1. [인게이지] 전투 중 적 처치 시 해당 스킬을 같은 위력으로 다른 적에게 즉시 재사용 가능.",
    },
    "장애 - 니코틴 중독": {
      name: "장애 - 니코틴 중독",
      desc: "[일상] 니코틴을 통한 정신력 회복 효율 +2. [인게이지] 니코틴 6시간 이상 미흡입 시 모든 주사윗값 -1 (GM 토글).",
    },
    "직업 - 경찰": {
      name: "직업 - 경찰",
      desc: "[일상] 민첩 판정 시 힘 스탯 5당 보정치 +1. [인게이지] 총기류 사용 시 피해량 +1.",
    },
    "성격 - 활발": {
      name: "성격 - 활발",
      desc: "[일상] 대인관계 관련 판정 보정치 +2.",
    },
    "장애 - 외상성 하악골 결손": {
      name: "장애 - 외상성 하악골 결손",
      desc: "[일상] 고형물 음식 섭취 불가(액체 필요). [상시] 크리티컬 확률 -5%.",
    },
    "직업 - 편의점 알바생": {
      name: "직업 - 편의점 알바생",
      desc: "[일상] 대인관계 관련 판정 보정치 +1. [인게이지] 턴 시작 시 원하는 주사위 최대 2개 재굴림.",
    },
    "성격 - 우울": {
      name: "성격 - 우울",
      desc: "[일상] 대인관계 판정 보정치 -2, 살아있는 인간 처치 시 받는 정신력 피해 반감.",
    },
    "장애 - 아킬레스건 단축증": {
      name: "장애 - 아킬레스건 단축증",
      desc: "[일상] 민첩 판정 보정치 -1. [인게이지] 턴 시작 시 첫 번째로 굴린 민첩 주사위 값 -1.",
    },
    "직업 - 서예가": {
      name: "직업 - 서예가",
      desc: "[일상] 정신력 회복 효율 +2.",
    },
    "장애 - 카폐인 중독": {
      name: "장애 - 카폐인 중독",
      desc: "[일상] 카폐인을 통한 정신력 회복 효율 +2. [상시] 카폐인을 6시간 이상 섭취하지 못했다면 모든 주사윗값 -1 (GM 토글).",
    },
    "직업 - 개 조련사": {
      name: "직업 - 개 조련사",
      desc: "[일상] '아이리시 울프하운드' 보유. (이름은 유저가 자유롭게 설정 가능)",
    },
    "장애 - 대인기피증": {
      name: "장애 - 대인기피증",
      desc: "[일상] 대인관계 관련 판정 보정치 -2.",
    },
    "장애 - 첨단 공포증": {
      name: "장애 - 첨단 공포증",
      desc: "[일상] 참격, 관통 속성 무기 사용 불가. 참격, 관통 속성으로 공격 받을 때마다 정신력 피해를 3만큼 받음.",
    },
  };

  const SKILL_PRESETS = {
    "직업 - 서예가": {
      name: "직업 - 서예가",
      desc: "[격발] 모든 플레이어가 방어도를 2 얻음.",
      effectType: "skill",
      useType: "countdown",
      diceStat: "wis",
      diceCount: 1,
      countdownMax: 4,
      countdownCur: 4,
      power: 2,
      damageType: "none",
      passiveEffect: "calligrapher_all_shield_2",
    },
    "직업 - 개 조련사": {
      name: "직업 - 개 조련사",
      desc: "[발동] 플레이어 진영의 아이리시 울프하운드에게 힘 3 부여 (한 턴 피해량 +3, 턴 시작 시 초기화).",
      effectType: "skill",
      useType: "countdown",
      diceStat: "wis",
      diceCount: 1,
      countdownMax: 4,
      countdownCur: 4,
      power: 3,
      damageType: "none",
      passiveEffect: "dog_trainer_hound_might_3",
    },
    방어: {
      name: "방어",
      desc: "[격발] (세트된 값) 만큼 방어도를 얻음.",
      effectType: "skill",
      useType: "set",
      diceStat: "str",
      diceCount: 1,
      countdownMax: 0,
      countdownCur: 0,
      power: 0,
      damageType: "none",
    },
    예측: {
      name: "예측",
      desc: "[격발] (세트된 값) 만큼 방어도를 얻음.",
      effectType: "skill",
      useType: "set",
      diceStat: "wis",
      diceCount: 1,
      countdownMax: 0,
      countdownCur: 0,
      power: 0,
      damageType: "none",
    },
    회피: {
      name: "회피",
      desc: "[격발] (세트된 값) 만큼 방어도를 얻음.",
      effectType: "skill",
      useType: "set",
      diceStat: "agi",
      diceCount: 1,
      countdownMax: 0,
      countdownCur: 0,
      power: 0,
      damageType: "none",
    },
  };

  const ENEMY_PRESETS = {
    동화자: {
      enemyType: "parasite",
      enemyCategory: "보균체",
      hp: 6,
      maxHp: 6,
      ap: 1,
      passives: [],
      skills: [
        {
          name: "생존 본능",
          effectType: "util",
          useType: "countdown",
          diceStat: "any",
          countdownMax: 6,
          countdownCur: 6,
          power: 0,
          specialEffect: "retreat",
          desc: "[발동] 전장 퇴각.",
        },
      ],
    },
    "꿈틀거리는 동화자": {
      enemyType: "parasite",
      enemyCategory: "보균체",
      hp: 10,
      maxHp: 10,
      ap: 1,
      passives: [
        {
          name: "준비",
          desc: "[전투 시작] D6 하나 굴리고 즉시 '몸 말기' 사용.",
        },
      ],
      skills: [
        {
          name: "몸 말기",
          effectType: "skill",
          useType: "set",
          diceStat: "any",
          countdownMax: 0,
          countdownCur: 0,
          power: 0,
          desc: "[격발] (세트된 값) 만큼 방어도를 얻음.",
        },
        {
          name: "우화",
          effectType: "util",
          useType: "instant",
          diceStat: "any",
          countdownMax: 0,
          countdownCur: 0,
          power: 0,
          specialEffect: "evolve-spreader",
          desc: "[발동] 사망함. '확산자' 1체 소환.",
        },
      ],
    },
    확산자: {
      enemyType: "parasite",
      enemyCategory: "보균체",
      hp: 15,
      maxHp: 15,
      ap: 2,
      passives: [
        {
          name: "머릿 수 재기",
          desc: "[상시] 주변에 다른 기생체가 없다면, 다음 턴에 전장 퇴각. (밀폐된 공간에선 발동하지 않음.)",
        },
      ],
      skills: [
        {
          name: "튀어오르기",
          effectType: "attack",
          useType: "countdown",
          diceStat: "any",
          countdownMax: 4,
          countdownCur: 4,
          power: 3,
          fixedPowerOnly: true,
          desc: "[발동] 대상에게 3 물리 피해.",
        },
        {
          name: "깨물기",
          effectType: "attack",
          useType: "set",
          diceStat: "any",
          countdownMax: 0,
          countdownCur: 0,
          power: 0,
          maxDiceValue: 2,
          desc: "[격발] 대상에게 (세트된 값) 만큼 물리 피해. (2 이하 주사위만 사용 가능)",
        },
      ],
    },
    "감염된 입주민": {
      enemyType: "parasite",
      enemyCategory: "감염체",
      hp: 24,
      maxHp: 24,
      ap: 2,
      passives: [
        {
          name: "불안정 동화",
          desc: "[사망시] 처치한 플레이어가 힘 판정을 진행. 실패했다면 '걷는 머리' 1체 소환.",
        },
      ],
      skills: [
        {
          name: "할퀴기",
          effectType: "attack",
          useType: "set",
          diceStat: "any",
          countdownMax: 0,
          countdownCur: 0,
          power: 0,
          desc: "[격발] (세트된 값) 만큼 피해를 줌.",
        },
        {
          name: "물어뜯기",
          effectType: "attack",
          useType: "countdown",
          diceStat: "any",
          countdownMax: 5,
          countdownCur: 5,
          power: 3,
          fixedPowerOnly: true,
          applyStatusOnHit: "출혈 1",
          desc: "[발동] 3 피해를 줌. [적중시] 다음 턴에 출혈 1 부여.",
        },
      ],
    },
    "걷는 머리": {
      enemyType: "parasite",
      enemyCategory: "감염체",
      hp: 7,
      maxHp: 7,
      ap: 1,
      passives: [
        {
          name: "재빠름",
          desc: "[턴 시작] 방어도 3을 얻음. [2턴 경과] '생존본능' 사용.",
        },
      ],
      skills: [
        {
          name: "맹습",
          effectType: "attack",
          useType: "instant",
          diceStat: "any",
          countdownMax: 0,
          countdownCur: 0,
          power: 2,
          fixedPowerOnly: true,
          desc: "[발동] 2 피해를 줌.",
        },
        {
          name: "생존 본능",
          effectType: "util",
          useType: "countdown",
          diceStat: "any",
          countdownMax: 6,
          countdownCur: 6,
          power: 0,
          specialEffect: "retreat",
          desc: "[발동] 전장 퇴각.",
        },
      ],
    },
    "장님 거인": {
      enemyType: "parasite",
      enemyCategory: "구조체",
      epithet: "",
      hp: 22,
      maxHp: 22,
      ap: 2,
      isCorePart: true,
      passives: [
        {
          name: "감각적 복수",
          desc: "[턴 시작 시] 이전 턴에 피격 당한 횟수만큼 '돌진'을 무작위 대상에게 사용. ('왼팔'과 '오른팔'이 모두 파괴된 상태라면 발동하지 않음.)",
        },
        {
          name: "몸체 보호",
          desc: "[상시] '몸체'가 받는 피해량이 파괴되지 않은 팔의 갯수만큼 감소.",
        },
      ],
      skills: [
        {
          name: "돌진",
          effectType: "attack",
          useType: "instant",
          diceStat: "any",
          countdownMax: 0,
          countdownCur: 0,
          power: 2,
          fixedPowerOnly: true,
          desc: "[발동] 대상에게 2 물리 피해.",
        },
        {
          name: "크로스 가드",
          effectType: "skill",
          useType: "set",
          diceStat: "any",
          countdownMax: 0,
          countdownCur: 0,
          power: 0,
          specialEffect: "cross_guard",
          desc: "[격발] (세트된 값) × (남아있는 팔의 갯수) 만큼 방어도 얻음.",
        },
        {
          name: "몸풀기",
          effectType: "skill",
          useType: "set",
          diceStat: "any",
          maxDiceValue: 3,
          countdownMax: 0,
          countdownCur: 0,
          power: 0,
          specialEffect: "warm_up_arms",
          desc: "[격발] 이번 턴 동안 팔로 가하는 피해량이 (세트된 값) 만큼 상승. (3 이하)",
        },
      ],
      parts: [
        {
          name: "왼팔",
          hp: 30,
          maxHp: 30,
          ap: 1,
          shield: 0,
          powerBuff: 0,
          statuses: "",
          passives: [],
          skills: [
            {
              name: "타격",
              effectType: "attack",
              useType: "set",
              diceStat: "any",
              countdownMax: 0,
              countdownCur: 0,
              power: 0,
              damageType: "blunt",
              desc: "[격발] (세트된 값) 만큼 물리 피해를 줌.",
            },
            {
              name: "근육 경화",
              effectType: "skill",
              useType: "set",
              diceStat: "any",
              countdownMax: 0,
              countdownCur: 0,
              power: 0,
              desc: "[격발] (세트된 값) 만큼 방어도를 얻음.",
            },
          ],
        },
        {
          name: "오른팔",
          hp: 30,
          maxHp: 30,
          ap: 1,
          shield: 0,
          powerBuff: 0,
          statuses: "",
          passives: [],
          skills: [
            {
              name: "타격",
              effectType: "attack",
              useType: "set",
              diceStat: "any",
              countdownMax: 0,
              countdownCur: 0,
              power: 0,
              damageType: "blunt",
              desc: "[격발] (세트된 값) 만큼 물리 피해를 줌.",
            },
            {
              name: "근육 경화",
              effectType: "skill",
              useType: "set",
              diceStat: "any",
              countdownMax: 0,
              countdownCur: 0,
              power: 0,
              desc: "[격발] (세트된 값) 만큼 방어도를 얻음.",
            },
          ],
        },
      ],
    },
  };

  function createEnemyPresetMarker(presetKey, x = 50, y = 50) {
    const preset = ENEMY_PRESETS[presetKey];
    if (!preset) return null;
    const baseSheet = createDefaultSheet();
    const sheet = {
      ...baseSheet,
      hp: preset.hp,
      maxHp: preset.maxHp,
      ap: preset.ap,
      enemyCategory: preset.enemyCategory,
      epithet: preset.epithet || "",
      isCorePart: Boolean(preset.isCorePart),
      passives: preset.passives.map((p) => ({ ...p })),
      skills: preset.skills.map((s) => ({ ...s })),
      parts: Array.isArray(preset.parts)
        ? JSON.parse(JSON.stringify(preset.parts))
        : [],
    };
    const sameCount = state.mapState.markers.filter((m) =>
      m.name.startsWith(presetKey)
    ).length;
    const displayName =
      sameCount > 0 ? `${presetKey} ${sameCount + 1}` : presetKey;
    const id = `mk-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    const marker = {
      id,
      name: displayName,
      role: "enemy",
      enemyType: preset.enemyType,
      enemySheet: sheet,
      linkedTarget: "",
      hiddenForPlayers: true,
      imageData: "",
      x,
      y,
      size: 48,
    };
    state.mapState.markers.push(marker);
    return marker;
  }

  function createDefaultSheet() {
    return {
      gender: "",
      job: "",
      birthAndAge: "",
      personality: "",
      personalityType: "none",
      calmCdCur: 8,
      calligrapherCdCur: 4,
      dogTrainerCdCur: 4,
      houndName: "아이리시 울프하운드",
      powerBuff: 0,
      nicotineCraving: false,
      caffeineCraving: false,
      hasCold: "false",
      hungerStage: 0,
      str: 10,
      wis: 10,
      agi: 10,
      hp: 20,
      maxHp: 20,
      san: 20,
      maxSan: 20,
      level: 0,
      exp: 0,
      statPoints: 0,
      shield: 0,
      imminentDeath: 0,
      infection: 0,
      statuses: "",
      slashAcc: 0,
      pierceAcc: 0,
      bluntAcc: 0,
      enemyCategory: "보균체",
      epithet: "",
      ap: 2,
      passives: [],
      skills: [],
      items: [],
    };
  }

  function sanitizeSheetPatch(patch) {
    const clean = {};
    if (!patch || typeof patch !== "object") return clean;
    const textFields = [
      "gender",
      "job",
      "birthAndAge",
      "personality",
      "personalityType",
      "hasCold",
      "statuses",
      "enemyCategory",
      "epithet",
    ];
    const numFields = [
      "str",
      "wis",
      "agi",
      "hp",
      "maxHp",
      "san",
      "maxSan",
      "level",
      "exp",
      "statPoints",
      "shield",
      "imminentDeath",
      "infection",
      "hungerStage",
      "ap",
    ];

    textFields.forEach((key) => {
      if (key in patch) clean[key] = String(patch[key] ?? "").slice(0, 100);
    });
    numFields.forEach((key) => {
      if (key in patch) {
        let num = Number(patch[key]);
        num = Number.isFinite(num) ? Math.trunc(num) : 0;
        if (key === "infection") num = Math.max(0, Math.min(3, num));
        if (key === "hungerStage") num = Math.max(0, Math.min(4, num));
        if (key === "ap") num = Math.max(1, Math.min(10, num));
        if (key === "level") num = Math.max(0, Math.min(10, num));
        if (
          ["exp", "statPoints", "shield", "imminentDeath"].includes(key)
        ) {
          num = Math.max(0, num);
        }
        clean[key] = num;
      }
    });
    return clean;
  }

  // === Utilities ===
  function setBadge(status, text) {
    badgeEl.className = `badge badge-${status}`;
    badgeEl.textContent = text;
  }

  function showError(el, msg) {
    el.textContent = msg;
    el.classList.remove("hidden");
  }

  function clearError(el) {
    el.textContent = "";
    el.classList.add("hidden");
  }

  function generateRoomCode() {
    const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    let code = "";
    for (let i = 0; i < 4; i++) {
      code += chars[Math.floor(Math.random() * chars.length)];
    }
    return `DREAD-${code}`;
  }

  function formatTime() {
    const now = new Date();
    return now.toTimeString().slice(0, 5);
  }

  function sanitizeHexColor(color) {
    return typeof color === "string" && /^#[0-9a-fA-F]{6}$/.test(color)
      ? color
      : "#6fd6c4";
  }

  function isPlayerDead(slot) {
    const sheet = slot?.sheet;
    return Number(sheet?.hp) <= 0 || Number(sheet?.infection) >= 3;
  }

  function isPlayerSpectator(slot) {
    return Boolean(slot?.spectator);
  }

  function isMyCharacterDead() {
    if (state.isHost) return false;
    const mySlot = state.slots.find((s) => s.name === state.myName);
    return isPlayerDead(mySlot);
  }

  function isMyCharacterSpectator() {
    if (state.isHost) return false;
    const mySlot = state.slots.find((s) => s.name === state.myName);
    return isPlayerSpectator(mySlot);
  }

  function updateDeadStateUI() {
    const dead = isMyCharacterDead();
    const spec = isMyCharacterSpectator();
    const blocked = dead || spec;
    deadStatusBadge.textContent = dead
      ? "사망 (주사위 불가)"
      : spec
      ? "관전 (주사위 불가)"
      : "";
    deadStatusBadge.classList.toggle("hidden", !blocked);
    document.querySelectorAll(".dice-btn").forEach((btn) => {
      btn.disabled = blocked;
    });
  }

  function appendLog({
    id = "",
    kind = "chat",
    sender = "",
    isGm = false,
    isNpc = false,
    isDead = false,
    isSpectator = false,
    edited = false,
    npcColor = "",
    text = "",
    imageData = "",
    time = formatTime(),
    skipScroll = false,
  }) {
    const msgId =
      id || `msg-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    const resolvedNpcColor = isNpc ? sanitizeHexColor(npcColor) : "";
    const entryObj = {
      id: msgId,
      time,
      kind,
      sender,
      isGm,
      isNpc,
      isDead: Boolean(isDead),
      isSpectator: Boolean(isSpectator),
      edited: Boolean(edited),
      npcColor: resolvedNpcColor,
      text,
      imageData: imageData || "",
    };
    state.logHistory.push(entryObj);

    const row = document.createElement("div");
    row.className = `log-entry${isDead ? " is-dead" : ""}${isSpectator ? " is-spectator" : ""}`;
    row.dataset.msgId = msgId;

    const timeSpan = document.createElement("span");
    timeSpan.className = "log-time";
    timeSpan.textContent = `[${time}]`;
    row.appendChild(timeSpan);

    const senderClass = `log-sender${isGm ? " is-gm" : ""}${isNpc ? " is-npc" : ""}`;

    if (kind === "system") {
      const msgSpan = document.createElement("span");
      msgSpan.className = "log-system";
      msgSpan.textContent = text;
      row.appendChild(msgSpan);
    } else if (kind === "dice") {
      const senderSpan = document.createElement("span");
      senderSpan.className = senderClass;
      senderSpan.textContent = isNpc ? `[NPC] ${sender}` : sender;
      if (resolvedNpcColor) senderSpan.style.color = resolvedNpcColor;
      const msgSpan = document.createElement("span");
      msgSpan.className = "log-dice";
      msgSpan.textContent = text;
      row.appendChild(senderSpan);
      row.appendChild(msgSpan);
    } else if (kind === "image") {
      const senderSpan = document.createElement("span");
      senderSpan.className = senderClass;
      senderSpan.textContent = `${isNpc ? `[NPC] ${sender}` : sender}:`;
      if (resolvedNpcColor) senderSpan.style.color = resolvedNpcColor;
      row.appendChild(senderSpan);

      if (text) {
        const msgSpan = document.createElement("span");
        msgSpan.className = "log-text";
        msgSpan.textContent = text;
        if (resolvedNpcColor && !isDead) msgSpan.style.color = resolvedNpcColor;
        row.appendChild(msgSpan);
      }

      if (imageData) {
        const imgWrap = document.createElement("div");
        imgWrap.className = "log-image-wrap";
        const img = document.createElement("img");
        img.className = "log-image";
        img.src = imageData;
        img.alt = "채팅 이미지";
        img.addEventListener("click", () => {
          const win = window.open();
          if (win) {
            win.document.write(
              `<body style="margin:0;background:#0b0d12;display:flex;align-items:center;justify-content:center;min-height:100vh;"><img src="${imageData}" style="max-width:100%;max-height:100vh;"/></body>`
            );
          }
        });
        imgWrap.appendChild(img);
        row.appendChild(imgWrap);
      }
    } else {
      const senderSpan = document.createElement("span");
      senderSpan.className = senderClass;
      senderSpan.textContent = `${isNpc ? `[NPC] ${sender}` : sender}:`;
      const msgSpan = document.createElement("span");
      msgSpan.className = "log-text";
      msgSpan.textContent = text;
      if (resolvedNpcColor && !isDead) {
        senderSpan.style.color = resolvedNpcColor;
        msgSpan.style.color = resolvedNpcColor;
      }
      row.appendChild(senderSpan);
      row.appendChild(msgSpan);
    }

    if (edited) {
      const edTag = document.createElement("span");
      edTag.className = "log-edited-tag";
      edTag.textContent = "(수정됨)";
      row.appendChild(edTag);
    }

    const canModifyMsg =
      (kind === "chat" || kind === "image") &&
      (state.isHost || (!isGm && !isNpc && sender === state.myName));
    if (canModifyMsg) {
      const actions = document.createElement("span");
      actions.className = "log-actions";

      const editBtn = document.createElement("button");
      editBtn.type = "button";
      editBtn.className = "log-action-btn";
      editBtn.textContent = "수정";
      editBtn.addEventListener("click", () => {
        const curEntry = state.logHistory.find((h) => h.id === msgId);
        const curText = curEntry ? curEntry.text : text;
        const next = prompt("메시지 수정:", curText);
        if (next === null) return;
        const trimmed = next.trim();
        if (!trimmed && kind === "chat") return;
        if (state.isHost) {
          applyMessageEdit(msgId, trimmed);
          broadcast({ type: "msg-edit", id: msgId, text: trimmed });
        } else if (state.hostConn && state.hostConn.open) {
          state.hostConn.send({ type: "msg-edit", id: msgId, text: trimmed });
        }
      });

      const delBtn = document.createElement("button");
      delBtn.type = "button";
      delBtn.className = "log-action-btn is-delete";
      delBtn.textContent = "삭제";
      delBtn.addEventListener("click", () => {
        if (state.isHost) {
          applyMessageDelete(msgId);
          broadcast({ type: "msg-delete", id: msgId });
        } else if (state.hostConn && state.hostConn.open) {
          state.hostConn.send({ type: "msg-delete", id: msgId });
        }
      });

      actions.appendChild(editBtn);
      actions.appendChild(delBtn);
      row.appendChild(actions);
    }

    sessionLog.appendChild(row);
    if (!skipScroll) {
      sessionLog.scrollTop = sessionLog.scrollHeight;
    }
  }

  function applyMessageEdit(msgId, newText) {
    const entry = state.logHistory.find((h) => h.id === msgId);
    if (entry) {
      entry.text = newText;
      entry.edited = true;
    }
    const row = sessionLog.querySelector(`.log-entry[data-msg-id="${CSS.escape(msgId)}"]`);
    if (!row) return;
    let textEl = row.querySelector(".log-text");
    if (!textEl) {
      textEl = document.createElement("span");
      textEl.className = "log-text";
      const imgWrap = row.querySelector(".log-image-wrap");
      if (imgWrap) {
        row.insertBefore(textEl, imgWrap);
      } else {
        row.appendChild(textEl);
      }
    }
    textEl.textContent = newText;
    if (!row.querySelector(".log-edited-tag")) {
      const edTag = document.createElement("span");
      edTag.className = "log-edited-tag";
      edTag.textContent = "(수정됨)";
      const actionsEl = row.querySelector(".log-actions");
      if (actionsEl) {
        row.insertBefore(edTag, actionsEl);
      } else {
        row.appendChild(edTag);
      }
    }
  }

  function applyMessageDelete(msgId) {
    state.logHistory = state.logHistory.filter((h) => h.id !== msgId);
    const row = sessionLog.querySelector(`.log-entry[data-msg-id="${CSS.escape(msgId)}"]`);
    if (row) row.remove();
  }

  // === Tab & Slot UI ===
  function switchTab(mode) {
    const isHostTab = mode === "host";
    tabHost.classList.toggle("active", isHostTab);
    tabJoin.classList.toggle("active", !isHostTab);
    tabHost.setAttribute("aria-selected", String(isHostTab));
    tabJoin.setAttribute("aria-selected", String(!isHostTab));
    panelHost.classList.toggle("active", isHostTab);
    panelJoin.classList.toggle("active", !isHostTab);
  }

  function renderSlotInputs(count) {
    const clamped = Math.max(1, Math.min(12, Number(count) || 1));
    playerCountInput.value = clamped;

    const existingValues = Array.from(
      slotsContainer.querySelectorAll("input")
    ).map((inp) => inp.value);

    slotsContainer.innerHTML = "";
    for (let i = 0; i < clamped; i++) {
      const wrap = document.createElement("div");
      wrap.className = "slot-input-wrap";

      const lbl = document.createElement("span");
      lbl.className = "slot-label";
      lbl.textContent = `플레이어 ${i + 1}`;

      const inp = document.createElement("input");
      inp.type = "text";
      inp.maxLength = 24;
      inp.required = true;
      inp.placeholder = `플레이어 ${i + 1} 이름`;
      inp.value = existingValues[i] !== undefined ? existingValues[i] : `플레이어 ${i + 1}`;

      wrap.appendChild(lbl);
      wrap.appendChild(inp);
      slotsContainer.appendChild(wrap);
    }
  }

  tabHost.addEventListener("click", () => switchTab("host"));
  tabJoin.addEventListener("click", () => switchTab("join"));

  btnDecPlayers.addEventListener("click", () => {
    renderSlotInputs(Number(playerCountInput.value) - 1);
  });
  btnIncPlayers.addEventListener("click", () => {
    renderSlotInputs(Number(playerCountInput.value) + 1);
  });
  playerCountInput.addEventListener("change", () => {
    renderSlotInputs(playerCountInput.value);
  });

  // === Room View Rendering ===
  function enterRoomView() {
    viewHome.classList.remove("active");
    viewRoom.classList.add("active");
    displayRoomId.textContent = state.roomId;
    displayMyRole.textContent = state.isHost
      ? `${state.gmName} (호스트 / GM)`
      : `${state.myName} (플레이어)`;
    sessionLog.innerHTML = "";
    state.logHistory = [];

    gmControls.classList.toggle("hidden", !state.isHost);
    speakerSelect.classList.toggle("hidden", !state.isHost);
    btnImportLog.classList.toggle("hidden", !state.isHost);
    rosterAddRow.classList.toggle("hidden", !state.isHost);
    if (state.isHost) {
      riggedDiceInput.value = "";
      slowmodeInput.value = state.slowModeSeconds;
      colonyDangerInput.value = state.colonyCoreDanger;
      renderNpcControls();
      state.selectedSheetKey = state.slots[0]
        ? `player:${state.slots[0].name}`
        : "";
    } else {
      state.selectedSheetKey = `player:${state.myName}`;
    }
    state.lastPlayerActionAt = 0;
    updateSlowmodeBadge();
    updateDeadStateUI();
    sheetBody.classList.remove("hidden");
    btnToggleSheet.textContent = "접기";
    renderCharacterSheet();

    mapReadonlyBadge.classList.toggle("hidden", state.isHost);
    mapGmTopActions.classList.toggle("hidden", !state.isHost);
    mapGmControls.classList.toggle("hidden", !state.isHost);
    mapBody.classList.remove("hidden");
    btnToggleMap.textContent = "접기";
    state.selectedMarkerId = null;
    state.pendingMarkerImage = "";
    state.mapView = { panX: 0, panY: 0, rotation: 0, zoom: 1 };
    markerImgStatus.textContent = "기본 아이콘";
    renderSavedMapsSelect();
    renderMap();
    renderBattleArena();
  }

  // === Tactical Map & Markers (GM Only Edit) ===
  function compressImageFile(file, maxDim, mimeType, quality) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        const img = new Image();
        img.onload = () => {
          let { width, height } = img;
          if (width > maxDim || height > maxDim) {
            const ratio = Math.min(maxDim / width, maxDim / height);
            width = Math.round(width * ratio);
            height = Math.round(height * ratio);
          }
          const canvas = document.createElement("canvas");
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext("2d");
          ctx.drawImage(img, 0, 0, width, height);
          resolve(canvas.toDataURL(mimeType, quality));
        };
        img.onerror = reject;
        img.src = reader.result;
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  }

  function syncMapToAll() {
    if (!state.isHost) return;
    broadcast({ type: "map-sync", mapState: state.mapState });
  }

  let mapDragSyncTimer = null;
  function scheduleMapSync() {
    if (mapDragSyncTimer) return;
    mapDragSyncTimer = setTimeout(() => {
      mapDragSyncTimer = null;
      syncMapToAll();
    }, 60);
  }

  function renderSelectedMarkerBar() {
    if (!state.isHost || !state.selectedMarkerId) {
      selectedMarkerBar.classList.add("hidden");
      return;
    }
    const marker = state.mapState.markers.find(
      (m) => m.id === state.selectedMarkerId
    );
    if (!marker) {
      state.selectedMarkerId = null;
      selectedMarkerBar.classList.add("hidden");
      return;
    }
    selectedMarkerBar.classList.remove("hidden");
    const roleLabel =
      marker.role === "enemy"
        ? `적 (${marker.enemyType === "parasite" ? "기생체형" : "인간형"})`
        : marker.role === "npc"
        ? `NPC${marker.linkedTarget ? `: ${marker.linkedTarget}` : ""}`
        : `플레이어${marker.linkedTarget ? `: ${marker.linkedTarget}` : ""}`;
    selectedMarkerName.textContent = `선택됨: ${marker.name} (${roleLabel})${
      marker.hiddenForPlayers ? " [숨김]" : ""
    }`;
    selectedMarkerSize.value = marker.size;
    selectedMarkerSizeVal.textContent = `${marker.size}px`;
    btnToggleMarkerHidden.textContent = marker.hiddenForPlayers
      ? "플레이어에게 보이기"
      : "플레이어에게 숨기기";
  }

  function closeMarkerContextMenu() {
    markerContextMenu.classList.add("hidden");
    state.contextMarkerId = null;
  }

  function closeMarkerInspectMenu() {
    markerInspectMenu.classList.add("hidden");
    state.inspectTargetKey = "";
  }

  function openMarkerInspectMenu(marker, targetKey, clientX, clientY) {
    closeMarkerContextMenu();
    state.inspectTargetKey = targetKey;
    inspectMenuTitle.textContent = marker.linkedTarget
      ? `${marker.name} (${marker.linkedTarget})`
      : marker.name;
    markerInspectMenu.classList.remove("hidden");

    const menuWidth = 210;
    const menuHeight = 165;
    const left = Math.min(clientX, window.innerWidth - menuWidth - 12);
    const top = Math.min(clientY, window.innerHeight - menuHeight - 12);
    markerInspectMenu.style.left = `${Math.max(8, left)}px`;
    markerInspectMenu.style.top = `${Math.max(8, top)}px`;
  }

  function selectInspectedTab(tab) {
    if (!state.inspectTargetKey) return;
    state.selectedSheetKey = state.inspectTargetKey;
    state.activeSheetTab = tab;
    sheetBody.classList.remove("hidden");
    btnToggleSheet.textContent = "접기";
    renderCharacterSheet();
    closeMarkerInspectMenu();
  }

  inspectBtnSheet.addEventListener("click", () => selectInspectedTab("stats"));
  inspectBtnPassives.addEventListener("click", () =>
    selectInspectedTab("passives")
  );
  inspectBtnSkills.addEventListener("click", () => selectInspectedTab("skills"));
  inspectBtnItems.addEventListener("click", () => selectInspectedTab("items"));

  function openMarkerContextMenu(marker, clientX, clientY) {
    state.contextMarkerId = marker.id;

    ctxTypePlayer.classList.toggle("active", marker.role === "player");
    ctxTypeNpc.classList.toggle("active", marker.role === "npc");
    ctxTypeEnemyHumanoid.classList.toggle(
      "active",
      marker.role === "enemy" && marker.enemyType !== "parasite"
    );
    ctxTypeEnemyParasite.classList.toggle(
      "active",
      marker.role === "enemy" && marker.enemyType === "parasite"
    );
    ctxToggleMarkerHidden.textContent = marker.hiddenForPlayers
      ? "플레이어에게 보이기"
      : "플레이어에게 숨기기";

    ctxPlayerSelect.innerHTML = "";
    const pPlaceholder = document.createElement("option");
    pPlaceholder.value = "";
    pPlaceholder.textContent = "-- 플레이어 선택 --";
    ctxPlayerSelect.appendChild(pPlaceholder);
    state.slots.forEach((s) => {
      const opt = document.createElement("option");
      opt.value = s.name;
      opt.textContent = s.name;
      ctxPlayerSelect.appendChild(opt);
    });
    ctxPlayerSelect.value =
      marker.role === "player" && marker.linkedTarget ? marker.linkedTarget : "";

    ctxNpcSelect.innerHTML = "";
    const nPlaceholder = document.createElement("option");
    nPlaceholder.value = "";
    nPlaceholder.textContent =
      state.npcs.length > 0 ? "-- NPC 선택 --" : "(등록된 NPC 없음)";
    ctxNpcSelect.appendChild(nPlaceholder);
    state.npcs.forEach((n) => {
      const opt = document.createElement("option");
      opt.value = n.name;
      opt.textContent = n.name;
      ctxNpcSelect.appendChild(opt);
    });
    ctxNpcSelect.value =
      marker.role === "npc" && marker.linkedTarget ? marker.linkedTarget : "";

    markerContextMenu.classList.remove("hidden");
    const menuWidth = 240;
    const menuHeight = 270;
    const left = Math.min(clientX, window.innerWidth - menuWidth - 12);
    const top = Math.min(clientY, window.innerHeight - menuHeight - 12);
    markerContextMenu.style.left = `${Math.max(8, left)}px`;
    markerContextMenu.style.top = `${Math.max(8, top)}px`;
  }

  function applyMarkerRole(role, linkedTarget = "", enemyType = "humanoid") {
    if (!state.isHost || !state.contextMarkerId) return;
    const marker = state.mapState.markers.find(
      (m) => m.id === state.contextMarkerId
    );
    if (!marker) return;

    marker.role = role;
    marker.linkedTarget = linkedTarget;
    if (role === "enemy") {
      marker.enemyType = enemyType;
      if (!marker.enemySheet) marker.enemySheet = createDefaultSheet();
      state.selectedSheetKey = `enemy:${marker.id}`;
    } else if (role === "player" && linkedTarget) {
      state.selectedSheetKey = `player:${linkedTarget}`;
    } else if (role === "npc" && linkedTarget) {
      state.selectedSheetKey = `npc:${linkedTarget}`;
    }

    closeMarkerContextMenu();
    renderMap();
    renderCharacterSheet();
    syncMapToAll();
  }

  ctxTypePlayer.addEventListener("click", () => {
    const target = ctxPlayerSelect.value || state.slots[0]?.name || "";
    applyMarkerRole("player", target);
  });

  ctxPlayerSelect.addEventListener("change", () => {
    if (ctxPlayerSelect.value) {
      applyMarkerRole("player", ctxPlayerSelect.value);
    }
  });

  ctxTypeNpc.addEventListener("click", () => {
    const target = ctxNpcSelect.value || state.npcs[0]?.name || "";
    applyMarkerRole("npc", target);
  });

  ctxNpcSelect.addEventListener("change", () => {
    if (ctxNpcSelect.value) {
      applyMarkerRole("npc", ctxNpcSelect.value);
    }
  });

  ctxTypeEnemyHumanoid.addEventListener("click", () => {
    applyMarkerRole("enemy", "", "humanoid");
  });

  ctxTypeEnemyParasite.addEventListener("click", () => {
    applyMarkerRole("enemy", "", "parasite");
  });

  ctxToggleMarkerHidden.addEventListener("click", () => {
    if (!state.isHost || !state.contextMarkerId) return;
    const marker = state.mapState.markers.find(
      (m) => m.id === state.contextMarkerId
    );
    if (!marker) return;
    marker.hiddenForPlayers = !marker.hiddenForPlayers;
    closeMarkerContextMenu();
    renderMap();
    syncMapToAll();
  });

  document.addEventListener("click", (e) => {
    if (
      !markerContextMenu.classList.contains("hidden") &&
      !markerContextMenu.contains(e.target)
    ) {
      closeMarkerContextMenu();
    }
    if (
      !markerInspectMenu.classList.contains("hidden") &&
      !markerInspectMenu.contains(e.target) &&
      !e.target.closest(".map-marker")
    ) {
      closeMarkerInspectMenu();
    }
  });

  const ISO_Y_SCALE = 0.577;

  function applyMapViewTransform() {
    const { panX, panY, rotation, zoom } = state.mapView;
    const isIso = Boolean(state.mapState.isometric);
    const sy = isIso ? ISO_Y_SCALE : 1;
    const totalRot = rotation + (isIso ? 45 : 0);

    mapIsoWrap.style.transform = `translate(${panX}px, ${panY}px) scale(${zoom}) scaleY(${sy})`;
    mapStage.style.transform = `rotate(${totalRot}deg)`;
    mapZoomLabel.textContent = `${Math.round(zoom * 100)}%`;

    btnToggleIso.textContent = `아이소매트릭: ${isIso ? "ON" : "OFF"}`;
    btnToggleIso.setAttribute("aria-pressed", String(isIso));
    btnToggleIso.classList.toggle("btn-primary", isIso);
    btnToggleIso.classList.toggle("btn-ghost", !isIso);
  }

  function setMapZoom(nextZoom, pivotClientX = null, pivotClientY = null) {
    const clamped = Math.max(0.3, Math.min(3, Number(nextZoom.toFixed(2))));
    const oldZoom = state.mapView.zoom;
    if (clamped === oldZoom) return;

    if (pivotClientX !== null && pivotClientY !== null) {
      const vpRect = mapViewport.getBoundingClientRect();
      const mx = pivotClientX - (vpRect.left + vpRect.width / 2);
      const my = pivotClientY - (vpRect.top + vpRect.height / 2);
      const ratio = clamped / oldZoom;
      state.mapView.panX = mx - (mx - state.mapView.panX) * ratio;
      state.mapView.panY = my - (my - state.mapView.panY) * ratio;
    }

    state.mapView.zoom = clamped;
    applyMapViewTransform();
  }

  function clientToStagePercent(clientX, clientY) {
    const rect = mapStage.getBoundingClientRect();
    const w = mapStage.offsetWidth;
    const h = mapStage.offsetHeight;
    if (!w || !h) return null;

    const isIso = Boolean(state.mapState.isometric);
    const zoom = state.mapView.zoom || 1;
    const sy = isIso ? ISO_Y_SCALE : 1;
    const totalRot = state.mapView.rotation + (isIso ? 45 : 0);

    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = (clientX - cx) / zoom;
    const dy = (clientY - cy) / (zoom * sy);
    const rad = (-totalRot * Math.PI) / 180;
    const localX = dx * Math.cos(rad) - dy * Math.sin(rad);
    const localY = dx * Math.sin(rad) + dy * Math.cos(rad);

    const x = ((localX + w / 2) / w) * 100;
    const y = ((localY + h / 2) / h) * 100;
    return {
      x: Math.max(0, Math.min(100, Number(x.toFixed(2)))),
      y: Math.max(0, Math.min(100, Number(y.toFixed(2)))),
    };
  }

  function drawMapFogOverlay() {
    const isUncertainty = Boolean(state.mapState.uncertainty);
    if (!isUncertainty) {
      mapFogCanvas.classList.add("hidden");
      return;
    }
    mapFogCanvas.classList.remove("hidden");
    const w = mapStage.offsetWidth;
    const h = mapStage.offsetHeight;
    if (!w || !h) return;

    mapFogCanvas.width = w;
    mapFogCanvas.height = h;
    const ctx = mapFogCanvas.getContext("2d");
    ctx.clearRect(0, 0, w, h);

    ctx.fillStyle = state.isHost
      ? "rgba(6, 8, 12, 0.44)"
      : "rgba(6, 8, 12, 0.94)";
    ctx.fillRect(0, 0, w, h);

    const radiusPct = Math.max(
      5,
      Math.min(60, Number(state.mapState.uncertaintyRadius) || 20)
    );
    const pxRadius = (radiusPct / 100) * Math.max(w, h);
    const playerMarkers = (state.mapState.markers || []).filter(
      (m) => m.role === "player" && !m.hiddenForPlayers
    );

    ctx.globalCompositeOperation = "destination-out";
    playerMarkers.forEach((pm) => {
      const cx = (pm.x / 100) * w;
      const cy = (pm.y / 100) * h;
      const grad = ctx.createRadialGradient(
        cx,
        cy,
        pxRadius * 0.65,
        cx,
        cy,
        pxRadius
      );
      grad.addColorStop(0, "rgba(0, 0, 0, 1)");
      grad.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(cx, cy, pxRadius, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.globalCompositeOperation = "source-over";
  }

  function renderMap() {
    const {
      imageData,
      scale,
      markers,
      hiddenForPlayers,
      uncertainty,
      uncertaintyRadius,
    } = state.mapState;
    const clampedScale = Math.max(50, Math.min(180, Number(scale) || 100));
    mapStage.style.width = `${clampedScale}%`;
    mapScaleInput.value = clampedScale;
    mapScaleValue.textContent = `${clampedScale}%`;
    applyMapViewTransform();

    // 맵 숨기기 상태 UI
    const isHiddenToMe = !state.isHost && Boolean(hiddenForPlayers);
    mapHiddenVeil.classList.toggle("hidden", !isHiddenToMe);
    if (state.isHost) {
      btnToggleMapHidden.textContent = hiddenForPlayers
        ? "맵 공개하기 (현재 숨김)"
        : "맵 숨기기";
      btnToggleMapHidden.classList.toggle("btn-danger", Boolean(hiddenForPlayers));
      btnToggleMapHidden.classList.toggle("btn-ghost", !hiddenForPlayers);

      const isUnc = Boolean(uncertainty);
      const rad = Math.max(5, Math.min(60, Number(uncertaintyRadius) || 20));
      btnToggleUncertainty.textContent = `불확실함: ${isUnc ? "ON" : "OFF"}`;
      btnToggleUncertainty.classList.toggle("btn-primary", isUnc);
      btnToggleUncertainty.classList.toggle("btn-ghost", !isUnc);
      uncertaintyRadiusWrap.classList.toggle("hidden", !isUnc);
      uncertaintyRadiusInput.value = rad;
      uncertaintyRadiusVal.textContent = `${rad}%`;
    }

    if (imageData) {
      mapImage.src = imageData;
      mapImage.classList.remove("hidden");
      mapPlaceholder.classList.add("hidden");
    } else {
      mapImage.removeAttribute("src");
      mapImage.classList.add("hidden");
      mapPlaceholder.classList.remove("hidden");
    }

    const playerMarkers = (markers || []).filter(
      (m) => m.role === "player" && !m.hiddenForPlayers
    );
    const radPct = Math.max(5, Math.min(60, Number(uncertaintyRadius) || 20));

    mapMarkersLayer.innerHTML = "";
    markers.forEach((marker) => {
      if (!state.isHost) {
        if (marker.hiddenForPlayers) return;
        if (uncertainty && marker.role !== "player") {
          const inVision = playerMarkers.some(
            (pm) => Math.hypot(marker.x - pm.x, marker.y - pm.y) <= radPct
          );
          if (!inVision) return;
        }
      }

      const el = document.createElement("div");
      const parasiteClass =
        marker.role === "enemy" && marker.enemyType === "parasite"
          ? " role-enemy-parasite"
          : "";
      const hiddenClass =
        state.isHost && marker.hiddenForPlayers ? " is-hidden-marker" : "";
      el.className = `map-marker role-${marker.role}${parasiteClass}${hiddenClass}${
        state.isHost ? " is-draggable" : ""
      }${state.selectedMarkerId === marker.id ? " is-selected" : ""}`;
      el.style.left = `${marker.x}%`;
      el.style.top = `${marker.y}%`;

      const token = document.createElement("div");
      token.className = "map-marker-token";
      token.style.width = `${marker.size}px`;
      token.style.height = `${marker.size}px`;

      if (marker.role === "npc" && marker.linkedTarget) {
        const linkedNpc = state.npcs.find((n) => n.name === marker.linkedTarget);
        if (linkedNpc?.color) {
          token.style.borderColor = linkedNpc.color;
        }
      }

      const category = marker.enemySheet?.enemyCategory;
      const defaultRoleIcon =
        marker.role === "enemy"
          ? category === "구조체"
            ? "assets/marker-construct.png"
            : category === "감염체"
            ? "assets/marker-infected.png"
            : category === "보균체"
            ? "assets/marker-carrier.png"
            : ""
          : marker.role === "npc" || marker.role === "player"
          ? "assets/marker-default.png"
          : "";
      const tokenSrc = marker.imageData || defaultRoleIcon;

      if (tokenSrc) {
        const img = document.createElement("img");
        img.src = tokenSrc;
        img.alt = marker.name;
        token.appendChild(img);
      } else {
        token.textContent = marker.name.slice(0, 2);
      }

      const label = document.createElement("span");
      label.className = "map-marker-label";
      const baseText = marker.linkedTarget
        ? `${marker.name} (${marker.linkedTarget})`
        : marker.name;
      label.textContent =
        state.isHost && marker.hiddenForPlayers
          ? `${baseText} [숨김]`
          : baseText;

      el.appendChild(token);
      el.appendChild(label);

      let markerMoved = false;

      el.addEventListener("click", (e) => {
        if (markerMoved) {
          markerMoved = false;
          return;
        }
        let targetKey = "";
        if (marker.role === "player" && marker.linkedTarget) {
          targetKey = `player:${marker.linkedTarget}`;
        } else if (marker.role === "npc" && marker.linkedTarget) {
          targetKey = `npc:${marker.linkedTarget}`;
        } else if (marker.role === "enemy") {
          targetKey = `enemy:${marker.id}`;
        }
        if (targetKey) {
          e.stopPropagation();
          openMarkerInspectMenu(marker, targetKey, e.clientX, e.clientY);
        }
      });

      if (state.isHost) {
        el.addEventListener("contextmenu", (e) => {
          e.preventDefault();
          e.stopPropagation();
          closeMarkerInspectMenu();
          state.selectedMarkerId = marker.id;
          renderSelectedMarkerBar();
          openMarkerContextMenu(marker, e.clientX, e.clientY);
        });

        el.addEventListener("pointerdown", (e) => {
          if (e.button !== 0) return;
          e.preventDefault();
          e.stopPropagation();
          markerMoved = false;
          const startClientX = e.clientX;
          const startClientY = e.clientY;
          closeMarkerContextMenu();
          state.selectedMarkerId = marker.id;
          renderSelectedMarkerBar();
          mapMarkersLayer
            .querySelectorAll(".map-marker")
            .forEach((mEl) => mEl.classList.remove("is-selected"));
          el.classList.add("is-selected");

          const onMove = (moveEvent) => {
            if (
              Math.hypot(
                moveEvent.clientX - startClientX,
                moveEvent.clientY - startClientY
              ) > 4
            ) {
              markerMoved = true;
              closeMarkerInspectMenu();
            }
            const pos = clientToStagePercent(
              moveEvent.clientX,
              moveEvent.clientY
            );
            if (!pos) return;
            marker.x = pos.x;
            marker.y = pos.y;
            el.style.left = `${marker.x}%`;
            el.style.top = `${marker.y}%`;
            if (state.mapState.uncertainty) drawMapFogOverlay();
            scheduleMapSync();
          };

          const onUp = () => {
            window.removeEventListener("pointermove", onMove);
            window.removeEventListener("pointerup", onUp);
            if (mapDragSyncTimer) {
              clearTimeout(mapDragSyncTimer);
              mapDragSyncTimer = null;
            }
            syncMapToAll();
          };

          window.addEventListener("pointermove", onMove);
          window.addEventListener("pointerup", onUp);
        });
      }

      mapMarkersLayer.appendChild(el);
    });

    renderSelectedMarkerBar();
    requestAnimationFrame(drawMapFogOverlay);
  }

  btnToggleIso.addEventListener("click", () => {
    state.mapState.isometric = !state.mapState.isometric;
    applyMapViewTransform();
    if (state.isHost) {
      syncMapToAll();
    }
  });

  btnZoomOut.addEventListener("click", () => {
    setMapZoom(state.mapView.zoom - 0.15);
  });

  btnZoomIn.addEventListener("click", () => {
    setMapZoom(state.mapView.zoom + 0.15);
  });

  btnResetMapView.addEventListener("click", () => {
    state.mapView = { panX: 0, panY: 0, rotation: 0, zoom: 1 };
    applyMapViewTransform();
  });

  mapViewport.addEventListener(
    "wheel",
    (e) => {
      e.preventDefault();
      const step = e.deltaY < 0 ? 0.12 : -0.12;
      setMapZoom(state.mapView.zoom + step, e.clientX, e.clientY);
    },
    { passive: false }
  );

  mapViewport.addEventListener("contextmenu", (e) => {
    e.preventDefault();
  });

  mapViewport.addEventListener("pointerdown", (e) => {
    if (e.target.closest(".map-marker")) return;
    closeMarkerContextMenu();

    if (e.button === 0) {
      e.preventDefault();
      mapViewport.classList.add("is-panning");
      const startX = e.clientX;
      const startY = e.clientY;
      const origPanX = state.mapView.panX;
      const origPanY = state.mapView.panY;

      const onMove = (moveEvent) => {
        state.mapView.panX = origPanX + (moveEvent.clientX - startX);
        state.mapView.panY = origPanY + (moveEvent.clientY - startY);
        applyMapViewTransform();
      };

      const onUp = () => {
        mapViewport.classList.remove("is-panning");
        window.removeEventListener("pointermove", onMove);
        window.removeEventListener("pointerup", onUp);
      };

      window.addEventListener("pointermove", onMove);
      window.addEventListener("pointerup", onUp);
    } else if (e.button === 2) {
      e.preventDefault();
      mapViewport.classList.add("is-rotating");
      const vpRect = mapViewport.getBoundingClientRect();
      const cx = vpRect.left + vpRect.width / 2;
      const cy = vpRect.top + vpRect.height / 2;
      const startAngle = Math.atan2(e.clientY - cy, e.clientX - cx);
      const origRotation = state.mapView.rotation;

      const onMove = (moveEvent) => {
        const curAngle = Math.atan2(
          moveEvent.clientY - cy,
          moveEvent.clientX - cx
        );
        const deltaDeg = ((curAngle - startAngle) * 180) / Math.PI;
        state.mapView.rotation = origRotation + deltaDeg;
        applyMapViewTransform();
      };

      const onUp = () => {
        mapViewport.classList.remove("is-rotating");
        window.removeEventListener("pointermove", onMove);
        window.removeEventListener("pointerup", onUp);
      };

      window.addEventListener("pointermove", onMove);
      window.addEventListener("pointerup", onUp);
    }
  });

  btnToggleMap.addEventListener("click", () => {
    const collapsed = mapBody.classList.toggle("hidden");
    btnToggleMap.textContent = collapsed ? "펼치기" : "접기";
  });

  btnUploadMap.addEventListener("click", () => {
    if (!state.isHost) return;
    mapImageFile.value = "";
    mapImageFile.click();
  });

  mapImageFile.addEventListener("change", async (e) => {
    if (!state.isHost) return;
    const file = e.target.files?.[0];
    if (!file) return;
    state.mapState.imageData = await compressImageFile(
      file,
      1400,
      "image/jpeg",
      0.82
    );
    renderMap();
    syncMapToAll();
  });

  btnClearMap.addEventListener("click", () => {
    if (!state.isHost) return;
    state.mapState.imageData = "";
    renderMap();
    syncMapToAll();
  });

  btnToggleMapHidden.addEventListener("click", () => {
    if (!state.isHost) return;
    state.mapState.hiddenForPlayers = !state.mapState.hiddenForPlayers;
    renderMap();
    syncMapToAll();
  });

  btnToggleUncertainty.addEventListener("click", () => {
    if (!state.isHost) return;
    state.mapState.uncertainty = !state.mapState.uncertainty;
    renderMap();
    syncMapToAll();
  });

  uncertaintyRadiusInput.addEventListener("input", () => {
    if (!state.isHost) return;
    state.mapState.uncertaintyRadius =
      Number(uncertaintyRadiusInput.value) || 20;
    renderMap();
    scheduleMapSync();
  });

  function renderSavedMapsSelect() {
    savedMapSelect.innerHTML = "";
    if (!Array.isArray(state.savedMaps) || state.savedMaps.length === 0) {
      const opt = document.createElement("option");
      opt.value = "";
      opt.textContent = "(저장된 맵 없음)";
      savedMapSelect.appendChild(opt);
      return;
    }
    state.savedMaps.forEach((m) => {
      const opt = document.createElement("option");
      opt.value = m.id;
      opt.textContent = m.name;
      savedMapSelect.appendChild(opt);
    });
  }

  btnSaveMap.addEventListener("click", () => {
    if (!state.isHost) return;
    const rawName = savedMapNameInput.value.trim();
    const name = rawName || `맵 ${state.savedMaps.length + 1}`;
    const existing = state.savedMaps.find((m) => m.name === name);
    const snapshot = {
      id: existing ? existing.id : `map-${Date.now()}`,
      name,
      imageData: state.mapState.imageData || "",
      scale: Number(state.mapState.scale) || 100,
      isometric: Boolean(state.mapState.isometric),
      markers: JSON.parse(JSON.stringify(state.mapState.markers || [])),
    };
    if (existing) {
      Object.assign(existing, snapshot);
    } else {
      state.savedMaps.push(snapshot);
    }
    savedMapNameInput.value = "";
    renderSavedMapsSelect();
    savedMapSelect.value = snapshot.id;
    hostLogAndBroadcast(`🗺 맵 [${name}]이(가) 마커 정보와 함께 저장되었습니다.`);
  });

  btnLoadSavedMap.addEventListener("click", () => {
    if (!state.isHost) return;
    const id = savedMapSelect.value;
    const found = state.savedMaps.find((m) => m.id === id);
    if (!found) return;
    state.mapState.imageData = found.imageData || "";
    state.mapState.scale = Number(found.scale) || 100;
    state.mapState.isometric = Boolean(found.isometric);
    state.mapState.markers = Array.isArray(found.markers)
      ? JSON.parse(JSON.stringify(found.markers))
      : [];
    state.selectedMarkerId = null;
    renderMap();
    renderCharacterSheet();
    syncMapToAll();
    hostLogAndBroadcast(`🗺 맵이 [${found.name}](으)로 전환되었습니다.`);
  });

  btnDeleteSavedMap.addEventListener("click", () => {
    if (!state.isHost) return;
    const id = savedMapSelect.value;
    if (!id) return;
    state.savedMaps = state.savedMaps.filter((m) => m.id !== id);
    renderSavedMapsSelect();
  });

  mapScaleInput.addEventListener("input", () => {
    if (!state.isHost) return;
    state.mapState.scale = Number(mapScaleInput.value) || 100;
    renderMap();
    scheduleMapSync();
  });

  btnPickMarkerImg.addEventListener("click", () => {
    if (!state.isHost) return;
    markerImageFile.value = "";
    markerImageFile.click();
  });

  markerImageFile.addEventListener("change", async (e) => {
    if (!state.isHost) return;
    const file = e.target.files?.[0];
    if (!file) return;
    state.pendingMarkerImage = await compressImageFile(
      file,
      192,
      "image/png",
      0.9
    );
    markerImgStatus.textContent = `이미지 선택됨 (${file.name.slice(0, 14)})`;
  });

  btnAddMarker.addEventListener("click", () => {
    if (!state.isHost) return;
    const name = markerNameInput.value.trim();
    if (!name) return;
    const id = `mk-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    const sel = markerRoleSelect.value;
    const isEnemy = sel === "enemy-humanoid" || sel === "enemy-parasite";
    const role = isEnemy ? "enemy" : sel === "npc" ? "npc" : "player";
    const enemyType = sel === "enemy-parasite" ? "parasite" : "humanoid";
    state.mapState.markers.push({
      id,
      name,
      role,
      enemyType: isEnemy ? enemyType : undefined,
      enemySheet: isEnemy ? createDefaultSheet() : undefined,
      linkedTarget: "",
      hiddenForPlayers: role === "enemy" || role === "npc",
      imageData: state.pendingMarkerImage,
      x: 50,
      y: 50,
      size: 48,
    });
    state.selectedMarkerId = id;
    markerNameInput.value = "";
    state.pendingMarkerImage = "";
    markerImgStatus.textContent = "기본 아이콘";
    renderMap();
    renderCharacterSheet();
    syncMapToAll();
  });

  btnSpawnEnemyPreset.addEventListener("click", () => {
    if (!state.isHost) return;
    const presetKey = enemyPresetSelect.value;
    const offset = (state.mapState.markers.length % 5) * 6;
    const marker = createEnemyPresetMarker(presetKey, 45 + offset, 45 + offset);
    if (!marker) return;
    state.selectedMarkerId = marker.id;
    state.selectedSheetKey = `enemy:${marker.id}`;
    renderMap();
    renderCharacterSheet();
    syncMapToAll();
  });

  selectedMarkerSize.addEventListener("input", () => {
    if (!state.isHost || !state.selectedMarkerId) return;
    const marker = state.mapState.markers.find(
      (m) => m.id === state.selectedMarkerId
    );
    if (!marker) return;
    marker.size = Number(selectedMarkerSize.value) || 48;
    renderMap();
    scheduleMapSync();
  });

  btnToggleMarkerHidden.addEventListener("click", () => {
    if (!state.isHost || !state.selectedMarkerId) return;
    const marker = state.mapState.markers.find(
      (m) => m.id === state.selectedMarkerId
    );
    if (!marker) return;
    marker.hiddenForPlayers = !marker.hiddenForPlayers;
    renderMap();
    syncMapToAll();
  });

  btnDeleteMarker.addEventListener("click", () => {
    if (!state.isHost || !state.selectedMarkerId) return;
    state.mapState.markers = state.mapState.markers.filter(
      (m) => m.id !== state.selectedMarkerId
    );
    state.selectedMarkerId = null;
    renderMap();
    renderCharacterSheet();
    syncMapToAll();
  });

  // === Character Sheet Rendering & Sync (Players, NPCs, Enemies) ===
  function getSheetEntryByKey(key) {
    if (!key) return null;
    if (key.startsWith("npc:")) {
      const name = key.slice(4);
      const npc = state.npcs.find((n) => n.name === name);
      return npc ? { kind: "npc", entity: npc } : null;
    }
    if (key.startsWith("part:")) {
      const [, id, idxStr] = key.split(":");
      const idx = Number(idxStr);
      const marker = state.mapState.markers.find(
        (m) => m.id === id && m.role === "enemy"
      );
      const part = marker?.enemySheet?.parts?.[idx];
      if (!marker || !part) return null;
      return {
        kind: "enemy-part",
        marker,
        partIndex: idx,
        part,
      };
    }
    if (key.startsWith("enemy:")) {
      const id = key.slice(6);
      const marker = state.mapState.markers.find(
        (m) => m.id === id && m.role === "enemy"
      );
      if (!marker) return null;
      if (!marker.enemySheet) marker.enemySheet = createDefaultSheet();
      return {
        kind: marker.enemyType === "parasite" ? "enemy-parasite" : "enemy-humanoid",
        marker,
      };
    }
    const playerName = key.startsWith("player:") ? key.slice(7) : key;
    const slot = state.slots.find((s) => s.name === playerName);
    return slot ? { kind: "player", entity: slot } : null;
  }

  function renderCharacterSheet() {
    const enemyMarkers = state.mapState.markers.filter(
      (m) => m.role === "enemy"
    );
    if (
      state.slots.length === 0 &&
      state.npcs.length === 0 &&
      enemyMarkers.length === 0
    ) {
      return;
    }

    if (!getSheetEntryByKey(state.selectedSheetKey)) {
      state.selectedSheetKey = state.slots[0]
        ? `player:${state.slots[0].name}`
        : state.npcs[0]
        ? `npc:${state.npcs[0].name}`
        : enemyMarkers[0]
        ? `enemy:${enemyMarkers[0].id}`
        : "";
    }

    sheetPlayerSelect.innerHTML = "";
    if (state.slots.length > 0) {
      const playerGroup = document.createElement("optgroup");
      playerGroup.label = "플레이어";
      state.slots.forEach((slot) => {
        const opt = document.createElement("option");
        opt.value = `player:${slot.name}`;
        opt.textContent =
          !state.isHost && slot.name === state.myName
            ? `${slot.name} (나)`
            : slot.name;
        playerGroup.appendChild(opt);
      });
      sheetPlayerSelect.appendChild(playerGroup);
    }

    if (state.npcs.length > 0) {
      const npcGroup = document.createElement("optgroup");
      npcGroup.label = "NPC";
      state.npcs.forEach((npc) => {
        const opt = document.createElement("option");
        opt.value = `npc:${npc.name}`;
        opt.textContent = `[NPC] ${npc.name}`;
        npcGroup.appendChild(opt);
      });
      sheetPlayerSelect.appendChild(npcGroup);
    }

    if (enemyMarkers.length > 0) {
      const enemyGroup = document.createElement("optgroup");
      enemyGroup.label = "적 (붉은색 고정)";
      enemyMarkers.forEach((m) => {
        const opt = document.createElement("option");
        opt.value = `enemy:${m.id}`;
        const sub = m.enemyType === "parasite" ? "기생체형" : "인간형";
        opt.textContent = `[적·${sub}] ${m.name}`;
        enemyGroup.appendChild(opt);
      });
      sheetPlayerSelect.appendChild(enemyGroup);
    }

    sheetPlayerSelect.value = state.selectedSheetKey;

    const target = getSheetEntryByKey(state.selectedSheetKey);
    const isParasite =
      target?.kind === "enemy-parasite" || target?.kind === "enemy-part";
    const isEnemy =
      target?.kind === "enemy-humanoid" ||
      target?.kind === "enemy-parasite" ||
      target?.kind === "enemy-part";
    const sheet =
      target?.part ||
      target?.marker?.enemySheet ||
      target?.entity?.sheet ||
      createDefaultSheet();
    const canEdit = state.isHost;

    sheetPlayerSelect.style.color = isEnemy ? "#ff7b77" : "";
    sheetSectionInfo.classList.toggle("hidden", isParasite);
    sheetSectionStats.classList.toggle("hidden", isParasite);
    sheetSectionSan.classList.toggle("hidden", isParasite);
    sheetSectionEnemy.classList.toggle("hidden", !isEnemy);
    const canRename = canEdit && (target?.kind === "npc" || isEnemy);
    if (sheetRenameRow) {
      sheetRenameRow.classList.toggle("hidden", !canRename);
    }
    if (sheetEntityName && document.activeElement !== sheetEntityName) {
      sheetEntityName.value = target?.part
        ? target.part.name
        : target?.marker
        ? target.marker.name
        : target?.entity
        ? target.entity.name
        : "";
    }

    sheetReadonlyBadge.classList.toggle("hidden", canEdit);
    passiveAddForm.classList.toggle("hidden", !canEdit);
    passivePresetRow.classList.toggle("hidden", !canEdit);
    const hasNicotine = (sheet.passives || []).some(
      (p) => p.name === "장애 - 니코틴 중독"
    );
    nicotineToggleRow.classList.toggle("hidden", !canEdit || !hasNicotine);
    nicotineCravingCb.checked = Boolean(sheet.nicotineCraving);
    const hasCaffeine = (sheet.passives || []).some(
      (p) => p.name === "장애 - 카폐인 중독"
    );
    caffeineToggleRow.classList.toggle("hidden", !canEdit || !hasCaffeine);
    caffeineCravingCb.checked = Boolean(sheet.caffeineCraving);
    const hasDogTrainer = (sheet.passives || []).some(
      (p) => p.name === "직업 - 개 조련사"
    );
    houndNameRow.classList.toggle("hidden", !canEdit || !hasDogTrainer);
    if (document.activeElement !== houndNameInput) {
      houndNameInput.value = sheet.houndName ?? "아이리시 울프하운드";
    }
    skillPresetRow.classList.toggle("hidden", !canEdit);
    skillAddForm.classList.toggle("hidden", !canEdit);
    itemAddForm.classList.toggle("hidden", !canEdit);
    weaponPresetRow.classList.toggle("hidden", !canEdit);

    sheetInputs.forEach((inp) => {
      const field = inp.dataset.sheetField;
      inp.disabled = !canEdit;
      if (document.activeElement !== inp) {
        inp.value = sheet[field] ?? "";
      }
    });

    renderTraitList(
      "passives",
      getEffectivePassives(sheet),
      passiveListEl,
      canEdit
    );
    renderTraitList("skills", getEffectiveSkills(sheet), skillListEl, canEdit);
    renderItemList(sheet.items || [], itemListEl, canEdit);
    updateSheetTabUI();
  }

  const SANITY_BREAK_DEFS = {
    순수: {
      title: "더럽혀짐",
      desc: "[일상] 민첩 판정 보정치 -3. [인게이지] 받는 모든 피해 +2.",
    },
    냉정: {
      title: "판단불가",
      desc: "[일상] 지능 판정 보정치 -3. [인게이지] 가하는 모든 피해 -2.",
    },
    광기: {
      title: "현실자각",
      desc: "[일상] 힘 판정 보정치 -3. [인게이지] 턴 시작 시 무작위 주사위 1개 파괴.",
    },
    활발: {
      title: "자기혐오",
      desc: "[일상] NPC와 상호작용 불가. [인게이지] 공격형 기술 사용 불가.",
    },
    우울: {
      title: "이기주의",
      desc: "[일상] 자신의 채팅이 타 플레이어에게 보이지 않음. [인게이지] 스킬형 기술 사용 불가.",
    },
  };

  function getResolvedPersonality(sheet) {
    if (sheet?.personalityType && sheet.personalityType !== "none") {
      return sheet.personalityType;
    }
    const pList = sheet?.passives || [];
    if (pList.some((p) => p.name === "성격 - 순수")) return "순수";
    if (pList.some((p) => p.name === "성격 - 활발")) return "활발";
    if (pList.some((p) => p.name === "성격 - 우울")) return "우울";
    return "none";
  }

  function getSanityBreakState(sheet) {
    if (!sheet || Number(sheet.san) > 0) return null;
    const p = getResolvedPersonality(sheet);
    const def = SANITY_BREAK_DEFS[p];
    return def ? { personality: p, ...def } : null;
  }

  function getEffectivePassives(sheet) {
    const base = (sheet?.passives || []).map((p, idx) => ({
      ...p,
      _source: "direct",
      _directIdx: idx,
    }));
    const fromItems = (sheet?.items || [])
      .filter((it) => it.grantType === "passive")
      .map((it) => ({
        name: it.name,
        desc: it.desc,
        _source: "item",
      }));
    const pDef = PERSONALITY_DEFS[sheet?.personalityType];
    const fromPersonality = pDef?.passive
      ? [{ ...pDef.passive, _source: "personality" }]
      : [];

    const conditionPassives = [];
    if (String(sheet?.hasCold) === "true") {
      conditionPassives.push({
        name: "감기",
        desc: "[일상] 모든 판정 보정치 -1. [인게이지] 모든 주사윗값 -1. (해결: 따뜻한 환경에서 잘 먹고 잘 쉬기)",
        _source: "condition",
      });
    }
    const hungerDefs = {
      1: {
        name: "배고픔 1단계 — 출출함",
        desc: "5시간 이상 식량 미섭취. (해결: 간단하게 밥 먹기 — 소시지빵 정도)",
      },
      2: {
        name: "배고픔 2단계 — 공복",
        desc: "8시간 이상 식량 미섭취. [일상] 힘 판정 보정치 -1. (해결: 든든하게 먹기 — 갈비탕에 밥)",
      },
      3: {
        name: "배고픔 3단계 — 허기",
        desc: "12시간 이상 식량 미섭취. [일상] 힘 -3, 지능 -2. [인게이지] 가하는 피해량 -1. (해결: 많이 먹기 — 치킨 1.5마리)",
      },
      4: {
        name: "배고픔 4단계 — 갈망",
        desc: "하루 이상 식량 미섭취. [일상] 모든 판정 -5, 최대체력 -10. [인게이지] 모든 주사위 값 -3. (해결: 엄청 많이 먹기 — 피자 2판)",
      },
    };
    const hStage = Number(sheet?.hungerStage) || 0;
    if (hungerDefs[hStage]) {
      conditionPassives.push({ ...hungerDefs[hStage], _source: "condition" });
    }

    const sanBreak = getSanityBreakState(sheet);
    if (sanBreak) {
      conditionPassives.push({
        name: `[정신력 0] ${sanBreak.personality} - ${sanBreak.title}`,
        desc: sanBreak.desc,
        _source: "condition",
      });
    }

    return [...base, ...fromItems, ...fromPersonality, ...conditionPassives];
  }

  function getEffectiveSkills(sheet) {
    const base = (sheet?.skills || []).map((s, idx) => ({
      ...s,
      _source: "direct",
      _directIdx: idx,
    }));
    const fromItems = (sheet?.items || [])
      .map((it, idx) => ({ it, idx }))
      .filter(({ it }) => it.grantType === "skill" && !it.unequipped)
      .map(({ it, idx }) => {
        if (it.weaponTag === "firearm" && Number(it.ammoCur) <= 0) {
          const maxAmmo = Number(it.ammoMax) || 17;
          return {
            name: `재장전 (${it.name})`,
            desc: `[발동] ${it.name} 탄약 충전 (${it.ammoType} ${maxAmmo}발 필요).`,
            effectType: "skill",
            useType: "countdown",
            diceStat: "wis_agi",
            diceCount: 1,
            countdownMax: maxAmmo,
            countdownCur: it.reloadCur ?? maxAmmo,
            power: 0,
            ammoType: it.ammoType,
            ammoMax: maxAmmo,
            _source: "item",
            _itemIdx: idx,
            _reloadItemIdx: idx,
          };
        }
        return {
          ...it,
          name:
            it.weaponTag === "firearm"
              ? `${it.name} (${it.ammoCur}/${it.ammoMax})`
              : it.name,
          effectType: it.effectType || "attack",
          useType: it.useType || "set",
          diceStat: it.diceStat || "str",
          countdownMax: it.countdownMax || 0,
          countdownCur: it.countdownCur ?? it.countdownMax ?? 0,
          power: it.power || 0,
          damageType: it.damageType || "none",
          _source: "item",
          _itemIdx: idx,
        };
      });

    // [창] 무기 장착 중이면 '투창' 스킬 자동 부여
    const equippedSpear = (sheet?.items || [])
      .map((it, idx) => ({ it, idx }))
      .find(({ it }) => it.weaponTag === "spear" && !it.unequipped);
    const spearThrowSkills = equippedSpear
      ? [
          {
            name: "투창",
            desc: `[창 장착중] ${equippedSpear.it.name} 장착 해제 후 (세트된 값) 피해 + 확정 치명타.${
              equippedSpear.it.spearPierceOnThrow ? " 적중 시 '꿰뚫림' 부여." : ""
            }`,
            effectType: "attack",
            useType: "set",
            diceStat: "str_agi",
            diceCount: 1,
            power: 0,
            damageType: "pierce",
            forceCrit: true,
            throwSpearItemIdx: equippedSpear.idx,
            applyStatusOnHit: equippedSpear.it.spearPierceOnThrow
              ? "꿰뚫림"
              : "",
            _source: "spear_throw",
          },
        ]
      : [];

    const pDef = PERSONALITY_DEFS[sheet?.personalityType];
    const personalitySkills = pDef?.engage
      ? [
          {
            ...pDef.engage,
            countdownCur:
              pDef.engage.useType === "countdown"
                ? sheet?.calmCdCur ?? pDef.engage.countdownMax
                : 0,
            _source: "personality",
          },
        ]
      : [];

    const hasPassive = (n) => (sheet?.passives || []).some((p) => p.name === n);
    const passiveEngageSkills = [];
    if (hasPassive("직업 - 퇴역군인[북한]")) {
      passiveEngageSkills.push({
        name: "[인게이지] 퇴역군인[북한] (주사위 +1)",
        desc: "즉발 — 선택한 힘 또는 민첩 주사위 1개의 값을 +1 상승시킨다.",
        effectType: "skill",
        useType: "instant",
        diceStat: "str_agi",
        passiveEffect: "veteran_boost_str_agi",
        _source: "passive_engage",
      });
    }
    if (hasPassive("직업 - 편의점 알바생")) {
      passiveEngageSkills.push({
        name: "[인게이지] 편의점 알바생 (주사위 재굴림)",
        desc: "즉발 — 선택한 주사위 최대 2개를 다시 굴린다.",
        effectType: "util",
        useType: "instant",
        diceStat: "any",
        passiveEffect: "clerk_reroll_2",
        _source: "passive_engage",
      });
    }
    if (hasPassive("직업 - 서예가")) {
      passiveEngageSkills.push({
        name: "직업 - 서예가",
        desc: "카운트다운 (4) (지능) — [격발] 모든 플레이어가 방어도를 2 얻음.",
        effectType: "skill",
        useType: "countdown",
        diceStat: "wis",
        diceCount: 1,
        countdownMax: 4,
        countdownCur: sheet?.calligrapherCdCur ?? 4,
        power: 2,
        passiveEffect: "calligrapher_all_shield_2",
        _source: "passive_engage",
      });
    }
    if (hasPassive("직업 - 개 조련사")) {
      const hName = (sheet?.houndName || "").trim() || "아이리시 울프하운드";
      passiveEngageSkills.push({
        name: "직업 - 개 조련사",
        desc: `카운트다운 (4) (지능) — [발동] 플레이어 진영에 '${hName}'이(가) 존재한다면 해당 개체에게 힘 3 부여.`,
        effectType: "skill",
        useType: "countdown",
        diceStat: "wis",
        diceCount: 1,
        countdownMax: 4,
        countdownCur: sheet?.dogTrainerCdCur ?? 4,
        power: 3,
        passiveEffect: "dog_trainer_hound_might_3",
        _source: "passive_engage",
      });
    }

    return [
      ...base,
      ...fromItems,
      ...spearThrowSkills,
      ...personalitySkills,
      ...passiveEngageSkills,
    ];
  }

  function updateSheetTabUI() {
    const tab = state.activeSheetTab || "stats";
    sheetTabBtns.forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.sheetTab === tab);
    });
    sheetPanelStats.classList.toggle("hidden", tab !== "stats");
    sheetPanelPassives.classList.toggle("hidden", tab !== "passives");
    sheetPanelSkills.classList.toggle("hidden", tab !== "skills");
    sheetPanelItems.classList.toggle("hidden", tab !== "items");
  }

  function setSheetTab(tab) {
    state.activeSheetTab = ["stats", "passives", "skills", "items"].includes(tab)
      ? tab
      : "stats";
    updateSheetTabUI();
  }

  sheetTabBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      setSheetTab(btn.dataset.sheetTab);
    });
  });

  function renderTraitList(kind, items, listEl, canEdit) {
    listEl.innerHTML = "";
    if (!Array.isArray(items) || items.length === 0) {
      const empty = document.createElement("li");
      empty.className = "trait-empty";
      empty.textContent =
        kind === "passives"
          ? "등록된 패시브가 없습니다."
          : "등록된 스킬이 없습니다.";
      listEl.appendChild(empty);
      return;
    }

    items.forEach((item, idx) => {
      const li = document.createElement("li");
      li.className = "trait-item";

      const info = document.createElement("div");
      info.style.minWidth = "0";
      const nameDiv = document.createElement("div");
      nameDiv.className = "trait-item-name";
      nameDiv.textContent =
        item._source === "item" ? `${item.name} [소지품]` : item.name;
      info.appendChild(nameDiv);

      if (kind === "skills" && (item.effectType || item.useType)) {
        const meta = document.createElement("div");
        meta.className = "skill-meta-tags";
        const effMap = { attack: "공격형", skill: "스킬형", util: "유틸형" };
        const useMap = {
          set: "세트",
          countdown: `카운트다운(${item.countdownCur ?? item.countdownMax ?? 8}/${item.countdownMax ?? 8})`,
          instant: "즉발",
        };
        const statMap = { str: "힘", wis: "지력", agi: "민첩", any: "무관" };
        const tags = [
          effMap[item.effectType] || "공격형",
          useMap[item.useType] || "즉발",
        ];
        if (item.useType !== "instant") {
          tags.push(`주사위: ${statMap[item.diceStat] || "무관"}`);
        }
        if (Number(item.power) > 0) {
          tags.push(`고정치 +${item.power}`);
        }
        const dmgMap = {
          slash: "참격",
          pierce: "관통",
          blunt: "타격",
          fire: "화염",
        };
        if (item.damageType && dmgMap[item.damageType]) {
          tags.push(dmgMap[item.damageType]);
        }
        tags.forEach((t) => {
          const sp = document.createElement("span");
          sp.className = "unit-mini-badge";
          sp.textContent = t;
          meta.appendChild(sp);
        });
        info.appendChild(meta);
      }

      const descDiv = document.createElement("div");
      descDiv.className = "trait-item-desc";
      descDiv.textContent = item.desc || "-";
      info.appendChild(descDiv);
      if (item.flavor) {
        const flavorDiv = document.createElement("div");
        flavorDiv.className = "trait-item-flavor";
        flavorDiv.textContent = item.flavor;
        info.appendChild(flavorDiv);
      }
      li.appendChild(info);

      if (
        canEdit &&
        item._source !== "item" &&
        item._source !== "personality" &&
        item._source !== "condition" &&
        item._source !== "spear_throw" &&
        item._source !== "passive_engage"
      ) {
        const btnWrap = document.createElement("div");
        btnWrap.style.display = "flex";
        btnWrap.style.gap = "4px";
        const flvBtn = document.createElement("button");
        flvBtn.type = "button";
        flvBtn.className = "btn btn-ghost kick-btn";
        flvBtn.textContent = "플레이버";
        flvBtn.addEventListener("click", () =>
          editTraitFlavor(kind, item._directIdx ?? idx)
        );
        const delBtn = document.createElement("button");
        delBtn.type = "button";
        delBtn.className = "btn btn-danger kick-btn";
        delBtn.textContent = "삭제";
        delBtn.addEventListener("click", () =>
          removeTrait(kind, item._directIdx ?? idx)
        );
        btnWrap.appendChild(flvBtn);
        btnWrap.appendChild(delBtn);
        li.appendChild(btnWrap);
      }

      listEl.appendChild(li);
    });
  }

  function renderItemList(items, listEl, canEdit) {
    listEl.innerHTML = "";
    if (!Array.isArray(items) || items.length === 0) {
      const empty = document.createElement("li");
      empty.className = "trait-empty";
      empty.textContent = "보유 중인 소지품이 없습니다.";
      listEl.appendChild(empty);
      return;
    }

    const grantMap = {
      none: "일반 소지품",
      passive: "패시브 부여",
      skill: "스킬 부여",
      ammo: "탄환",
    };

    items.forEach((item, idx) => {
      const li = document.createElement("li");
      li.className = "trait-item";

      const info = document.createElement("div");
      info.style.minWidth = "0";
      const nameDiv = document.createElement("div");
      nameDiv.className = "trait-item-name";
      nameDiv.textContent =
        item.grantType === "ammo"
          ? `${item.name} (×${item.quantity || 0})`
          : item.name;
      info.appendChild(nameDiv);

      const meta = document.createElement("div");
      meta.className = "skill-meta-tags";
      const tag = document.createElement("span");
      tag.className = "unit-mini-badge";
      tag.textContent = grantMap[item.grantType] || "일반 소지품";
      meta.appendChild(tag);
      if (item.weaponTag === "firearm") {
        const ammoBadge = document.createElement("span");
        ammoBadge.className = `unit-mini-badge${
          Number(item.ammoCur) <= 0 ? " is-danger" : ""
        }`;
        ammoBadge.textContent =
          Number(item.ammoCur) <= 0
            ? `재장전 필요 (${item.ammoType})`
            : `잔탄 ${item.ammoCur}/${item.ammoMax} (${item.ammoType})`;
        meta.appendChild(ammoBadge);
      }
      if (item.unequipped) {
        const unq = document.createElement("span");
        unq.className = "unit-mini-badge is-danger";
        unq.textContent = "장착 해제됨";
        meta.appendChild(unq);
      }
      info.appendChild(meta);

      const descDiv = document.createElement("div");
      descDiv.className = "trait-item-desc";
      descDiv.textContent = item.desc || "-";
      info.appendChild(descDiv);
      if (item.flavor) {
        const flavorDiv = document.createElement("div");
        flavorDiv.className = "trait-item-flavor";
        flavorDiv.textContent = item.flavor;
        info.appendChild(flavorDiv);
      }
      li.appendChild(info);

      if (canEdit) {
        const btnWrap = document.createElement("div");
        btnWrap.style.display = "flex";
        btnWrap.style.gap = "4px";
        const flvBtn = document.createElement("button");
        flvBtn.type = "button";
        flvBtn.className = "btn btn-ghost kick-btn";
        flvBtn.textContent = "플레이버";
        flvBtn.addEventListener("click", () => editItemFlavor(idx));
        btnWrap.appendChild(flvBtn);
        if (item.unequipped) {
          const eqBtn = document.createElement("button");
          eqBtn.type = "button";
          eqBtn.className = "btn btn-outline kick-btn";
          eqBtn.textContent = "회수/장착";
          eqBtn.addEventListener("click", () => toggleEquipItem(idx));
          btnWrap.appendChild(eqBtn);
        }
        const delBtn = document.createElement("button");
        delBtn.type = "button";
        delBtn.className = "btn btn-danger kick-btn";
        delBtn.textContent = "삭제";
        delBtn.addEventListener("click", () => removeItem(idx));
        btnWrap.appendChild(delBtn);
        li.appendChild(btnWrap);
      }

      listEl.appendChild(li);
    });
  }

  function updateItemSkillFormVisibility() {
    const isSkill = itemGrantType.value === "skill";
    const isCd = isSkill && itemSkillUse.value === "countdown";
    const isInstant = isSkill && itemSkillUse.value === "instant";
    itemSkillEffect.classList.toggle("hidden", !isSkill);
    itemSkillUse.classList.toggle("hidden", !isSkill);
    itemSkillPower.classList.toggle("hidden", !isSkill);
    itemSkillDmgType.classList.toggle("hidden", !isSkill);
    itemSkillStat.classList.toggle("hidden", !isSkill || isInstant);
    itemSkillCd.classList.toggle("hidden", !isCd);
  }

  itemGrantType.addEventListener("change", updateItemSkillFormVisibility);
  itemSkillUse.addEventListener("change", updateItemSkillFormVisibility);

  function addItem() {
    if (!state.isHost) return;
    const name = itemNameInput.value.trim();
    const desc = itemDescInput.value.trim();
    const flavor = (itemFlavorInput?.value || "").trim();
    if (!name) return;

    const target = getSheetEntryByKey(state.selectedSheetKey);
    if (!target) return;

    const currentSheet =
      target.marker?.enemySheet ||
      target.entity?.sheet ||
      createDefaultSheet();
    const items = Array.isArray(currentSheet.items)
      ? [...currentSheet.items]
      : [];

    const grantType = itemGrantType.value || "none";
    const entry = { name, desc, flavor, grantType };
    if (grantType === "skill") {
      const useType = itemSkillUse.value || "set";
      const cdMax = Math.max(1, Number(itemSkillCd.value) || 6);
      entry.effectType = itemSkillEffect.value || "attack";
      entry.useType = useType;
      entry.diceStat = useType === "instant" ? "any" : itemSkillStat.value || "str";
      entry.countdownMax = useType === "countdown" ? cdMax : 0;
      entry.countdownCur = useType === "countdown" ? cdMax : 0;
      entry.power = Math.max(0, Number(itemSkillPower.value) || 0);
      entry.damageType = itemSkillDmgType.value || "none";
    }

    items.push(entry);
    if (target.marker) {
      target.marker.enemySheet = { ...currentSheet, items };
      syncMapToAll();
      renderCharacterSheet();
    } else {
      target.entity.sheet = { ...currentSheet, items };
      syncRosterToAll();
    }

    itemNameInput.value = "";
    itemDescInput.value = "";
    if (itemFlavorInput) itemFlavorInput.value = "";
  }

  function editItemFlavor(index) {
    if (!state.isHost) return;
    const target = getSheetEntryByKey(state.selectedSheetKey);
    if (!target) return;
    const currentSheet =
      target.marker?.enemySheet ||
      target.entity?.sheet ||
      createDefaultSheet();
    const items = Array.isArray(currentSheet.items) ? [...currentSheet.items] : [];
    if (!items[index]) return;
    const next = prompt("플레이버 텍스트 입력 (비우면 삭제):", items[index].flavor || "");
    if (next === null) return;
    items[index] = { ...items[index], flavor: next.trim() };
    if (target.part) {
      target.part.items = items;
      syncMapToAll();
      renderCharacterSheet();
    } else if (target.marker) {
      target.marker.enemySheet = { ...currentSheet, items };
      syncMapToAll();
      renderCharacterSheet();
    } else {
      target.entity.sheet = { ...currentSheet, items };
      syncRosterToAll();
    }
  }

  function removeItem(index) {
    if (!state.isHost) return;
    const target = getSheetEntryByKey(state.selectedSheetKey);
    if (!target) return;

    const currentSheet =
      target.marker?.enemySheet ||
      target.entity?.sheet ||
      createDefaultSheet();
    const items = (currentSheet.items || []).filter((_, i) => i !== index);

    if (target.marker) {
      target.marker.enemySheet = { ...currentSheet, items };
      syncMapToAll();
      renderCharacterSheet();
    } else {
      target.entity.sheet = { ...currentSheet, items };
      syncRosterToAll();
    }
  }

  btnAddItem.addEventListener("click", addItem);

  function toggleEquipItem(index) {
    if (!state.isHost) return;
    const target = getSheetEntryByKey(state.selectedSheetKey);
    if (!target) return;
    const currentSheet =
      target.marker?.enemySheet ||
      target.entity?.sheet ||
      createDefaultSheet();
    const items = Array.isArray(currentSheet.items)
      ? [...currentSheet.items]
      : [];
    if (!items[index]) return;
    items[index] = {
      ...items[index],
      unequipped: !items[index].unequipped,
    };
    if (target.marker) {
      target.marker.enemySheet = { ...currentSheet, items };
      syncMapToAll();
      renderCharacterSheet();
    } else {
      target.entity.sheet = { ...currentSheet, items };
      syncRosterToAll();
    }
  }

  btnGiveWeaponPreset.addEventListener("click", () => {
    if (!state.isHost) return;
    const preset = WEAPON_PRESETS[weaponPresetSelect.value];
    if (!preset) return;
    const target = getSheetEntryByKey(state.selectedSheetKey);
    if (!target) return;
    const currentSheet =
      target.marker?.enemySheet ||
      target.entity?.sheet ||
      createDefaultSheet();
    const items = Array.isArray(currentSheet.items)
      ? [...currentSheet.items, { ...preset }]
      : [{ ...preset }];

    if (target.marker) {
      target.marker.enemySheet = { ...currentSheet, items };
      syncMapToAll();
      renderCharacterSheet();
    } else {
      target.entity.sheet = { ...currentSheet, items };
      syncRosterToAll();
    }
    const targetName = target.marker ? target.marker.name : target.entity.name;
    hostLogAndBroadcast(`🗡 ${targetName}에게 [${preset.name}]을(를) 지급했습니다.`);
  });

  function addTrait(kind, nameInput, descInput, flavorInput) {
    if (!state.isHost) return;
    const name = nameInput.value.trim();
    const desc = descInput.value.trim();
    const flavor = (flavorInput?.value || "").trim();
    if (!name) return;

    const target = getSheetEntryByKey(state.selectedSheetKey);
    if (!target) return;

    const currentSheet =
      target.part ||
      target.marker?.enemySheet ||
      target.entity?.sheet ||
      createDefaultSheet();
    const list = Array.isArray(currentSheet[kind])
      ? [...currentSheet[kind]]
      : [];

    if (kind === "skills") {
      const useType = skillUseType.value || "set";
      const cdMax = Math.max(1, Number(skillCountdownMax.value) || 8);
      list.push({
        name,
        desc,
        flavor,
        effectType: skillEffectType.value || "attack",
        useType,
        diceStat: useType === "instant" ? "any" : skillDiceStat.value || "str",
        countdownMax: useType === "countdown" ? cdMax : 0,
        countdownCur: useType === "countdown" ? cdMax : 0,
        power: Math.max(0, Number(skillPowerInput.value) || 0),
        damageType: skillDamageType.value || "none",
      });
    } else {
      list.push({ name, desc, flavor });
    }

    if (target.part) {
      target.part[kind] = list;
      syncMapToAll();
      renderCharacterSheet();
    } else if (target.marker) {
      target.marker.enemySheet = { ...currentSheet, [kind]: list };
      syncMapToAll();
      renderCharacterSheet();
    } else {
      target.entity.sheet = { ...currentSheet, [kind]: list };
      syncRosterToAll();
    }

    nameInput.value = "";
    descInput.value = "";
    if (flavorInput) flavorInput.value = "";
    if (kind === "skills") {
      skillPowerInput.value = "0";
    }
  }

  function editTraitFlavor(kind, index) {
    if (!state.isHost) return;
    const target = getSheetEntryByKey(state.selectedSheetKey);
    if (!target) return;
    const currentSheet =
      target.part ||
      target.marker?.enemySheet ||
      target.entity?.sheet ||
      createDefaultSheet();
    const list = Array.isArray(currentSheet[kind]) ? [...currentSheet[kind]] : [];
    if (!list[index]) return;
    const next = prompt("플레이버 텍스트 입력 (비우면 삭제):", list[index].flavor || "");
    if (next === null) return;
    list[index] = { ...list[index], flavor: next.trim() };
    if (target.part) {
      target.part[kind] = list;
      syncMapToAll();
      renderCharacterSheet();
    } else if (target.marker) {
      target.marker.enemySheet = { ...currentSheet, [kind]: list };
      syncMapToAll();
      renderCharacterSheet();
    } else {
      target.entity.sheet = { ...currentSheet, [kind]: list };
      syncRosterToAll();
    }
  }

  function removeTrait(kind, index) {
    if (!state.isHost) return;
    const target = getSheetEntryByKey(state.selectedSheetKey);
    if (!target) return;

    const currentSheet =
      target.marker?.enemySheet ||
      target.entity?.sheet ||
      createDefaultSheet();
    const list = (currentSheet[kind] || []).filter((_, i) => i !== index);

    if (target.marker) {
      target.marker.enemySheet = { ...currentSheet, [kind]: list };
      syncMapToAll();
      renderCharacterSheet();
    } else {
      target.entity.sheet = { ...currentSheet, [kind]: list };
      syncRosterToAll();
    }
  }

  skillUseType.addEventListener("change", () => {
    const u = skillUseType.value;
    skillCountdownMax.classList.toggle("hidden", u !== "countdown");
    skillDiceStat.classList.toggle("hidden", u === "instant");
  });

  btnAddPassive.addEventListener("click", () =>
    addTrait("passives", passiveNameInput, passiveDescInput, passiveFlavorInput)
  );

  btnGivePassivePreset.addEventListener("click", () => {
    if (!state.isHost) return;
    const preset = PASSIVE_PRESETS[passivePresetSelect.value];
    if (!preset) return;
    const target = getSheetEntryByKey(state.selectedSheetKey);
    if (!target) return;
    const currentSheet =
      target.marker?.enemySheet ||
      target.entity?.sheet ||
      createDefaultSheet();
    const passives = Array.isArray(currentSheet.passives)
      ? [...currentSheet.passives]
      : [];
    if (!passives.some((p) => p.name === preset.name)) {
      passives.push({ ...preset });
    }
    if (target.marker) {
      target.marker.enemySheet = { ...currentSheet, passives };
      syncMapToAll();
      renderCharacterSheet();
    } else {
      target.entity.sheet = { ...currentSheet, passives };
      syncRosterToAll();
    }
  });

  nicotineCravingCb.addEventListener("change", () => {
    if (!state.isHost) return;
    const target = getSheetEntryByKey(state.selectedSheetKey);
    if (!target) return;
    const currentSheet =
      target.marker?.enemySheet ||
      target.entity?.sheet ||
      createDefaultSheet();
    const nextSheet = {
      ...currentSheet,
      nicotineCraving: Boolean(nicotineCravingCb.checked),
    };
    if (target.marker) {
      target.marker.enemySheet = nextSheet;
      syncMapToAll();
    } else {
      target.entity.sheet = nextSheet;
      syncRosterToAll();
    }
  });
  houndNameInput.addEventListener("change", () => {
    if (!state.isHost) return;
    const target = getSheetEntryByKey(state.selectedSheetKey);
    if (!target) return;
    const currentSheet =
      target.marker?.enemySheet ||
      target.entity?.sheet ||
      createDefaultSheet();
    const nextSheet = {
      ...currentSheet,
      houndName: houndNameInput.value.trim() || "아이리시 울프하운드",
    };
    if (target.marker) {
      target.marker.enemySheet = nextSheet;
      syncMapToAll();
      renderCharacterSheet();
    } else {
      target.entity.sheet = nextSheet;
      syncRosterToAll();
    }
  });
  caffeineCravingCb.addEventListener("change", () => {
    if (!state.isHost) return;
    const target = getSheetEntryByKey(state.selectedSheetKey);
    if (!target) return;
    const currentSheet =
      target.marker?.enemySheet ||
      target.entity?.sheet ||
      createDefaultSheet();
    const nextSheet = {
      ...currentSheet,
      caffeineCraving: Boolean(caffeineCravingCb.checked),
    };
    if (target.marker) {
      target.marker.enemySheet = nextSheet;
      syncMapToAll();
    } else {
      target.entity.sheet = nextSheet;
      syncRosterToAll();
    }
  });
  houndNameInput.addEventListener("change", () => {
    if (!state.isHost) return;
    const target = getSheetEntryByKey(state.selectedSheetKey);
    if (!target) return;
    const currentSheet =
      target.marker?.enemySheet ||
      target.entity?.sheet ||
      createDefaultSheet();
    const nextSheet = {
      ...currentSheet,
      houndName: houndNameInput.value.trim() || "아이리시 울프하운드",
    };
    if (target.marker) {
      target.marker.enemySheet = nextSheet;
      syncMapToAll();
      renderCharacterSheet();
    } else {
      target.entity.sheet = nextSheet;
      syncRosterToAll();
    }
  });
  btnAddSkill.addEventListener("click", () =>
    addTrait("skills", skillNameInput, skillDescInput, skillFlavorInput)
  );

  btnGiveSkillPreset.addEventListener("click", () => {
    if (!state.isHost) return;
    const preset = SKILL_PRESETS[skillPresetSelect.value];
    if (!preset) return;
    const target = getSheetEntryByKey(state.selectedSheetKey);
    if (!target) return;
    const currentSheet =
      target.marker?.enemySheet ||
      target.entity?.sheet ||
      createDefaultSheet();
    const skills = Array.isArray(currentSheet.skills)
      ? [...currentSheet.skills]
      : [];
    if (!skills.some((s) => s.name === preset.name)) {
      skills.push({ ...preset });
    }
    if (target.marker) {
      target.marker.enemySheet = { ...currentSheet, skills };
      syncMapToAll();
      renderCharacterSheet();
    } else {
      target.entity.sheet = { ...currentSheet, skills };
      syncRosterToAll();
    }
  });

  sheetPlayerSelect.addEventListener("change", () => {
    state.selectedSheetKey = sheetPlayerSelect.value;
    renderCharacterSheet();
  });

  if (btnRenameEntity) {
    btnRenameEntity.addEventListener("click", () => {
      if (!state.isHost) return;
      const newName = (sheetEntityName?.value || "").trim();
      if (!newName) return;
      const target = getSheetEntryByKey(state.selectedSheetKey);
      if (!target) return;

      if (target.kind === "npc" && target.entity) {
        const oldName = target.entity.name;
        if (oldName === newName) return;
        if (state.npcs.some((n) => n.name === newName)) return;
        target.entity.name = newName;
        state.mapState.markers.forEach((m) => {
          if (m.role === "npc" && m.linkedTarget === oldName) {
            m.linkedTarget = newName;
          }
        });
        state.selectedSheetKey = `npc:${newName}`;
        if (state.battle.active) {
          const oldKey = `npc:${oldName}`;
          const newKey = `npc:${newName}`;
          state.battle.allies = (state.battle.allies || []).map((k) =>
            k === oldKey ? newKey : k
          );
          state.battle.enemies = (state.battle.enemies || []).map((k) =>
            k === oldKey ? newKey : k
          );
          state.battle.turnOrder = (state.battle.turnOrder || []).map((k) =>
            k === oldKey ? newKey : k
          );
          if (state.battle.unitStates?.[oldKey]) {
            state.battle.unitStates[newKey] = state.battle.unitStates[oldKey];
            delete state.battle.unitStates[oldKey];
          }
        }
        renderNpcControls();
        renderRoster();
        renderCharacterSheet();
        renderMap();
        syncRosterToAll();
        syncMapToAll();
        if (state.battle.active) syncBattleStateToAll();
      } else if (target.part) {
        target.part.name = newName;
        renderCharacterSheet();
        syncMapToAll();
        if (state.battle.active) syncBattleStateToAll();
      } else if (target.marker) {
        target.marker.name = newName;
        renderCharacterSheet();
        renderMap();
        syncMapToAll();
        if (state.battle.active) syncBattleStateToAll();
      }
    });
  }

  btnToggleSheet.addEventListener("click", () => {
    const collapsed = sheetBody.classList.toggle("hidden");
    btnToggleSheet.textContent = collapsed ? "펼치기" : "접기";
  });

  sheetInputs.forEach((inp) => {
    inp.addEventListener("change", () => {
      if (!state.isHost) return;
      const field = inp.dataset.sheetField;
      const patch = sanitizeSheetPatch({
        [field]: inp.type === "number" ? Number(inp.value) : inp.value,
      });

      const target = getSheetEntryByKey(state.selectedSheetKey);
      if (!target) return;
      if (target.part) {
        Object.assign(target.part, patch);
        syncMapToAll();
        if (state.battle.active) syncBattleStateToAll();
      } else if (target.marker) {
        target.marker.enemySheet = {
          ...(target.marker.enemySheet || createDefaultSheet()),
          ...patch,
        };
        if ("enemyCategory" in patch) renderMap();
        if ("epithet" in patch && state.battle.active) renderBattleArena();
        syncMapToAll();
      } else {
        const prevDead =
          target.kind === "player" && isPlayerDead(target.entity);
        const prevHunger = Number(target.entity.sheet?.hungerStage) || 0;
        const nextSheet = {
          ...(target.entity.sheet || createDefaultSheet()),
          ...patch,
        };
        if ("hungerStage" in patch) {
          const nextHunger = Number(nextSheet.hungerStage) || 0;
          if (prevHunger !== 4 && nextHunger === 4) {
            nextSheet.maxHp = Math.max(1, (Number(nextSheet.maxHp) || 20) - 10);
            nextSheet.hp = Math.min(Number(nextSheet.hp) || 0, nextSheet.maxHp);
          } else if (prevHunger === 4 && nextHunger !== 4) {
            nextSheet.maxHp = (Number(nextSheet.maxHp) || 10) + 10;
          }
        }
        target.entity.sheet = nextSheet;
        const nowDead =
          target.kind === "player" && isPlayerDead(target.entity);
        syncRosterToAll();
        if (target.kind === "player" && prevDead !== nowDead) {
          const msg = nowDead
            ? `${target.entity.name} 님이 사망 상태가 되었습니다.`
            : `${target.entity.name} 님이 소생했습니다.`;
          appendLog({ kind: "system", text: msg });
          broadcast({ type: "system", text: msg });
        }
      }
    });
  });

  // === GM Controls: Rigged Dice & NPCs ===
  function rollDiceWithRig(sides) {
    const raw = riggedDiceInput.value.trim();
    if (raw !== "" && !Number.isNaN(Number(raw))) {
      const forced = parseInt(raw, 10);
      riggedDiceInput.value = "";
      return forced;
    }
    return Math.floor(Math.random() * sides) + 1;
  }

  function getActiveGmSpeaker() {
    const val = speakerSelect.value;
    if (val && val.startsWith("npc:")) {
      const name = val.slice(4);
      const npc = state.npcs.find((n) => n.name === name);
      return {
        sender: name,
        isGm: false,
        isNpc: true,
        npcColor: npc ? npc.color : "#6fd6c4",
      };
    }
    return { sender: state.gmName, isGm: true, isNpc: false, npcColor: "" };
  }

  function renderNpcControls() {
    const prevSelection = speakerSelect.value;

    npcListEl.innerHTML = "";
    state.npcs.forEach((npc) => {
      const li = document.createElement("li");
      li.className = "npc-chip";
      li.style.color = npc.color;
      li.style.borderColor = npc.color;

      const nameSpan = document.createElement("span");
      nameSpan.textContent = npc.name;

      const removeBtn = document.createElement("button");
      removeBtn.type = "button";
      removeBtn.className = "npc-remove-btn";
      removeBtn.setAttribute("aria-label", `${npc.name} 삭제`);
      removeBtn.textContent = "×";
      removeBtn.addEventListener("click", () => {
        state.npcs = state.npcs.filter((n) => n.name !== npc.name);
        renderNpcControls();
        syncRosterToAll();
      });

      li.appendChild(nameSpan);
      li.appendChild(removeBtn);
      npcListEl.appendChild(li);
    });

    speakerSelect.innerHTML = "";
    const gmOpt = document.createElement("option");
    gmOpt.value = "__GM__";
    gmOpt.textContent = `GM (${state.gmName})`;
    speakerSelect.appendChild(gmOpt);

    state.npcs.forEach((npc) => {
      const opt = document.createElement("option");
      opt.value = `npc:${npc.name}`;
      opt.textContent = `NPC: ${npc.name}`;
      speakerSelect.appendChild(opt);
    });

    if (
      prevSelection &&
      Array.from(speakerSelect.options).some((o) => o.value === prevSelection)
    ) {
      speakerSelect.value = prevSelection;
    }
  }

  function addNpc() {
    if (!state.isHost) return;
    const name = npcNameInput.value.trim();
    if (!name) return;
    const color = sanitizeHexColor(npcColorInput.value);

    const existing = state.npcs.find((n) => n.name === name);
    if (existing) {
      existing.color = color;
    } else {
      state.npcs.push({ name, color, sheet: createDefaultSheet() });
    }
    renderNpcControls();
    syncRosterToAll();
    speakerSelect.value = `npc:${name}`;
    npcNameInput.value = "";
  }

  btnAddNpc.addEventListener("click", addNpc);
  npcNameInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      addNpc();
    }
  });

  function renderRoster() {
    rosterList.innerHTML = "";
    const connectedCount = state.slots.filter((s) => s.connected).length;
    rosterCount.textContent = `${connectedCount} / ${state.slots.length}`;

    // GM row
    const gmItem = document.createElement("li");
    gmItem.className = "roster-item";
    gmItem.innerHTML = `
      <div class="roster-name-wrap">
        <span class="status-dot online"></span>
        <span class="roster-name"></span>
      </div>
      <span class="roster-tag online">GM</span>
    `;
    gmItem.querySelector(".roster-name").textContent = state.gmName;
    rosterList.appendChild(gmItem);

    // Player slots
    state.slots.forEach((slot) => {
      const dead = isPlayerDead(slot);
      const isSpec = isPlayerSpectator(slot);
      const li = document.createElement("li");
      li.className = `roster-item${dead ? " is-dead" : ""}${isSpec ? " is-spectator" : ""}`;

      const left = document.createElement("div");
      left.className = "roster-name-wrap";
      left.style.cursor = "pointer";
      left.title = "클릭하여 캐릭터 시트 보기";
      left.addEventListener("click", () => {
        state.selectedSheetKey = `player:${slot.name}`;
        renderCharacterSheet();
      });

      const dot = document.createElement("span");
      dot.className = `status-dot ${slot.connected ? "online" : "waiting"}`;

      const textCol = document.createElement("div");
      textCol.style.minWidth = "0";

      const nameSpan = document.createElement("div");
      nameSpan.className = "roster-name";
      nameSpan.textContent = slot.name;

      const sheet = slot.sheet || createDefaultSheet();
      const subSpan = document.createElement("div");
      subSpan.className = "roster-sub";
      subSpan.textContent = `HP ${sheet.hp}/${sheet.maxHp} · SAN ${sheet.san}/${sheet.maxSan}`;

      textCol.appendChild(nameSpan);
      textCol.appendChild(subSpan);

      left.appendChild(dot);
      left.appendChild(textCol);
      li.appendChild(left);

      const right = document.createElement("div");
      right.style.display = "flex";
      right.style.alignItems = "center";
      right.style.gap = "6px";

      if (dead) {
        const deadTag = document.createElement("span");
        deadTag.className = "dead-tag";
        deadTag.textContent = "[사망]";
        right.appendChild(deadTag);
      }

      if (state.isHost) {
        const specLbl = document.createElement("label");
        specLbl.className = "spectator-toggle";
        specLbl.title = "관전화 토글";
        const specCb = document.createElement("input");
        specCb.type = "checkbox";
        specCb.checked = isSpec;
        specCb.addEventListener("change", () => {
          slot.spectator = specCb.checked;
          syncRosterToAll();
          hostLogAndBroadcast(
            slot.spectator
              ? `👁 ${slot.name} 님이 관전 상태로 전환되었습니다.`
              : `👁 ${slot.name} 님의 관전 상태가 해제되었습니다.`
          );
        });
        const specTxt = document.createElement("span");
        specTxt.textContent = "관전";
        specLbl.appendChild(specCb);
        specLbl.appendChild(specTxt);
        right.appendChild(specLbl);
      } else if (isSpec) {
        const specTag = document.createElement("span");
        specTag.className = "spectator-tag";
        specTag.textContent = "[관전]";
        right.appendChild(specTag);
      }

      const tag = document.createElement("span");
      tag.className = `roster-tag ${slot.connected ? "online" : ""}`;
      tag.textContent = slot.connected ? "접속됨" : "대기 중";
      right.appendChild(tag);

      if (state.isHost && slot.connected && slot.peerId) {
        const kickBtn = document.createElement("button");
        kickBtn.type = "button";
        kickBtn.className = "btn btn-danger kick-btn";
        kickBtn.textContent = "내보내기";
        kickBtn.addEventListener("click", () => kickPlayer(slot));
        right.appendChild(kickBtn);
      }

      if (state.isHost) {
        const delBtn = document.createElement("button");
        delBtn.type = "button";
        delBtn.className = "btn btn-ghost kick-btn";
        delBtn.textContent = "삭제";
        delBtn.addEventListener("click", () => deletePlayerSlot(slot));
        right.appendChild(delBtn);
      }

      li.appendChild(right);
      rosterList.appendChild(li);
    });
  }

  function addPlayerSlot() {
    if (!state.isHost) return;
    const name = addPlayerNameInput.value.trim();
    if (!name) return;
    if (state.slots.some((s) => s.name === name)) {
      appendLog({
        kind: "system",
        text: `"${name}" 플레이어는 이미 목록에 있습니다.`,
      });
      return;
    }
    state.slots.push({
      name,
      connected: false,
      peerId: null,
      sheet: createDefaultSheet(),
      lastActionAt: 0,
    });
    addPlayerNameInput.value = "";
    syncRosterToAll();
    const msg = `${name} 플레이어가 세션 명단에 추가되었습니다.`;
    appendLog({ kind: "system", text: msg });
    broadcast({ type: "system", text: msg });
  }

  function deletePlayerSlot(slot) {
    if (!state.isHost) return;
    if (slot.connected && slot.peerId) {
      const conn = state.connections.get(slot.peerId);
      if (conn) {
        conn.send({
          type: "kicked",
          reason: "호스트에 의해 플레이어 목록에서 삭제되었습니다.",
        });
        setTimeout(() => conn.close(), 100);
      }
      state.connections.delete(slot.peerId);
    }
    state.slots = state.slots.filter((s) => s.name !== slot.name);
    syncRosterToAll();
    const msg = `${slot.name} 플레이어가 세션 명단에서 삭제되었습니다.`;
    appendLog({ kind: "system", text: msg });
    broadcast({ type: "system", text: msg });
  }

  btnAddPlayer.addEventListener("click", addPlayerSlot);
  addPlayerNameInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      addPlayerSlot();
    }
  });

  // === Host Logic ===
  const PEER_CHUNK_SIZE = 40000;

  async function safeSend(conn, payload) {
    if (!conn || !conn.open) return;
    try {
      const raw = JSON.stringify(payload);
      if (raw.length <= PEER_CHUNK_SIZE) {
        conn.send(payload);
        return;
      }
      const total = Math.ceil(raw.length / PEER_CHUNK_SIZE);
      const chunkId = `chk-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      for (let i = 0; i < total; i++) {
        if (!conn.open) return;
        const part = raw.slice(i * PEER_CHUNK_SIZE, (i + 1) * PEER_CHUNK_SIZE);
        conn.send({
          type: "chunk-part",
          chunkId,
          index: i,
          total,
          part,
        });
        if (i + 1 < total) {
          await new Promise((r) => setTimeout(r, 8));
        }
      }
    } catch (err) {
      console.error("safeSend error:", err);
    }
  }

  function createChunkReceiver(onMessage) {
    const chunks = new Map();
    return (data) => {
      if (!data || typeof data !== "object") return;
      if (data.type === "chunk-part") {
        const { chunkId, index, total, part } = data;
        if (!chunkId || !Number.isInteger(index) || !Number.isInteger(total) || total <= 0) {
          return;
        }
        let entry = chunks.get(chunkId);
        if (!entry) {
          entry = { total, parts: new Array(total), received: 0 };
          chunks.set(chunkId, entry);
        }
        if (entry.parts[index] === undefined) {
          entry.parts[index] = String(part || "");
          entry.received += 1;
        }
        if (entry.received >= entry.total) {
          chunks.delete(chunkId);
          try {
            const parsed = JSON.parse(entry.parts.join(""));
            onMessage(parsed);
          } catch (err) {
            console.error("chunk reassemble error:", err);
          }
        }
        return;
      }
      onMessage(data);
    };
  }

  function broadcast(payload, excludePeerId = null) {
    state.connections.forEach((conn, peerId) => {
      if (peerId !== excludePeerId && conn.open) {
        safeSend(conn, payload);
      }
    });
  }

  function syncRosterToAll() {
    renderRoster();
    renderCharacterSheet();
    updateDeadStateUI();
    if (state.battle.active) renderBattleArena();
    const publicSlots = state.slots.map(({ name, connected, spectator, sheet }) => ({
      name,
      connected,
      spectator: Boolean(spectator),
      sheet,
    }));
    broadcast({
      type: "roster-sync",
      gmName: state.gmName,
      slots: publicSlots,
      npcs: state.npcs,
    });
  }

  function kickPlayer(slot) {
    const conn = state.connections.get(slot.peerId);
    if (conn) {
      conn.send({
        type: "kicked",
        reason: "호스트에 의해 세션에서 내보내졌습니다.",
      });
      setTimeout(() => conn.close(), 100);
    }
    const kickedName = slot.name;
    state.connections.delete(slot.peerId);
    slot.connected = false;
    slot.peerId = null;
    syncRosterToAll();
    const msg = `${kickedName} 님이 호스트에 의해 퇴장되었습니다.`;
    appendLog({ kind: "system", text: msg });
    broadcast({ type: "system", text: msg });
  }

  function handleHostIncomingConnection(conn) {
    let authenticatedSlot = null;

    const handleHostData = (data) => {
      if (!data || typeof data !== "object") return;

      if (data.type === "join-request") {
        const requestedName = String(data.name || "").trim();

        if (!requestedName) {
          conn.send({
            type: "join-rejected",
            reason: "플레이어 이름을 입력해주세요.",
          });
          setTimeout(() => conn.close(), 150);
          return;
        }

        const slot = state.slots.find((s) => s.name === requestedName);
        if (!slot) {
          conn.send({
            type: "join-rejected",
            reason: `"${requestedName}"은(는) 등록되지 않은 플레이어 이름입니다. 호스트가 지정한 정확한 이름을 입력해주세요.`,
          });
          setTimeout(() => conn.close(), 150);
          return;
        }

        if (slot.connected) {
          conn.send({
            type: "join-rejected",
            reason: `"${requestedName}" 플레이어는 이미 다른 사용자가 접속 중입니다.`,
          });
          setTimeout(() => conn.close(), 150);
          return;
        }

        // Accept connection
        slot.connected = true;
        slot.peerId = conn.peer;
        authenticatedSlot = slot;
        state.connections.set(conn.peer, conn);

        safeSend(conn, {
          type: "join-accepted",
          roomId: state.roomId,
          gmName: state.gmName,
          assignedName: slot.name,
          slots: state.slots.map(({ name, connected, sheet }) => ({
            name,
            connected,
            sheet,
          })),
          npcs: state.npcs,
          mapState: state.mapState,
          slowModeSeconds: state.slowModeSeconds,
          battle: state.battle,
          ambientBgm: state.ambientBgm,
        });

        syncRosterToAll();
        const joinMsg = `${slot.name} 님이 세션에 입장했습니다.`;
        appendLog({ kind: "system", text: joinMsg });
        broadcast({ type: "system", text: joinMsg }, conn.peer);
        return;
      }

      // Ignore unauthenticated messages
      if (!authenticatedSlot) return;

      const isRateLimitedAction =
        data.type === "chat" ||
        data.type === "chat-image" ||
        data.type === "dice";
      if (isRateLimitedAction && state.slowModeSeconds > 0) {
        const now = Date.now();
        const elapsed = (now - (authenticatedSlot.lastActionAt || 0)) / 1000;
        if (elapsed < state.slowModeSeconds) {
          const remaining = Math.ceil(state.slowModeSeconds - elapsed);
          conn.send({ type: "slowmode-notice", remaining });
          return;
        }
        authenticatedSlot.lastActionAt = now;
      }

      if (data.type === "typing") {
        const isTyping = Boolean(data.isTyping);
        setUserTyping(authenticatedSlot.name, isTyping);
        broadcast(
          { type: "typing", sender: authenticatedSlot.name, isTyping },
          conn.peer
        );
        return;
      }

      if (data.type === "chat") {
        setUserTyping(authenticatedSlot.name, false);
        broadcast(
          { type: "typing", sender: authenticatedSlot.name, isTyping: false },
          conn.peer
        );
        const text = String(data.text || "").trim();
        if (!text) return;
        const dead = isPlayerDead(authenticatedSlot);
        const spectator = isPlayerSpectator(authenticatedSlot);
        const isEgoist =
          getSanityBreakState(authenticatedSlot.sheet)?.title === "이기주의";
        const msgId = `msg-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
        const packet = {
          type: "chat",
          id: msgId,
          sender: authenticatedSlot.name,
          isGm: false,
          isDead: dead,
          isSpectator: spectator,
          text,
        };
        appendLog({
          id: msgId,
          kind: "chat",
          sender: packet.sender,
          isGm: false,
          isDead: dead,
          isSpectator: spectator,
          text,
        });
        if (isEgoist) {
          conn.send(packet);
        } else {
          broadcast(packet);
        }
      } else if (data.type === "chat-image") {
        const imageData = String(data.imageData || "");
        if (!imageData.startsWith("data:image/")) return;
        const text = String(data.text || "").trim();
        const dead = isPlayerDead(authenticatedSlot);
        const spectator = isPlayerSpectator(authenticatedSlot);
        const isEgoist =
          getSanityBreakState(authenticatedSlot.sheet)?.title === "이기주의";
        const msgId = `msg-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
        const packet = {
          type: "chat-image",
          id: msgId,
          sender: authenticatedSlot.name,
          isGm: false,
          isNpc: false,
          isDead: dead,
          isSpectator: spectator,
          text,
          imageData,
        };
        appendLog({
          id: msgId,
          kind: "image",
          sender: packet.sender,
          isGm: false,
          isDead: dead,
          isSpectator: spectator,
          text,
          imageData,
        });
        if (isEgoist) {
          conn.send(packet);
        } else {
          broadcast(packet);
        }
      } else if (data.type === "msg-edit") {
        const msgId = String(data.id || "");
        const newText = String(data.text || "").trim();
        const entry = state.logHistory.find((h) => h.id === msgId);
        if (
          entry &&
          !entry.isGm &&
          !entry.isNpc &&
          entry.sender === authenticatedSlot.name &&
          (newText || entry.kind === "image")
        ) {
          applyMessageEdit(msgId, newText);
          broadcast({ type: "msg-edit", id: msgId, text: newText });
        }
      } else if (data.type === "msg-delete") {
        const msgId = String(data.id || "");
        const entry = state.logHistory.find((h) => h.id === msgId);
        if (
          entry &&
          !entry.isGm &&
          !entry.isNpc &&
          entry.sender === authenticatedSlot.name
        ) {
          applyMessageDelete(msgId);
          broadcast({ type: "msg-delete", id: msgId });
        }
      } else if (data.type === "battle-action") {
        if (isPlayerSpectator(authenticatedSlot)) return;
        handlePlayerBattleAction(authenticatedSlot, data);
      } else if (data.type === "dice") {
        if (isPlayerDead(authenticatedSlot)) {
          conn.send({
            type: "system",
            text: "사망 상태에서는 주사위를 굴릴 수 없습니다.",
          });
          return;
        }
        if (isPlayerSpectator(authenticatedSlot)) {
          conn.send({
            type: "system",
            text: "관전 상태에서는 주사위를 굴릴 수 없습니다.",
          });
          return;
        }
        const sides = Number(data.sides) || 20;
        const result = rollDiceWithRig(sides);
        const text = `d${sides} 주사위 굴림 → ${result}`;
        const packet = {
          type: "dice",
          sender: authenticatedSlot.name,
          isGm: false,
          isNpc: false,
          text,
        };
        appendLog({ kind: "dice", sender: packet.sender, isGm: false, text });
        broadcast(packet);
      }
    };

    conn.on("data", createChunkReceiver(handleHostData));

    const handleDisconnect = () => {
      if (!authenticatedSlot) return;
      if (authenticatedSlot.peerId === conn.peer) {
        authenticatedSlot.connected = false;
        authenticatedSlot.peerId = null;
        state.connections.delete(conn.peer);
        setUserTyping(authenticatedSlot.name, false);
        broadcast({
          type: "typing",
          sender: authenticatedSlot.name,
          isTyping: false,
        });
        syncRosterToAll();
        const leaveMsg = `${authenticatedSlot.name} 님의 연결이 종료되었습니다.`;
        appendLog({ kind: "system", text: leaveMsg });
        broadcast({ type: "system", text: leaveMsg });
      }
    };

    conn.on("close", handleDisconnect);
    conn.on("error", handleDisconnect);
  }

  hostForm.addEventListener("submit", (e) => {
    e.preventDefault();
    clearError(hostErrorEl);

    if (typeof Peer === "undefined") {
      showError(hostErrorEl, "PeerJS 라이브러리를 불러오지 못했습니다. 인터넷 연결을 확인해주세요.");
      return;
    }

    const gmName = hostGmNameInput.value.trim() || "GM";
    const slotInputs = Array.from(slotsContainer.querySelectorAll("input"));
    const names = slotInputs.map((inp) => inp.value.trim());

    if (names.some((n) => !n)) {
      showError(hostErrorEl, "모든 플레이어의 이름을 입력해주세요.");
      return;
    }

    const uniqueNames = new Set(names);
    if (uniqueNames.size !== names.length) {
      showError(hostErrorEl, "플레이어 이름은 서로 중복될 수 없습니다.");
      return;
    }

    const roomId = generateRoomCode();
    state.isHost = true;
    state.roomId = roomId;
    state.gmName = gmName;
    state.myName = gmName;
    state.slots = names.map((name) => ({
      name,
      connected: false,
      peerId: null,
      sheet: createDefaultSheet(),
    }));
    state.connections.clear();
    state.mapState = { imageData: "", scale: 100, isometric: false, markers: [] };

    btnStartHost.disabled = true;
    setBadge("connecting", "호스팅 시작 중...");

    const peer = new Peer(roomId, { debug: 1, pingInterval: 5000 });
    state.peer = peer;
    let hostOpenedOnce = false;
    let hostReconnectTimer = null;

    peer.on("open", () => {
      btnStartHost.disabled = false;
      setBadge("online", "호스팅 중");
      if (!hostOpenedOnce) {
        hostOpenedOnce = true;
        enterRoomView();
        renderRoster();
        appendLog({
          kind: "system",
          text: `세션이 열렸습니다. 방 코드(${roomId}) 또는 초대 링크를 플레이어에게 공유하세요.`,
        });
      } else {
        appendLog({
          kind: "system",
          text: "✅ 시그널링 서버에 다시 연결되었습니다.",
        });
      }
    });

    peer.on("connection", handleHostIncomingConnection);

    peer.on("disconnected", () => {
      if (state.peer !== peer || peer.destroyed) return;
      setBadge("connecting", "재연결 중...");
      appendLog({
        kind: "system",
        text: "⚠ 시그널링 서버 연결이 끊어졌습니다. 자동 재연결을 시도합니다...",
      });
      clearTimeout(hostReconnectTimer);
      hostReconnectTimer = setTimeout(() => {
        if (state.peer === peer && !peer.destroyed && peer.disconnected) {
          try {
            peer.reconnect();
          } catch {}
        }
      }, 1000);
    });

    peer.on("error", (err) => {
      btnStartHost.disabled = false;
      setBadge("error", "연결 오류");
      const errText = `호스팅 오류 (${err.type || "error"}): ${err.message || "알 수 없는 오류"}`;
      showError(hostErrorEl, errText);
      if (viewRoom.classList.contains("active")) {
        appendLog({ kind: "system", text: `⚠ ${errText}` });
      }
      if (
        state.peer === peer &&
        !peer.destroyed &&
        peer.disconnected &&
        ["network", "disconnected", "socket-error", "server-error"].includes(err.type)
      ) {
        clearTimeout(hostReconnectTimer);
        hostReconnectTimer = setTimeout(() => {
          if (state.peer === peer && !peer.destroyed && peer.disconnected) {
            try {
              peer.reconnect();
            } catch {}
          }
        }, 2500);
      }
    });
  });

  // === Client (Player) Logic ===
  joinForm.addEventListener("submit", (e) => {
    e.preventDefault();
    clearError(joinErrorEl);

    if (typeof Peer === "undefined") {
      showError(joinErrorEl, "PeerJS 라이브러리를 불러오지 못했습니다. 인터넷 연결을 확인해주세요.");
      return;
    }

    const roomId = joinRoomIdInput.value.trim().toUpperCase();
    const playerName = joinPlayerNameInput.value.trim();

    if (!roomId || !playerName) {
      showError(joinErrorEl, "방 코드와 플레이어 이름을 모두 입력해주세요.");
      return;
    }

    btnJoinRoom.disabled = true;
    setBadge("connecting", "세션 접속 중...");

    const peer = new Peer(undefined, { debug: 1, pingInterval: 5000 });
    state.peer = peer;
    state.isHost = false;

    peer.on("open", () => {
      const conn = peer.connect(roomId, { reliable: true });
      state.hostConn = conn;

      conn.on("open", () => {
        conn.send({ type: "join-request", name: playerName });
      });

      const handleClientData = (data) => {
        if (!data || typeof data !== "object") return;

        if (data.type === "join-accepted") {
          btnJoinRoom.disabled = false;
          state.roomId = data.roomId;
          state.gmName = data.gmName;
          state.myName = data.assignedName;
          state.slots = data.slots;
          if (Array.isArray(data.npcs)) state.npcs = data.npcs;
          if (data.mapState) state.mapState = data.mapState;
          if (data.battle) state.battle = data.battle;
          if (data.ambientBgm) state.ambientBgm = data.ambientBgm;
          state.slowModeSeconds = Number(data.slowModeSeconds) || 0;
          setBadge("online", "접속됨");
          enterRoomView();
          renderRoster();
          if (state.battle.active && state.battle.bgm?.videoId) {
            startBattleBgm(state.battle.bgm);
          } else if (state.ambientBgm?.videoId) {
            startBattleBgm(state.ambientBgm);
          }
          appendLog({
            kind: "system",
            text: `"${state.myName}" 플레이어로 세션에 입장했습니다.`,
          });
        } else if (data.type === "join-rejected") {
          btnJoinRoom.disabled = false;
          setBadge("idle", "오프라인");
          showError(joinErrorEl, data.reason || "입장이 거부되었습니다.");
          cleanupPeer();
        } else if (data.type === "roster-sync") {
          state.gmName = data.gmName;
          state.slots = data.slots;
          if (Array.isArray(data.npcs)) state.npcs = data.npcs;
          renderRoster();
          renderCharacterSheet();
          renderMap();
          updateDeadStateUI();
          if (state.battle.active) renderBattleArena();
        } else if (data.type === "map-sync") {
          if (data.mapState) {
            state.mapState = data.mapState;
            renderMap();
            renderCharacterSheet();
            if (state.battle.active) renderBattleArena();
          }
        } else if (data.type === "system") {
          appendLog({ kind: "system", text: data.text });
        } else if (data.type === "chat") {
          setUserTyping(String(data.sender || ""), false);
          appendLog({
            id: data.id || "",
            kind: "chat",
            sender: data.sender,
            isGm: data.isGm,
            isNpc: data.isNpc,
            isDead: Boolean(data.isDead),
            isSpectator: Boolean(data.isSpectator),
            npcColor: data.npcColor,
            text: data.text,
          });
        } else if (data.type === "chat-image") {
          setUserTyping(String(data.sender || ""), false);
          appendLog({
            id: data.id || "",
            kind: "image",
            sender: data.sender,
            isGm: data.isGm,
            isNpc: data.isNpc,
            isDead: Boolean(data.isDead),
            isSpectator: Boolean(data.isSpectator),
            npcColor: data.npcColor,
            text: data.text,
            imageData: data.imageData,
          });
        } else if (data.type === "msg-edit") {
          applyMessageEdit(String(data.id || ""), String(data.text || ""));
        } else if (data.type === "msg-delete") {
          applyMessageDelete(String(data.id || ""));
        } else if (data.type === "battle-action") {
        handlePlayerBattleAction(authenticatedSlot, data);
      } else if (data.type === "dice") {
          appendLog({
            kind: "dice",
            sender: data.sender,
            isGm: data.isGm,
            isNpc: data.isNpc,
            npcColor: data.npcColor,
            text: data.text,
          });
        } else if (data.type === "slowmode-sync") {
          state.slowModeSeconds = Number(data.seconds) || 0;
          updateSlowmodeBadge();
        } else if (data.type === "slowmode-notice") {
          appendLog({
            kind: "system",
            text: `슬로우 모드 적용 중입니다. ${data.remaining}초 후 다시 시도하세요.`,
          });
        } else if (data.type === "omen-trigger") {
          triggerOmenEffect();
        } else if (data.type === "boss-intro-trigger") {
          triggerBossIntro();
        } else if (data.type === "chapter-intro-trigger") {
          triggerChapterIntro(data);
        } else if (data.type === "battle-start") {
          if (data.battle) {
            state.battle = data.battle;
            renderBattleArena();
            if (state.battle.bgm?.videoId) {
              startBattleBgm(state.battle.bgm);
            }
            if (state.battle.isBossBattle) {
              triggerBossIntro();
            }
          }
        } else if (data.type === "battle-sync") {
          if (data.battle) {
            state.battle = data.battle;
            renderBattleArena();
          }
        } else if (data.type === "battle-end") {
          // 전투 종료 시 잔여 방어도·힘 버프 초기화
          [...(state.battle.allies || []), ...(state.battle.enemies || [])].forEach((unitKey) => {
            const uSheet = getUnitSheet(unitKey);
            if (Number(uSheet.shield) > 0 || Number(uSheet.powerBuff) > 0) {
              saveUnitSheet(unitKey, { ...uSheet, shield: 0, powerBuff: 0 });
            }
          });

          state.battle.active = false;
          stopBattleBgm();
          if (state.ambientBgm?.videoId) {
            startBattleBgm(state.ambientBgm);
          }
          renderBattleArena();
        } else if (data.type === "bgm-sync") {
          state.ambientBgm = data.bgm || null;
          if (!state.battle.active) {
            if (state.ambientBgm?.videoId) {
              startBattleBgm(state.ambientBgm);
            } else {
              stopBattleBgm();
            }
          }
        } else if (data.type === "session-restore") {
          applyRestoredSession(data.session);
        } else if (data.type === "log-import") {
          if (Array.isArray(data.entries)) {
            appendLog({ kind: "system", text: "--- 불러온 세션 로그 ---" });
            data.entries.forEach((entry) => appendLog(entry));
            appendLog({ kind: "system", text: "--- 불러온 로그 끝 ---" });
          }
        } else if (data.type === "typing") {
          setUserTyping(String(data.sender || ""), Boolean(data.isTyping));
        } else if (data.type === "kicked") {
          alert(data.reason || "세션에서 퇴장되었습니다.");
          leaveRoom();
        }
      };

      conn.on("data", createChunkReceiver(handleClientData));

      conn.on("close", () => {
        if (viewRoom.classList.contains("active")) {
          setBadge("error", "연결 끊김");
          appendLog({
            kind: "system",
            text: "호스트와의 연결이 끊어졌습니다.",
          });
        }
      });

      conn.on("error", () => {
        btnJoinRoom.disabled = false;
        setBadge("error", "접속 실패");
        showError(joinErrorEl, "호스트에 연결할 수 없습니다. 방 코드를 확인해주세요.");
      });
    });

    peer.on("error", (err) => {
      btnJoinRoom.disabled = false;
      setBadge("error", "연결 오류");
      const msg =
        err.type === "peer-unavailable"
          ? "해당 방 코드를 찾을 수 없습니다. 호스트가 세션을 열었는지 확인해주세요."
          : `접속 오류: ${err.message || err.type}`;
      showError(joinErrorEl, msg);
      cleanupPeer();
    });
  });

  // === Slowmode, Chat Images, Full Session Backup, Omen Effect ===
  function updateSlowmodeBadge() {
    if (state.slowModeSeconds > 0) {
      slowmodeBadge.textContent = `슬로우 ${state.slowModeSeconds}초`;
      slowmodeBadge.classList.remove("hidden");
    } else {
      slowmodeBadge.classList.add("hidden");
    }
  }

  function checkPlayerSlowmode() {
    if (state.isHost || state.slowModeSeconds <= 0) return true;
    const now = Date.now();
    const elapsed = (now - state.lastPlayerActionAt) / 1000;
    if (elapsed < state.slowModeSeconds) {
      const remaining = Math.ceil(state.slowModeSeconds - elapsed);
      appendLog({
        kind: "system",
        text: `슬로우 모드 적용 중입니다. ${remaining}초 후 다시 시도하세요.`,
      });
      return false;
    }
    state.lastPlayerActionAt = now;
    return true;
  }

  colonyDangerInput.addEventListener("change", () => {
    if (!state.isHost) return;
    state.colonyCoreDanger = Math.max(
      0,
      Math.trunc(Number(colonyDangerInput.value) || 0)
    );
    colonyDangerInput.value = state.colonyCoreDanger;
    if (state.battle.active) {
      state.battle.colonyCoreDanger = state.colonyCoreDanger;
      syncBattleStateToAll();
    }
  });

  slowmodeInput.addEventListener("change", () => {
    if (!state.isHost) return;
    const sec = Math.max(0, Math.min(300, Math.trunc(Number(slowmodeInput.value) || 0)));
    slowmodeInput.value = sec;
    state.slowModeSeconds = sec;
    updateSlowmodeBadge();
    broadcast({ type: "slowmode-sync", seconds: sec });
    appendLog({
      kind: "system",
      text:
        sec > 0
          ? `채팅 슬로우 모드가 ${sec}초로 설정되었습니다.`
          : "채팅 슬로우 모드가 해제되었습니다.",
    });
  });

  // YouTube IFrame Player for Omen Effect & Battle BGM
  let ytPlayer = null;
  let battleYtPlayer = null;
  let battleBgmLoopTimer = null;
  let omenFadeStartTimer = null;
  let omenFadeInterval = null;
  let omenHideTimer = null;

  function initYouTubeOmenPlayer() {
    if (!window.YT || !window.YT.Player) return;
    if (!ytPlayer) {
      ytPlayer = new window.YT.Player("omen-yt-player", {
        height: "1",
        width: "1",
        videoId: "NEhOvYGAwzk",
        playerVars: {
          autoplay: 0,
          controls: 0,
          disablekb: 1,
          fs: 0,
          rel: 0,
        },
      });
    }
    if (!battleYtPlayer) {
      battleYtPlayer = new window.YT.Player("battle-yt-player", {
        height: "1",
        width: "1",
        playerVars: {
          autoplay: 0,
          controls: 0,
          disablekb: 1,
          fs: 0,
          rel: 0,
        },
        events: {
          onReady: () => {
            const activeBgm = getActiveBgm();
            if (activeBgm) {
              startBattleBgm(activeBgm);
            }
          },
          onStateChange: (ev) => {
            const activeBgm = getActiveBgm();
            if (ev.data === window.YT.PlayerState.ENDED && activeBgm) {
              const startSec = Number(activeBgm.startSec) || 0;
              battleYtPlayer.seekTo(startSec, true);
              battleYtPlayer.playVideo();
            }
          },
        },
      });
    }
  }

  window.onYouTubeIframeAPIReady = initYouTubeOmenPlayer;
  if (window.YT && window.YT.Player) {
    initYouTubeOmenPlayer();
  }

  function clearOmenTimers() {
    if (omenFadeStartTimer) clearTimeout(omenFadeStartTimer);
    if (omenFadeInterval) clearInterval(omenFadeInterval);
    if (omenHideTimer) clearTimeout(omenHideTimer);
    omenFadeStartTimer = null;
    omenFadeInterval = null;
    omenHideTimer = null;
  }

  function stopOmenEffect() {
    clearOmenTimers();
    omenBanner.classList.remove("is-visible");
    omenBanner.classList.add("hidden");
    if (ytPlayer && typeof ytPlayer.stopVideo === "function") {
      try {
        ytPlayer.stopVideo();
      } catch {}
    }
  }

  function triggerOmenEffect() {
    clearOmenTimers();
    omenBanner.classList.remove("hidden");
    requestAnimationFrame(() => {
      omenBanner.classList.add("is-visible");
    });

    if (ytPlayer && typeof ytPlayer.playVideo === "function") {
      try {
        ytPlayer.setVolume(100);
        ytPlayer.seekTo(0, true);
        ytPlayer.playVideo();
      } catch {}
    }

    // Play for ~3.5s, then fade out audio & banner together over ~1.5s (total ~5s)
    omenFadeStartTimer = setTimeout(() => {
      omenBanner.classList.remove("is-visible");
      let vol = 100;
      omenFadeInterval = setInterval(() => {
        vol = Math.max(0, vol - 7);
        if (ytPlayer && typeof ytPlayer.setVolume === "function") {
          try {
            ytPlayer.setVolume(vol);
          } catch {}
        }
        if (vol <= 0 && omenFadeInterval) {
          clearInterval(omenFadeInterval);
          omenFadeInterval = null;
        }
      }, 100);

      omenHideTimer = setTimeout(() => {
        stopOmenEffect();
      }, 1550);
    }, 3500);
  }

  btnTriggerOmen.addEventListener("click", () => {
    if (!state.isHost) return;
    triggerOmenEffect();
    broadcast({ type: "omen-trigger" });
  });

  // Boss Intro Sequence
  let bossTimers = [];
  let bossTypeInterval = null;
  let bossAudioInstances = [];

  function playBossSfx() {
    try {
      const audio = new Audio("assets/boss-sfx.mp3");
      audio.volume = 0.85;
      bossAudioInstances.push(audio);
      audio.play().catch(() => {});
    } catch {}
  }

  function populateWarningTracks() {
    if (bossWarningTopTrack.childElementCount > 0) return;
    const count = 24;
    [bossWarningTopTrack, bossWarningBottomTrack].forEach((track) => {
      for (let i = 0; i < count; i++) {
        const img = document.createElement("img");
        img.src = "assets/warning.png";
        img.alt = "WARNING!";
        track.appendChild(img);
      }
    });
  }

  function clearBossTimers() {
    bossTimers.forEach((id) => clearTimeout(id));
    bossTimers = [];
    if (bossTypeInterval) {
      clearInterval(bossTypeInterval);
      bossTypeInterval = null;
    }
    bossAudioInstances.forEach((audio) => {
      try {
        audio.pause();
        audio.currentTime = 0;
      } catch {}
    });
    bossAudioInstances = [];
  }

  function resetBossIntro() {
    clearBossTimers();
    bossIntroOverlay.classList.add("hidden");
    bossIntroOverlay.classList.remove("is-visible", "is-fading-out");
    bossBanner.classList.remove("is-visible");
    bossWarningTop.classList.remove("is-visible");
    bossWarningBottom.classList.remove("is-visible");
    bossSmileLeft.classList.remove("is-visible", "is-spread");
    bossSmileRight.classList.remove("is-visible", "is-spread");
    bossTitleImg.classList.remove("is-visible");
    bossSubtitle.textContent = "";
  }

  function triggerBossIntro() {
    resetBossIntro();
    populateWarningTracks();

    // 효과음을 0.6초 간격으로 2번 재생
    playBossSfx();
    bossTimers.push(setTimeout(playBossSfx, 600));

    // 1. 어두운 음영 배경 표시
    bossIntroOverlay.classList.remove("hidden");
    requestAnimationFrame(() => {
      bossIntroOverlay.classList.add("is-visible");
      bossBanner.classList.add("is-visible");
    });

    // 2. 위/아래 WARNING 사인 페이드인 + 좌우 이동 유지
    bossTimers.push(
      setTimeout(() => {
        bossWarningTop.classList.add("is-visible");
        bossWarningBottom.classList.add("is-visible");
      }, 500)
    );

    // 3. 두 스마일 이미지를 화면 가운데에 동시에 표시
    bossTimers.push(
      setTimeout(() => {
        bossSmileLeft.classList.add("is-visible");
        bossSmileRight.classList.add("is-visible");
      }, 1150)
    );

    // 4. 스마일들이 양옆으로 이동하면서 가운데 타이틀 페이드인
    bossTimers.push(
      setTimeout(() => {
        bossSmileLeft.classList.add("is-spread");
        bossSmileRight.classList.add("is-spread");
        bossTitleImg.classList.add("is-visible");
      }, 1850)
    );

    // 5. 타이틀 아래 텍스트 타이핑 효과 (SCDream1, 흰색)
    const fullText = "살아남은 자들만이 악몽을 극복하리라.";
    bossTimers.push(
      setTimeout(() => {
        let idx = 0;
        bossTypeInterval = setInterval(() => {
          idx += 1;
          bossSubtitle.textContent = fullText.slice(0, idx);
          if (idx >= fullText.length) {
            clearInterval(bossTypeInterval);
            bossTypeInterval = null;

            // 6. 완성 후 3초 뒤 모든 효과 페이드아웃 & 삭제 (WARNING은 페이드아웃 끝까지 이동 유지)
            bossTimers.push(
              setTimeout(() => {
                bossIntroOverlay.classList.add("is-fading-out");
                bossIntroOverlay.classList.remove("is-visible");
                bossTimers.push(
                  setTimeout(() => {
                    resetBossIntro();
                  }, 1250)
                );
              }, 3000)
            );
          }
        }, 65);
      }, 2600)
    );
  }

  btnTriggerBoss.addEventListener("click", () => {
    if (!state.isHost) return;
    triggerBossIntro();
    broadcast({ type: "boss-intro-trigger" });
  });

  // === Chapter Start Intro Effect ===
  let chapterTimers = [];
  let chapterTypeInterval = null;
  const typingSfxPool = Array.from({ length: 4 }, () => {
    const a = new Audio("assets/typing-sfx.mp3");
    a.volume = 0.6;
    return a;
  });
  let typingSfxIdx = 0;

  function playTypingSfx() {
    try {
      const audio = typingSfxPool[typingSfxIdx % typingSfxPool.length];
      typingSfxIdx += 1;
      audio.currentTime = 0;
      audio.play().catch(() => {});
    } catch {}
  }

  function resetChapterIntro() {
    chapterTimers.forEach((t) => clearTimeout(t));
    chapterTimers = [];
    if (chapterTypeInterval) {
      clearInterval(chapterTypeInterval);
      chapterTypeInterval = null;
    }
    if (!chapterIntroOverlay) return;
    chapterIntroOverlay.classList.add("hidden");
    chapterIntroOverlay.classList.remove("is-visible", "is-fading-out");
    if (chapterIntroTitle) chapterIntroTitle.textContent = "";
    if (chapterIntroSubtitle) chapterIntroSubtitle.textContent = "";
  }

  function triggerChapterIntro({
    title = "",
    titleColor = "#ffffff",
    subtitle = "",
    subtitleColor = "#d4a857",
  } = {}) {
    if (!chapterIntroOverlay) return;
    resetChapterIntro();

    const cleanTitle = String(title || "");
    const cleanSub = String(subtitle || "");
    chapterIntroTitle.style.color = sanitizeHexColor(titleColor) || "#ffffff";
    chapterIntroSubtitle.style.color = sanitizeHexColor(subtitleColor) || "#d4a857";

    // 1. 약간 반투명하게 암전
    chapterIntroOverlay.classList.remove("hidden");
    requestAnimationFrame(() => {
      chapterIntroOverlay.classList.add("is-visible");
    });

    const fadeOutAll = () => {
      // 4. 완료 약 3초 뒤 모두 동시에 천천히 페이드 아웃
      chapterTimers.push(
        setTimeout(() => {
          chapterIntroOverlay.classList.add("is-fading-out");
          chapterIntroOverlay.classList.remove("is-visible");
          chapterTimers.push(
            setTimeout(() => {
              resetChapterIntro();
            }, 1550)
          );
        }, 3000)
      );
    };

    const startSubtitleTyping = () => {
      if (!cleanSub) {
        fadeOutAll();
        return;
      }
      let sIdx = 0;
      chapterTypeInterval = setInterval(() => {
        sIdx += 1;
        const ch = cleanSub[sIdx - 1];
        chapterIntroSubtitle.textContent = cleanSub.slice(0, sIdx);
        if (ch && ch !== " ") playTypingSfx();
        if (sIdx >= cleanSub.length) {
          clearInterval(chapterTypeInterval);
          chapterTypeInterval = null;
          fadeOutAll();
        }
      }, 75);
    };

    // 2. 암전 후 제목 타이핑 (SCDream9)
    chapterTimers.push(
      setTimeout(() => {
        if (!cleanTitle) {
          startSubtitleTyping();
          return;
        }
        let tIdx = 0;
        chapterTypeInterval = setInterval(() => {
          tIdx += 1;
          const ch = cleanTitle[tIdx - 1];
          chapterIntroTitle.textContent = cleanTitle.slice(0, tIdx);
          if (ch && ch !== " ") playTypingSfx();
          if (tIdx >= cleanTitle.length) {
            clearInterval(chapterTypeInterval);
            chapterTypeInterval = null;
            // 3. 제목 완료 후 부제 타이핑 (SCDream1)
            chapterTimers.push(setTimeout(startSubtitleTyping, 280));
          }
        }, 90);
      }, 550)
    );
  }

  if (btnTriggerChapter) {
    btnTriggerChapter.addEventListener("click", () => {
      if (!state.isHost) return;
      const title = (chapterTitleInput?.value || "").trim();
      const subtitle = (chapterSubtitleInput?.value || "").trim();
      if (!title && !subtitle) return;
      const payload = {
        title,
        titleColor: chapterTitleColor?.value || "#ffffff",
        subtitle,
        subtitleColor: chapterSubtitleColor?.value || "#d4a857",
      };
      triggerChapterIntro(payload);
      broadcast({ type: "chapter-intro-trigger", ...payload });
    });
  }

  // === Battle Mode & Section-Looping YouTube BGM ===
  function parseYouTubeVideoId(url) {
    const raw = String(url || "").trim();
    if (!raw) return "";
    if (/^[a-zA-Z0-9_-]{11}$/.test(raw)) return raw;
    try {
      const u = new URL(raw);
      if (u.hostname.includes("youtu.be")) {
        return u.pathname.replace("/", "").slice(0, 11);
      }
      const v = u.searchParams.get("v");
      if (v) return v.slice(0, 11);
      const parts = u.pathname.split("/").filter(Boolean);
      const idx = parts.findIndex((p) => p === "embed" || p === "shorts" || p === "live");
      if (idx !== -1 && parts[idx + 1]) return parts[idx + 1].slice(0, 11);
    } catch {}
    return "";
  }

  function parseTimeToSeconds(val) {
    const str = String(val || "").trim();
    if (!str) return 0;
    if (/^\d+(\.\d+)?$/.test(str)) return Math.max(0, Number(str));
    const parts = str.split(":").map((p) => Number(p));
    if (parts.some((n) => Number.isNaN(n) || n < 0)) return 0;
    if (parts.length === 2) return parts[0] * 60 + parts[1];
    if (parts.length === 3) return parts[0] * 3600 + parts[1] * 60 + parts[2];
    return 0;
  }

  function getActiveBgm() {
    if (state.battle.active && state.battle.bgm?.videoId) {
      return state.battle.bgm;
    }
    if (state.ambientBgm?.videoId) {
      return state.ambientBgm;
    }
    return null;
  }

  function applyBgmVolume() {
    const vol = state.battleMuted ? 0 : Math.max(0, Math.min(100, Number(state.bgmVolume) ?? 75));
    if (bgmVolumeSlider) bgmVolumeSlider.value = String(state.bgmVolume ?? 75);
    if (bgmVolumeVal) bgmVolumeVal.textContent = `${state.bgmVolume ?? 75}%`;
    if (btnGlobalBgmMute) {
      btnGlobalBgmMute.textContent = state.battleMuted ? "음소거 해제" : "음소거";
    }
    if (btnBattleMute) {
      btnBattleMute.textContent = state.battleMuted ? "음소거 해제" : "음소거";
    }
    if (battleYtPlayer && typeof battleYtPlayer.setVolume === "function") {
      try {
        battleYtPlayer.setVolume(vol);
      } catch {}
    }
  }

  function stopBattleBgm() {
    if (battleBgmLoopTimer) {
      clearInterval(battleBgmLoopTimer);
      battleBgmLoopTimer = null;
    }
    if (battleYtPlayer && typeof battleYtPlayer.stopVideo === "function") {
      try {
        battleYtPlayer.stopVideo();
      } catch {}
    }
    battleBgmStatus.classList.add("hidden");
    btnBattleMute.classList.add("hidden");
    if (globalBgmStatus) globalBgmStatus.classList.add("hidden");
  }

  function startBattleBgm(bgm) {
    stopBattleBgm();
    if (!bgm || !bgm.videoId) return;

    const startSec = Math.max(0, Number(bgm.startSec) || 0);
    const endSec = Math.max(0, Number(bgm.endSec) || 0);
    const hasSectionLoop = endSec > startSec;
    const statusText = hasSectionLoop
      ? `BGM 구간 루프 (${startSec}s ~ ${endSec}s)`
      : "BGM 재생 중";

    battleBgmStatus.textContent = statusText;
    battleBgmStatus.classList.remove("hidden");
    btnBattleMute.classList.remove("hidden");
    if (globalBgmStatus) {
      globalBgmStatus.textContent = statusText;
      globalBgmStatus.classList.remove("hidden");
    }
    applyBgmVolume();

    if (battleYtPlayer && typeof battleYtPlayer.loadVideoById === "function") {
      try {
        applyBgmVolume();
        battleYtPlayer.loadVideoById({
          videoId: bgm.videoId,
          startSeconds: startSec,
        });
      } catch {}
    }

    if (hasSectionLoop) {
      battleBgmLoopTimer = setInterval(() => {
        if (!getActiveBgm() || !battleYtPlayer) return;
        if (typeof battleYtPlayer.getCurrentTime !== "function") return;
        try {
          const cur = battleYtPlayer.getCurrentTime();
          if (cur >= endSec) {
            battleYtPlayer.seekTo(startSec, true);
          }
        } catch {}
      }, 250);
    }
  }

  btnBattleMute.addEventListener("click", () => {
    state.battleMuted = !state.battleMuted;
    applyBgmVolume();
  });

  if (btnGlobalBgmMute) {
    btnGlobalBgmMute.addEventListener("click", () => {
      state.battleMuted = !state.battleMuted;
      applyBgmVolume();
    });
  }

  if (bgmVolumeSlider) {
    bgmVolumeSlider.addEventListener("input", () => {
      state.bgmVolume = Math.max(0, Math.min(100, Number(bgmVolumeSlider.value) || 0));
      if (state.bgmVolume > 0 && state.battleMuted) {
        state.battleMuted = false;
      }
      applyBgmVolume();
    });
  }

  if (btnGmBgmPlay) {
    btnGmBgmPlay.addEventListener("click", () => {
      if (!state.isHost) return;
      const rawUrl = (gmBgmUrl?.value || "").trim();
      const videoId = rawUrl ? parseYouTubeVideoId(rawUrl) : "";
      if (!videoId) {
        appendLog({ kind: "system", text: "올바른 유튜브 링크 또는 영상 ID를 입력해주세요." });
        return;
      }
      const startSec = parseTimeToSeconds(gmBgmStart?.value || "");
      const endSec = parseTimeToSeconds(gmBgmEnd?.value || "");
      if (endSec > 0 && endSec <= startSec) {
        appendLog({ kind: "system", text: "구간 루프 종료 시간은 시작 시간보다 커야 합니다." });
        return;
      }
      state.ambientBgm = { videoId, startSec, endSec };
      if (!state.battle.active) {
        startBattleBgm(state.ambientBgm);
      }
      broadcast({ type: "bgm-sync", bgm: state.ambientBgm });
      hostLogAndBroadcast(
        endSec > startSec
          ? `🎵 GM이 비전투 BGM을 재생합니다. (구간 루프 ${startSec}s ~ ${endSec}s)`
          : "🎵 GM이 비전투 BGM을 재생합니다."
      );
    });
  }

  if (btnGmBgmStop) {
    btnGmBgmStop.addEventListener("click", () => {
      if (!state.isHost) return;
      state.ambientBgm = null;
      if (!state.battle.active) {
        stopBattleBgm();
      }
      broadcast({ type: "bgm-sync", bgm: null });
      hostLogAndBroadcast("🔇 GM이 비전투 BGM을 정지했습니다.");
    });
  }

  function isEnemyUnitKey(key) {
    return key.startsWith("enemy:") || key.startsWith("part:");
  }

  function getAliveConstructArmsCount(markerId) {
    const marker = state.mapState.markers.find(
      (m) => m.id === markerId && m.role === "enemy"
    );
    const parts = marker?.enemySheet?.parts || [];
    return parts.filter(
      (p) => (p.name === "왼팔" || p.name === "오른팔") && Number(p.hp) > 0
    ).length;
  }

  function getUnitDisplayName(key) {
    const entry = getSheetEntryByKey(key);
    if (!entry) return key;
    if (entry.part) return `${entry.marker.name} - ${entry.part.name}`;
    return entry.marker ? entry.marker.name : entry.entity.name;
  }

  function getUnitSheet(key) {
    const entry = getSheetEntryByKey(key);
    if (!entry) return createDefaultSheet();
    return (
      entry.part ||
      entry.marker?.enemySheet ||
      entry.entity?.sheet ||
      createDefaultSheet()
    );
  }

  function saveUnitSheet(key, nextSheet) {
    const entry = getSheetEntryByKey(key);
    if (!entry) return;
    if (entry.part) {
      entry.marker.enemySheet.parts[entry.partIndex] = nextSheet;
    } else if (entry.marker) {
      entry.marker.enemySheet = nextSheet;
    } else if (entry.entity) {
      entry.entity.sheet = nextSheet;
    }
  }

  function isUnitIncapacitated(key) {
    const sheet = getUnitSheet(key);
    const uState = state.battle.unitStates?.[key];
    return Number(sheet.hp) <= 0 || Number(sheet.infection) >= 3 || Boolean(uState?.retreated);
  }

  // === Status Effect Helpers ===
  function parseStatuses(str) {
    return String(str || "")
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean)
      .map((token) => {
        const m = token.match(/^(.+?)\s+(\d+)$/);
        if (m) {
          return { name: m[1].trim(), value: Number(m[2]), hasValue: true };
        }
        return { name: token, value: 1, hasValue: false };
      });
  }

  function formatStatuses(list) {
    return list
      .filter((s) => s.value > 0)
      .map((s) => (s.hasValue ? `${s.name} ${s.value}` : s.name))
      .join(", ");
  }

  function getStatusValue(sheet, statusName) {
    return parseStatuses(sheet?.statuses)
      .filter((s) => s.name === statusName)
      .reduce((acc, s) => acc + s.value, 0);
  }

  function setStatusValue(sheet, statusName, newValue, hasValue = true) {
    const list = parseStatuses(sheet?.statuses).filter(
      (s) => s.name !== statusName
    );
    if (newValue > 0) {
      list.push({ name: statusName, value: Math.trunc(newValue), hasValue });
    }
    sheet.statuses = formatStatuses(list);
  }

  function addStatusValue(sheet, statusName, delta, hasValue = true) {
    const cur = getStatusValue(sheet, statusName);
    setStatusValue(sheet, statusName, cur + delta, hasValue);
  }

  function isParasiteUnit(key, sheet) {
    const entry = getSheetEntryByKey(key);
    return (
      entry?.kind === "enemy-parasite" ||
      sheet?.enemyCategory === "보균체" ||
      sheet?.enemyCategory === "감염체"
    );
  }

  function rollD6PoolForAlly(key) {
    const sheet = getUnitSheet(key);
    const pierce = getStatusValue(sheet, "꿰뚫림");
    const field = state.battle.active ? state.battle.fieldType || "normal" : "normal";
    const counts = {
      str: Math.max(0, Math.floor((Number(sheet.str) || 0) / 5)),
      wis: Math.max(0, Math.floor((Number(sheet.wis) || 0) / 5)),
      agi: Math.max(0, Math.floor((Number(sheet.agi) || 0) / 5)),
    };
    const hasPassive = (n) => (sheet.passives || []).some((p) => p.name === n);
    const nicotinePenalty =
      hasPassive("장애 - 니코틴 중독") && sheet.nicotineCraving ? 1 : 0;
    const caffeinePenalty =
      hasPassive("장애 - 카폐인 중독") && sheet.caffeineCraving ? 1 : 0;
    const achillesPenalty = hasPassive("장애 - 아킬레스건 단축증") ? 1 : 0;
    const coldPenalty = String(sheet.hasCold) === "true" ? 1 : 0;
    const cravingPenalty = Number(sheet.hungerStage) === 4 ? 3 : 0;

    const pool = [];
    ["str", "wis", "agi"].forEach((stat) => {
      let penalty =
        pierce + nicotinePenalty + caffeinePenalty + coldPenalty + cravingPenalty;
      if (field === "rain" && stat === "agi") penalty += 1;
      if (field === "bush" && stat === "str") penalty += 1;
      if (field === "fog" && stat === "wis") penalty += 1;
      if (field === "pcz") penalty += 1;
      for (let i = 0; i < counts[stat]; i++) {
        const raw = Math.floor(Math.random() * 6) + 1;
        const firstAgiPen = stat === "agi" && i === 0 ? achillesPenalty : 0;
        pool.push({
          id: `d-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          stat,
          value: Math.max(1, raw - penalty - firstAgiPen),
        });
      }
    });
    return pool;
  }

  function rollD6PoolForEnemy(key) {
    const sheet = getUnitSheet(key);
    const sever = getStatusValue(sheet, "절단");
    const pierce = getStatusValue(sheet, "꿰뚫림");
    const field = state.battle.active ? state.battle.fieldType || "normal" : "normal";
    const humanoidPenalty =
      field === "pcz" && !isParasiteUnit(key, sheet) ? 1 : 0;
    const ap = Math.max(0, (Number(sheet.ap) || 2) - sever);
    const pool = [];
    for (let i = 0; i < ap; i++) {
      const raw = Math.floor(Math.random() * 6) + 1;
      pool.push({
        id: `d-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        stat: "any",
        value: Math.max(1, raw - pierce - humanoidPenalty),
      });
    }
    return pool;
  }

  function hostLogAndBroadcast(text, kind = "system") {
    appendLog({ kind, text });
    broadcast({ type: kind, text });
  }

  function syncBattleStateToAll() {
    state.battle.colonyCoreDanger = state.colonyCoreDanger;
    broadcast({ type: "battle-sync", battle: state.battle });
    try {
      renderBattleArena();
    } catch (err) {
      console.error("renderBattleArena error:", err);
    }
  }

  function startBattlePhase(phase) {
    if (!state.isHost || !state.battle.active) return;
    state.battle.phase = phase;
    state.battle.turnIndex = 0;

    if (phase === "ally") {
      const aliveAllies = state.battle.allies.filter((k) => !isUnitIncapacitated(k));
      aliveAllies.sort((a, b) => (Number(getUnitSheet(b).agi) || 0) - (Number(getUnitSheet(a).agi) || 0));
      state.battle.turnOrder = aliveAllies;

      aliveAllies.forEach((key) => {
        const prev = state.battle.unitStates[key] || {};
        const madnessDouble = Boolean(prev.madnessDoubleWeaponNextTurn);
        state.battle.unitStates[key] = {
          ...prev,
          dicePool: Array.isArray(prev.dicePool) ? prev.dicePool : [],
          usedSkills: [],
          skillUseCounts: {},
          guarding: false,
          madnessDoubleWeapon: madnessDouble,
          madnessDoubleWeaponNextTurn: false,
          actionsUsed: 0,
        };
        if (madnessDouble) {
          hostLogAndBroadcast(
            `🔥 [광기 - 일상] ${getUnitDisplayName(key)} 피격 효과로 이번 턴 무기를 2회 사용 가능합니다!`
          );
        }
      });
    } else {
      const aliveEnemies = state.battle.enemies.filter((k) => !isUnitIncapacitated(k));
      state.battle.turnOrder = aliveEnemies;
      aliveEnemies.forEach((key) => {
        const prevState = state.battle.unitStates[key] || {};
        const nextTurns = (prevState.turnsElapsed || 0) + 1;
        state.battle.unitStates[key] = {
          ...prevState,
          dicePool: Array.isArray(prevState.dicePool) ? prevState.dicePool : [],
          usedSkills: [],
          skillUseCounts: {},
          guarding: false,
          actionsUsed: 0,
          turnsElapsed: nextTurns,
        };

        // [턴 시작] 적 패시브 처리 (예: 걷는 머리 '재빠름' 2턴 경과 퇴각)
        const eSheet = { ...getUnitSheet(key) };
        const hasSwift = (eSheet.passives || []).some((p) => p.name === "재빠름");
        if (hasSwift && nextTurns >= 2) {
          state.battle.unitStates[key].retreated = true;
          hostLogAndBroadcast(
            `💨 [재빠름] ${getUnitDisplayName(key)} 2턴 경과 → '생존 본능' 발동으로 전장 퇴각!`
          );
        }
      });
    }

    const activeKey = state.battle.turnOrder[0];
    if (activeKey) {
      hostLogAndBroadcast(`▶ ${getUnitDisplayName(activeKey)}의 차례입니다.`);
      processTurnStartStatuses(activeKey);
    }
    syncBattleStateToAll();
  }

  function applyStatusTickDamage(targetKey, amount, statusLabel) {
    const dmg = Math.max(0, Math.trunc(amount));
    if (dmg <= 0) return;
    const sheet = { ...getUnitSheet(targetKey) };
    const name = getUnitDisplayName(targetKey);
    const shield = Math.max(0, Number(sheet.shield) || 0);
    const absorbed = Math.min(shield, dmg);
    const rem = dmg - absorbed;
    sheet.shield = shield - absorbed;
    sheet.hp = Math.max(0, (Number(sheet.hp) || 0) - rem);
    saveUnitSheet(targetKey, sheet);
    hostLogAndBroadcast(
      `🔥 [${statusLabel}] ${name}에게 ${dmg} 피해${absorbed > 0 ? ` (방어도 ${absorbed} 흡수)` : ""} → 남은 체력 ${sheet.hp}/${sheet.maxHp}`
    );
  }

  function processTurnStartStatuses(key) {
    if (!key) return;
    const sheet = { ...getUnitSheet(key) };
    const field = state.battle.active ? state.battle.fieldType || "normal" : "normal";
    let sheetDirty = false;

    // 턴 시작 시 모든 유닛(아군/적) 기존 방어도 및 힘 버프 초기화
    if (Number(sheet.shield) > 0) {
      sheet.shield = 0;
      sheetDirty = true;
      hostLogAndBroadcast(`🛡 ${getUnitDisplayName(key)} 턴 시작: 기존 방어도 초기화`);
    }
    if (Number(sheet.powerBuff) > 0) {
      sheet.powerBuff = 0;
      sheetDirty = true;
      hostLogAndBroadcast(`💪 ${getUnitDisplayName(key)} 턴 시작: 기존 힘 버프 초기화`);
    }

    // [턴 시작] 적 패시브 '재빠름' (방어도 3 획득)
    if ((sheet.passives || []).some((p) => p.name === "재빠름")) {
      sheet.shield = (Number(sheet.shield) || 0) + 3;
      sheetDirty = true;
      hostLogAndBroadcast(
        `🛡 [재빠름] ${getUnitDisplayName(key)} 방어도 +3 (현재 ${sheet.shield})`
      );
    }

    if (sheetDirty) {
      saveUnitSheet(key, sheet);
      syncRosterToAll();
      syncMapToAll();
    }

    // [장님 거인] 감각적 복수: 이전 턴 피격 횟수만큼 무작위 대상에게 '돌진' (2 물리 피해)
    if (
      key.startsWith("enemy:") &&
      (sheet.passives || []).some((p) => p.name === "감각적 복수")
    ) {
      const markerId = key.slice(6);
      const aliveArms = getAliveConstructArmsCount(markerId);
      const uSt = state.battle.unitStates?.[key];
      const pendingHits = Number(uSt?.blindGiantHitsPending) || 0;
      if (uSt) uSt.blindGiantHitsPending = 0;
      if (pendingHits > 0 && aliveArms > 0) {
        hostLogAndBroadcast(
          `👁 [감각적 복수] ${getUnitDisplayName(key)}이(가) 이전 턴 피격 ${pendingHits}회에 반응해 '돌진'을 발동합니다!`
        );
        for (let i = 0; i < pendingHits; i++) {
          const aliveAllies = (state.battle.allies || []).filter(
            (k) => !isUnitIncapacitated(k)
          );
          if (aliveAllies.length === 0) break;
          const rndTarget =
            aliveAllies[Math.floor(Math.random() * aliveAllies.length)];
          applyDamageToUnit(rndTarget, 2, key, "none", { fixedPowerOnly: true });
        }
      } else if (pendingHits > 0 && aliveArms === 0) {
        hostLogAndBroadcast(
          `👁 [감각적 복수] 양팔이 모두 파괴되어 발동하지 않습니다.`
        );
      }
    }

    // [광기 - 현실자각] 턴 시작 시 무작위 주사위 1개 파괴
    const uStateForSan = state.battle.unitStates?.[key];
    const sanBreak = getSanityBreakState(sheet);
    if (sanBreak?.title === "현실자각" && uStateForSan?.dicePool?.length > 0) {
      const rmIdx = Math.floor(Math.random() * uStateForSan.dicePool.length);
      const [lost] = uStateForSan.dicePool.splice(rmIdx, 1);
      hostLogAndBroadcast(
        `💔 [광기 - 현실자각] ${getUnitDisplayName(key)} 턴 시작 시 무작위 주사위 1개(${lost.value}) 파괴!`
      );
    }

    // P.C.Z 기생체 전용 효과: 매 턴 체력 3 회복
    if (
      field === "pcz" &&
      isParasiteUnit(key, sheet) &&
      Number(sheet.hp) > 0 &&
      Number(sheet.hp) < Number(sheet.maxHp)
    ) {
      const before = Number(sheet.hp) || 0;
      sheet.hp = Math.min(Number(sheet.maxHp) || 0, before + 3);
      saveUnitSheet(key, sheet);
      hostLogAndBroadcast(
        `🧬 [P.C.Z] 기생체 ${getUnitDisplayName(key)} 체력 +3 회복 (${before} → ${sheet.hp}/${sheet.maxHp})`
      );
      syncRosterToAll();
      syncMapToAll();
    }

    const burnVal = getStatusValue(sheet, "발화");
    if (burnVal > 0 && field !== "rain") {
      applyStatusTickDamage(key, burnVal, "발화");
      const updated = { ...getUnitSheet(key) };
      const nextBurn = Math.floor(burnVal / 2);
      setStatusValue(updated, "발화", nextBurn, true);
      saveUnitSheet(key, updated);
      hostLogAndBroadcast(
        `🔥 ${getUnitDisplayName(key)}의 [발화] 수치가 절반으로 감소했습니다. (${burnVal} → ${nextBurn})`
      );
      syncRosterToAll();
      syncMapToAll();
    }
  }

  function replenishDiceForUnit(key) {
    if (!key || isUnitIncapacitated(key)) return;
    const isEnemy = isEnemyUnitKey(key);
    const pool = isEnemy ? rollD6PoolForEnemy(key) : rollD6PoolForAlly(key);
    const prev = state.battle.unitStates[key] || {};
    state.battle.unitStates[key] = {
      ...prev,
      dicePool: pool,
    };
    const statNames = { str: "힘", wis: "지력", agi: "민첩", any: "주사위" };
    const summary =
      pool.length > 0
        ? pool.map((d) => `${statNames[d.stat] || "주사위"} ${d.value}`).join(", ")
        : "주사위 없음";
    hostLogAndBroadcast(`🔄 [${getUnitDisplayName(key)}] 턴 종료 주사위 보충: ${summary}`);

    if (pool.length > 0) {
      const bSheet = getUnitSheet(key);
      const bleedVal = getStatusValue(bSheet, "출혈");
      if (bleedVal > 0) {
        applyStatusTickDamage(key, bleedVal, "출혈");
        const updated = { ...getUnitSheet(key) };
        const nextBleed = Math.floor(bleedVal / 2);
        setStatusValue(updated, "출혈", nextBleed, true);
        saveUnitSheet(key, updated);
        hostLogAndBroadcast(
          `🩸 ${getUnitDisplayName(key)} 스탯 주사위 굴림 → [출혈] 수치 절반 감소 (${bleedVal} → ${nextBleed})`
        );
      }
    }
  }

  function getActiveBattleKey() {
    if (state.battle.tempActiveKey) return state.battle.tempActiveKey;
    return state.battle.turnOrder?.[state.battle.turnIndex] || "";
  }

  function advanceBattleTurn() {
    if (!state.isHost || !state.battle.active) return;
    const finishedKey = getActiveBattleKey();
    if (finishedKey) {
      if (state.battle.unitStates?.[finishedKey]?.guarding) {
        hostLogAndBroadcast(
          `🛡 [${getUnitDisplayName(finishedKey)}] 대비 선택으로 턴 종료 주사위 보충을 건너뜁니다.`
        );
      } else {
        replenishDiceForUnit(finishedKey);
      }
    }

    if (Array.isArray(state.battle.tempTurnStack) && state.battle.tempTurnStack.length > 0) {
      const popped = state.battle.tempTurnStack.pop();
      const prevTop =
        state.battle.tempTurnStack[state.battle.tempTurnStack.length - 1];
      state.battle.tempActiveKey = prevTop ? prevTop.tempKey : "";
      if (!prevTop) {
        state.battle.phase = popped.originalPhase;
        state.battle.turnIndex = popped.originalIndex;
      }
      const resumedKey = getActiveBattleKey();
      hostLogAndBroadcast(
        `↩ [임시 턴 종료] ${getUnitDisplayName(popped.tempKey)}의 턴이 끝나고 ${getUnitDisplayName(resumedKey)}의 차례로 복귀했습니다.`
      );
      syncBattleStateToAll();
      return;
    }

    let nextIdx = state.battle.turnIndex + 1;
    while (
      nextIdx < state.battle.turnOrder.length &&
      isUnitIncapacitated(state.battle.turnOrder[nextIdx])
    ) {
      nextIdx++;
    }

    if (nextIdx >= state.battle.turnOrder.length) {
      if (state.battle.phase === "ally") {
        startBattlePhase("enemy");
      } else {
        state.battle.round += 1;
        startBattlePhase("ally");
      }
      return;
    }

    state.battle.turnIndex = nextIdx;
    const activeKey = state.battle.turnOrder[nextIdx];
    hostLogAndBroadcast(`▶ ${getUnitDisplayName(activeKey)}의 차례입니다.`);
    processTurnStartStatuses(activeKey);
    syncBattleStateToAll();
  }

  function isSharpWeaponSkill(skill) {
    if (!skill) return false;
    if (skill.damageType === "slash" || skill.damageType === "pierce") {
      return true;
    }
    return ["axe", "sword", "spear", "dagger", "firearm"].includes(
      skill.weaponTag
    );
  }

  function evaluateStatCheck(sheet, statKey, roll) {
    const base = Number(sheet?.[statKey]) || 0;
    const pList = sheet?.passives || [];
    const hasP = (n) => pList.some((p) => p.name === n);
    let mod = 0;

    if (String(sheet?.hasCold) === "true") mod -= 1;
    const hStage = Number(sheet?.hungerStage) || 0;
    if (hStage === 2 && statKey === "str") mod -= 1;
    if (hStage === 3) {
      if (statKey === "str") mod -= 3;
      if (statKey === "wis") mod -= 2;
    }
    if (hStage === 4) mod -= 5;

    if (statKey === "str") {
      if (hasP("직업 - 퇴역군인[북한]")) mod += 1;
      if (sheet?.personalityType === "광기" || hasP("성격 - 광기")) mod += 1;
    } else if (statKey === "wis") {
      if (sheet?.personalityType === "냉정" || hasP("성격 - 냉정")) mod += 1;
    } else if (statKey === "agi") {
      if (sheet?.personalityType === "순수" || hasP("성격 - 순수")) mod += 1;
      if (hasP("직업 - 경찰")) mod += Math.floor((Number(sheet?.str) || 0) / 5);
      if (hasP("장애 - 아킬레스건 단축증")) mod -= 1;
    }

    const sb = getSanityBreakState(sheet);
    if (sb?.title === "더럽혀짐" && statKey === "agi") mod -= 3;
    if (sb?.title === "판단불가" && statKey === "wis") mod -= 3;
    if (sb?.title === "현실자각" && statKey === "str") mod -= 3;

    const statValue = base + mod;
    return {
      roll,
      statValue,
      success: roll < statValue,
    };
  }

  function applyDamageToUnit(
    targetKey,
    rawDamage,
    attackerKey = "",
    damageType = "none",
    options = {}
  ) {
    if (!state.isHost) return 0;
    let baseDmg = Math.max(0, Math.trunc(Number(rawDamage) || 0));
    const field = state.battle.active ? state.battle.fieldType || "normal" : "normal";

    // 안개 전장: 원거리 무기 피해량 3 감소
    if (field === "fog" && options.isRanged) {
      const reduced = Math.max(0, baseDmg - 3);
      hostLogAndBroadcast(
        `🌫 [안개] 원거리 무기 피해 -3 감소 (${baseDmg} → ${reduced})`
      );
      baseDmg = reduced;
    }
    const attackerSheetForHunger = attackerKey ? getUnitSheet(attackerKey) : null;
    if (Number(attackerSheetForHunger?.powerBuff) > 0) {
      const powBuff = Number(attackerSheetForHunger.powerBuff) || 0;
      baseDmg += powBuff;
      hostLogAndBroadcast(
        `💪 [힘 +${powBuff}] ${getUnitDisplayName(attackerKey)} 피해량 증가 (${baseDmg - powBuff} → ${baseDmg})`
      );
    }
    if (Number(attackerSheetForHunger?.hungerStage) === 3) {
      const reduced = Math.max(0, baseDmg - 1);
      hostLogAndBroadcast(
        `🍽 [허기] 가하는 피해량 -1 감소 (${baseDmg} → ${reduced})`
      );
      baseDmg = reduced;
    }
    const attackerSanBreak = getSanityBreakState(attackerSheetForHunger);
    if (attackerSanBreak?.title === "판단불가") {
      const reduced = Math.max(0, baseDmg - 2);
      hostLogAndBroadcast(
        `❄ [냉정 - 판단불가] 가하는 피해량 -2 감소 (${baseDmg} → ${reduced})`
      );
      baseDmg = reduced;
    }
    if (baseDmg <= 0) return 0;

    const preSheet = getUnitSheet(targetKey);
    if (
      targetKey.startsWith("enemy:") &&
      (preSheet.passives || []).some((p) => p.name === "몸체 보호")
    ) {
      const aliveArms = getAliveConstructArmsCount(targetKey.slice(6));
      if (aliveArms > 0) {
        const reduced = Math.max(0, baseDmg - aliveArms);
        hostLogAndBroadcast(
          `🛡 [몸체 보호] 살아있는 팔 ${aliveArms}개 → 받는 피해 -${aliveArms} (${baseDmg} → ${reduced})`
        );
        baseDmg = reduced;
      }
    }
    const targetSanBreak = getSanityBreakState(preSheet);
    if (targetSanBreak?.title === "더럽혀짐") {
      baseDmg += 2;
      hostLogAndBroadcast(
        `🩸 [순수 - 더럽혀짐] ${getUnitDisplayName(targetKey)} 받는 피해 +2!`
      );
    }
    const smashCount = getStatusValue(preSheet, "박살");
    if (smashCount > 0) {
      baseDmg += smashCount;
    }

    const adaptVal = isParasiteUnit(targetKey, preSheet)
      ? getStatusValue(preSheet, "적응")
      : 0;
    if (adaptVal > 0) {
      baseDmg += adaptVal;
      hostLogAndBroadcast(
        `🧬 [적응 ${adaptVal}] ${getUnitDisplayName(targetKey)} 추가 피해 +${adaptVal}!`
      );
    }

    const attackerSheet = attackerKey ? getUnitSheet(attackerKey) : null;
    const hasJawDefect = (attackerSheet?.passives || []).some(
      (p) => p.name === "장애 - 외상성 하악골 결손"
    );
    const critRoll = options.forceCrit ? 1 : Math.floor(Math.random() * 20) + 1;
    if (!options.forceCrit && (critRoll === 19 || critRoll === 20)) {
      hostLogAndBroadcast(
        `💨 빗나감! (치명타 판정 d20 = ${critRoll}) — ${getUnitDisplayName(targetKey)}에게 적중하지 않았습니다!`
      );
      syncBattleStateToAll();
      return -1;
    }
    const critThreshold = Math.max(
      1,
      2 + (Number(options.critBonus) || 0) - (hasJawDefect ? 1 : 0)
    );
    const isCrit = Boolean(options.forceCrit) || critRoll <= critThreshold;
    const critMult = Number(options.critMultiplier) || 2;
    const dmg = isCrit ? baseDmg * critMult : baseDmg;
    if (isCrit) {
      hostLogAndBroadcast(
        `💥 ${options.forceCrit ? "확정 크리티컬!" : `크리티컬! (d20 = ${critRoll})`} 피해량 ×${critMult} 적용! (${baseDmg} → ${dmg})`
      );
    } else {
      hostLogAndBroadcast(`🎯 치명타 판정 d20 = ${critRoll} (일반 피해 ${dmg})`);
    }

    const sheet = { ...getUnitSheet(targetKey) };
    const name = getUnitDisplayName(targetKey);
    if (adaptVal > 0) {
      const nextAdapt = Math.max(0, adaptVal - dmg);
      setStatusValue(sheet, "적응", nextAdapt, true);
      hostLogAndBroadcast(
        `🧬 ${name}의 [적응] 수치 소모 (${adaptVal} → ${nextAdapt})`
      );
    }

    const shield = Math.max(0, Number(sheet.shield) || 0);
    const absorbed = Math.min(shield, dmg);
    const rem = dmg - absorbed;
    sheet.shield = shield - absorbed;

    const isPlayerUnit = targetKey.startsWith("player:");
    const prevHp = Number(sheet.hp) || 0;

    if (isPlayerUnit) {
      // [광기 - 일상] 피격 시 다음 턴 동안 무기에 '2회 사용 가능' 부여
      if (sheet.personalityType === "광기" && dmg > 0 && state.battle.active) {
        state.battle.unitStates[targetKey] = {
          ...(state.battle.unitStates[targetKey] || {}),
          madnessDoubleWeaponNextTurn: true,
        };
        hostLogAndBroadcast(
          `🔥 [광기 - 일상] ${name} 피격! 다음 턴 동안 무기를 2회 사용할 수 있습니다.`
        );
      }
      if (prevHp > 0) {
        if (prevHp - rem <= 0) {
          const excess = rem - prevHp;
          sheet.hp = 0;
          sheet.imminentDeath = (Number(sheet.imminentDeath) || 0) + excess;
          hostLogAndBroadcast(
            `${name}에게 ${dmg} 피해 (방어도 ${absorbed} 흡수)! 체력이 0이 되어 쓰러졌습니다. (임박한 죽음 +${excess} → ${sheet.imminentDeath})`
          );
        } else {
          sheet.hp = prevHp - rem;
          hostLogAndBroadcast(
            `${name}에게 ${dmg} 피해${absorbed > 0 ? ` (방어도 ${absorbed} 흡수)` : ""} → 남은 체력 ${sheet.hp}/${sheet.maxHp}`
          );
        }
      } else if (rem > 0) {
        sheet.imminentDeath = (Number(sheet.imminentDeath) || 0) + rem;
        const roll = Math.floor(Math.random() * 20) + 1;
        hostLogAndBroadcast(
          `쓰러진 ${name} 피격! 임박한 죽음 +${rem} (총 ${sheet.imminentDeath}) → 감염 판정 d20 = ${roll}`
        );
        if (roll < sheet.imminentDeath) {
          sheet.infection = Math.min(3, (Number(sheet.infection) || 0) + 1);
          hostLogAndBroadcast(
            `⚠ ${name}의 판정(${roll})이 임박한 죽음(${sheet.imminentDeath})보다 낮아 감염도 +1! (현재 ${sheet.infection}/3)`
          );
          if (sheet.infection >= 3) {
            hostLogAndBroadcast(`☠ ${name}의 감염도가 3이 되어 사망했습니다!`);
          }
        } else {
          hostLogAndBroadcast(`${name}은(는) 감염을 버텨냈습니다.`);
        }
      }
    } else {
      sheet.hp = Math.max(0, prevHp - rem);
      hostLogAndBroadcast(
        `${name}에게 ${dmg} 피해${absorbed > 0 ? ` (방어도 ${absorbed} 흡수)` : ""} → 남은 체력 ${sheet.hp}/${sheet.maxHp}`
      );
    }

    // [장애 - 첨단 공포증] 참격·관통 속성으로 공격 받을 때마다 정신력 피해 3
    if (
      dmg > 0 &&
      (damageType === "slash" || damageType === "pierce") &&
      (sheet.passives || []).some((p) => p.name === "장애 - 첨단 공포증")
    ) {
      sheet.san = Math.max(0, (Number(sheet.san) || 0) - 3);
      hostLogAndBroadcast(
        `😱 [장애 - 첨단 공포증] ${name} 참격/관통 피격 → 정신력 피해 3! (남은 정신력 ${sheet.san}/${sheet.maxSan})`
      );
    }

    // 무기 속성 누적 및 상태이상 부여 (방어도에 의해 완전히 차단(rem <= 0)되면 부여하지 않음)
    let triggeredSever = false;
    if (rem > 0) {
      if (damageType === "slash") {
        sheet.slashAcc = (Number(sheet.slashAcc) || 0) + dmg;
        while (sheet.slashAcc >= 20) {
          sheet.slashAcc -= 20;
          addStatusValue(sheet, "절단", 1, false);
          triggeredSever = true;
          hostLogAndBroadcast(`🩸 ${name} 참격 누적 20 달성 → [절단] 부여!`);
        }
      } else if (damageType === "pierce") {
        sheet.pierceAcc = (Number(sheet.pierceAcc) || 0) + dmg;
        while (sheet.pierceAcc >= 20) {
          sheet.pierceAcc -= 20;
          addStatusValue(sheet, "꿰뚫림", 1, false);
          hostLogAndBroadcast(`🩸 ${name} 관통 누적 20 달성 → [꿰뚫림] 부여!`);
        }
      } else if (damageType === "blunt") {
        sheet.bluntAcc = (Number(sheet.bluntAcc) || 0) + dmg;
        while (sheet.bluntAcc >= 20) {
          sheet.bluntAcc -= 20;
          addStatusValue(sheet, "박살", 1, false);
          hostLogAndBroadcast(`💥 ${name} 타격 누적 20 달성 → [박살] 부여!`);
        }
      } else if (damageType === "fire") {
        if (field === "rain") {
          hostLogAndBroadcast(`🌧 [비] ${name}은(는) 발화 상태에 면역입니다!`);
        } else {
          const mult = field === "bush" ? 2 : 1;
          const burnGain = Math.max(1, dmg) * mult;
          addStatusValue(sheet, "발화", burnGain, true);
          hostLogAndBroadcast(
            `🔥 ${name}에게 [발화 ${burnGain}] 부여!${
              mult === 2 ? " (수풀 2배 적용!)" : ""
            } (누적 ${getStatusValue(sheet, "발화")})`
          );
        }
      }

      // P.C.Z 기생체 전용 '적응': [피격시] 받은 피해만큼 '적응' 수치 획득
      if (field === "pcz" && isParasiteUnit(targetKey, sheet) && sheet.hp > 0) {
        addStatusValue(sheet, "적응", dmg, true);
        hostLogAndBroadcast(
          `🧬 [P.C.Z 적응] ${name} 피격으로 [적응 +${dmg}] 획득! (현재 ${getStatusValue(sheet, "적응")})`
        );
      }

      if (options.severOn10Plus && dmg >= 10) {
        addStatusValue(sheet, "절단", 1, false);
        triggeredSever = true;
        hostLogAndBroadcast(`🪓 10 이상 피해 적중 → ${name} 부위 [절단] 부여!`);
      }
      if (options.bluntSmashOn10Plus && dmg >= 10) {
        addStatusValue(sheet, "박살", 1, false);
        hostLogAndBroadcast(`🔨 10 이상 피해 적중 → ${name} 부위 [박살] 부여!`);
      }
    } else if (dmg > 0) {
      hostLogAndBroadcast(`🛡 ${name}의 방어도가 공격을 완전히 차단해 상태이상이 부여되지 않았습니다!`);
    }

    // [도끼] 특성: 대상의 부위를 절단시킬 때마다 추가 물리 피해 3
    if (options.weaponTag === "axe" && triggeredSever && sheet.hp > 0) {
      sheet.hp = Math.max(0, sheet.hp - 3);
      hostLogAndBroadcast(
        `🪓 [도끼 특성] 부위 절단 추가 물리 피해 3! → ${name} 남은 체력 ${sheet.hp}/${sheet.maxHp}`
      );
    }

    // [냉정 - 일상] 적에게 절단·꿰뚫림·박살 부여 시 6눈 주사위 1개 획득
    if (
      attackerKey &&
      state.battle.active &&
      getUnitSheet(attackerKey).personalityType === "냉정" &&
      (triggeredSever ||
        (damageType === "pierce" && sheet.pierceAcc < dmg) ||
        options.bluntSmashOn10Plus && dmg >= 10 ||
        (damageType === "blunt" && sheet.bluntAcc < dmg))
    ) {
      const aState = state.battle.unitStates[attackerKey];
      if (aState) {
        aState.dicePool = [
          ...(aState.dicePool || []),
          { id: `d-calm-${Date.now()}`, stat: "wis", value: 6 },
        ];
        hostLogAndBroadcast(
          `❄ [냉정 - 일상] ${getUnitDisplayName(attackerKey)} 상태이상 부여 → 6눈 주사위 1개 획득!`
        );
      }
    }

    // [공명 - 일상] 플레이어 처치 시 감염시킴
    if (
      isPlayerUnit &&
      sheet.hp <= 0 &&
      attackerKey &&
      getUnitSheet(attackerKey).personalityType === "공명"
    ) {
      sheet.infection = Math.min(3, (Number(sheet.infection) || 0) + 1);
      hostLogAndBroadcast(
        `☣ [공명 - 일상] ${getUnitDisplayName(attackerKey)}이(가) ${name}을(를) 쓰러뜨려 감염시켰습니다! (감염도 ${sheet.infection}/3)`
      );
    }
    if (
      !isPlayerUnit &&
      sheet.enemyCategory === "보균체" &&
      (getStatusValue(sheet, "절단") > 0 ||
        getStatusValue(sheet, "꿰뚫림") > 0 ||
        getStatusValue(sheet, "박살") > 0)
    ) {
      sheet.hp = 0;
      hostLogAndBroadcast(
        `☠ 보균체 ${name}에게 절단/꿰뚫림/박살이 부여되어 즉시 사망했습니다!`
      );
    }

    if (!isPlayerUnit && prevHp > 0 && sheet.hp <= 0) {
      hostLogAndBroadcast(`✦ ${name} 처치!`);
      // [구조체] 핵심 부위 파괴 시 하위 부위 즉시 사망
      if (
        targetKey.startsWith("enemy:") &&
        Array.isArray(sheet.parts) &&
        sheet.parts.length > 0
      ) {
        sheet.parts = sheet.parts.map((p) => ({ ...p, hp: 0 }));
        hostLogAndBroadcast(
          `💥 [핵심 부위 파괴] ${name}의 핵심 부위가 파괴되어 모든 부위가 함께 붕괴했습니다!`
        );
      }
      // P.C.Z '적응' [사망시]: 적응 수치를 모두 소모해 콜로니 코어 위험도 상승
      if (field === "pcz" && isParasiteUnit(targetKey, sheet)) {
        const adaptLeft = getStatusValue(sheet, "적응");
        if (adaptLeft > 0) {
          setStatusValue(sheet, "적응", 0, true);
          state.colonyCoreDanger = (Number(state.colonyCoreDanger) || 0) + adaptLeft;
          colonyDangerInput.value = state.colonyCoreDanger;
          hostLogAndBroadcast(
            `☣ [P.C.Z 적응] ${name} 사망으로 [적응 ${adaptLeft}] 소모 → 콜로니 코어 위험도 +${adaptLeft}! (현재 위험도: ${state.colonyCoreDanger})`
          );
        }
      }
      const hasUnstable = (sheet.passives || []).some(
        (p) => p.name === "불안정 동화"
      );
      if (hasUnstable) {
        let failed = false;
        if (attackerKey && attackerKey.startsWith("player:")) {
          const attackerSheet = getUnitSheet(attackerKey);
          const roll = Math.floor(Math.random() * 20) + 1;
          const chk = evaluateStatCheck(attackerSheet, "str", roll);
          failed = !chk.success;
          hostLogAndBroadcast(
            `🎲 [불안정 동화] ${getUnitDisplayName(attackerKey)} 힘 판정 d20(${roll}) vs 힘(${chk.statValue}) → ${
              failed ? "실패!" : "성공!"
            }`
          );
        } else {
          failed = true;
        }
        if (failed) {
          const targetEntry = getSheetEntryByKey(targetKey);
          const sx = targetEntry?.marker?.x ?? 50;
          const sy = targetEntry?.marker?.y ?? 50;
          const spawned = createEnemyPresetMarker("걷는 머리", sx, sy);
          if (spawned) {
            const spawnedKey = `enemy:${spawned.id}`;
            state.battle.enemies.push(spawnedKey);
            hostLogAndBroadcast(
              `⚠ [불안정 동화] '${spawned.name}' 1체가 소환되었습니다!`
            );
          }
        }
      }
    }

    saveUnitSheet(targetKey, sheet);
    // [감각적 복수] 장님 거인(몸체 또는 팔) 피격 횟수 누적
    if (dmg > 0 && isEnemyUnitKey(targetKey)) {
      const coreMarkerId = targetKey.startsWith("part:")
        ? targetKey.split(":")[1]
        : targetKey.slice(6);
      const coreKey = `enemy:${coreMarkerId}`;
      const coreSheet = getUnitSheet(coreKey);
      if ((coreSheet.passives || []).some((p) => p.name === "감각적 복수")) {
        const coreState = state.battle.unitStates?.[coreKey] || {};
        coreState.blindGiantHitsPending =
          (Number(coreState.blindGiantHitsPending) || 0) + 1;
        state.battle.unitStates[coreKey] = coreState;
      }
    }
    syncRosterToAll();
    syncMapToAll();
    syncBattleStateToAll();
    return rem;
  }

  function awardExpAndCheckLevelUp(slot, gainedExp) {
    if (!slot || gainedExp <= 0) return;
    const sheet = slot.sheet;
    sheet.exp = (Number(sheet.exp) || 0) + gainedExp;
    hostLogAndBroadcast(`${slot.name} 경험치 +${gainedExp} (누적 ${sheet.exp})`);

    LEVEL_TABLE.forEach((row) => {
      if ((Number(sheet.level) || 0) < row.level && sheet.exp >= row.exp) {
        sheet.level = row.level;
        if (row.statPoints) {
          sheet.statPoints = (Number(sheet.statPoints) || 0) + row.statPoints;
        }
        if (row.maxSan) {
          sheet.maxSan = (Number(sheet.maxSan) || 0) + row.maxSan;
          sheet.san = (Number(sheet.san) || 0) + row.maxSan;
        }
        hostLogAndBroadcast(
          `🎉 축하합니다! ${slot.name} 레벨 ${row.level} 달성! (${row.label})`
        );
      }
    });
  }

  function isDiceStatMatch(skillStat, diceStat) {
    if (!skillStat || skillStat === "any" || diceStat === "any") return true;
    if (skillStat === "str_wis") return diceStat === "str" || diceStat === "wis";
    if (skillStat === "str_agi" || skillStat === "str_and_agi") {
      return diceStat === "str" || diceStat === "agi";
    }
    if (skillStat === "wis_agi" || skillStat === "wis_and_agi") {
      return diceStat === "wis" || diceStat === "agi";
    }
    return skillStat === diceStat;
  }

  function applyExtraStatusesToTarget(targetKey, skill) {
    const list = [];
    if (skill.applyStatusOnHit) list.push(skill.applyStatusOnHit);
    if (Array.isArray(skill.applyStatusesOnHit)) {
      list.push(...skill.applyStatusesOnHit);
    }
    if (list.length === 0) return;

    const tSheet = { ...getUnitSheet(targetKey) };
    list.forEach((st) => {
      const m = st.match(/^(.+?)\s+(\d+)$/);
      if (m) {
        addStatusValue(tSheet, m[1].trim(), Number(m[2]), true);
      } else {
        addStatusValue(tSheet, st, 1, false);
      }
      hostLogAndBroadcast(
        `🩸 ${getUnitDisplayName(targetKey)}에게 [${st}] 부여!`
      );
    });
    saveUnitSheet(targetKey, tSheet);
  }

  function executeUnitSkill(actorKey, skillIndex, diceIdsInput, targetKey, isCounter = false) {
    if (!state.isHost) return;
    const sheet = { ...getUnitSheet(actorKey) };
    const skills = getEffectiveSkills(sheet);
    const skill = skills[skillIndex];
    if (!skill) return;

    const uState = state.battle.unitStates[actorKey] || {
      dicePool: [],
      usedSkills: [],
      skillUseCounts: {},
      actionsUsed: 0,
    };
    if (!uState.skillUseCounts) uState.skillUseCounts = {};

    // [광기 - 일상] 피격 후 다음 턴 무기 2회 사용 가능
    const effectiveMaxUses =
      uState.madnessDoubleWeapon && skill._source === "item"
        ? Math.max(2, Number(skill.maxUsesPerTurn) || 1)
        : Number(skill.maxUsesPerTurn) || 1;
    const maxUses = effectiveMaxUses;
    const curUses = Number(uState.skillUseCounts[skillIndex] || 0);
    if (!isCounter && (curUses >= maxUses || (maxUses === 1 && uState.usedSkills.includes(skillIndex)))) {
      return;
    }

    if (isEnemyUnitKey(actorKey) && (uState.actionsUsed || 0) >= (Number(sheet.ap) || 2)) {
      hostLogAndBroadcast(`${getUnitDisplayName(actorKey)}의 행동력이 모두 소진되었습니다.`);
      return;
    }

    const useType = skill.useType || "instant";
    const effectType = skill.effectType || "attack";

    const actorSanBreak = getSanityBreakState(sheet);
    if (actorSanBreak?.title === "자기혐오" && effectType === "attack") {
      hostLogAndBroadcast(
        `✖ [활발 - 자기혐오] ${getUnitDisplayName(actorKey)}은(는) 정신력이 0이어서 공격형 기술을 사용할 수 없습니다.`
      );
      return;
    }
    if (actorSanBreak?.title === "이기주의" && effectType === "skill") {
      hostLogAndBroadcast(
        `✖ [우울 - 이기주의] ${getUnitDisplayName(actorKey)}은(는) 정신력이 0이어서 스킬형 기술을 사용할 수 없습니다.`
      );
      return;
    }
    if (
      (sheet.passives || []).some((p) => p.name === "장애 - 첨단 공포증") &&
      isSharpWeaponSkill(skill)
    ) {
      hostLogAndBroadcast(
        `✖ [장애 - 첨단 공포증] ${getUnitDisplayName(actorKey)}은(는) 참격/관통 속성 무기(${skill.name})를 사용할 수 없습니다.`
      );
      return;
    }
    const power = Number(skill.power) || 0;
    const actorName = getUnitDisplayName(actorKey);
    const needDiceCount = useType === "instant" ? 0 : Number(skill.diceCount) || 1;
    const reqIds = Array.isArray(diceIdsInput)
      ? diceIdsInput.filter(Boolean)
      : diceIdsInput
      ? [diceIdsInput]
      : [];

    let usedDiceVal = 0;
    let consumedDiceObjs = [];
    if (needDiceCount > 0) {
      if (reqIds.length < needDiceCount) {
        hostLogAndBroadcast(
          `✖ [${skill.name}] 사용에는 주사위 ${needDiceCount}개를 선택해야 합니다.`
        );
        return;
      }
      const chosenIds = reqIds.slice(0, needDiceCount);
      const poolCopy = [...(uState.dicePool || [])];
      for (const id of chosenIds) {
        const idx = poolCopy.findIndex((d) => d.id === id);
        if (idx === -1) return;
        const die = poolCopy[idx];
        if (!isDiceStatMatch(skill.diceStat, die.stat)) {
          hostLogAndBroadcast(`✖ [${skill.name}]의 요구 스탯과 맞지 않는 주사위입니다.`);
          return;
        }
        if (
          Number(skill.maxDiceValue) > 0 &&
          die.value > Number(skill.maxDiceValue)
        ) {
          hostLogAndBroadcast(
            `✖ [${skill.name}]에는 ${skill.maxDiceValue} 이하의 주사위만 세트할 수 있습니다. (선택된 눈: ${die.value})`
          );
          return;
        }
        consumedDiceObjs.push(die);
        poolCopy.splice(idx, 1);
      }
      usedDiceVal = consumedDiceObjs.reduce((sum, d) => sum + d.value, 0);
      if (skill.diceStat === "str_and_agi") {
        const hasStr = consumedDiceObjs.some((d) => d.stat === "str");
        const hasAgi = consumedDiceObjs.some((d) => d.stat === "agi");
        if (!hasStr || !hasAgi) {
          hostLogAndBroadcast(
            `✖ [${skill.name}] 사용에는 힘 주사위 1개와 민첩 주사위 1개를 각각 선택해야 합니다.`
          );
          return;
        }
      }
      if (skill.diceStat === "wis_and_agi") {
        const hasWis = consumedDiceObjs.some((d) => d.stat === "wis");
        const hasAgi = consumedDiceObjs.some((d) => d.stat === "agi");
        if (!hasWis || !hasAgi) {
          hostLogAndBroadcast(
            `✖ [${skill.name}] 사용에는 지력 주사위 1개와 민첩 주사위 1개를 각각 선택해야 합니다.`
          );
          return;
        }
      }
      uState.dicePool = poolCopy;
    }

    const stealthForceCrit =
      Boolean(uState.stealth) &&
      skill.weaponTag === "dagger" &&
      effectType === "attack";
    const targetEntryForCrit = targetKey ? getSheetEntryByKey(targetKey) : null;
    const isTargetHumanoid =
      targetEntryForCrit?.kind === "player" ||
      targetEntryForCrit?.kind === "npc" ||
      targetEntryForCrit?.kind === "enemy-humanoid" ||
      targetEntryForCrit?.marker?.enemySheet?.enemyCategory === "인간";
    const humanoidForceCrit = Boolean(skill.critVsHumanoid) && isTargetHumanoid;

    const dmgOptions = {
      forceCrit:
        Boolean(skill.forceCrit) || stealthForceCrit || humanoidForceCrit,
      critMultiplier: Number(skill.critMultiplier) || 2,
      critBonus: Number(skill.critBonus) || 0,
      weaponTag: skill.weaponTag || "",
      isRanged: skill.weaponTag === "firearm" || skill.name === "투창",
      severOn10Plus: Boolean(skill.severOn10Plus),
      bluntSmashOn10Plus: Boolean(skill.bluntSmashOn10Plus),
    };

    if (useType === "countdown") {
      const maxCd = Math.max(1, Number(skill.countdownMax) || 8);
      const nextCd = (Number(skill.countdownCur ?? maxCd)) - usedDiceVal;
      const cdTrackKey = String(
        Number.isInteger(skill._itemIdx) ? `item:${skill._itemIdx}` : `sk:${skillIndex}`
      );
      if (!uState.cdInvestedDice) uState.cdInvestedDice = {};
      const prevInvested = Array.isArray(uState.cdInvestedDice[cdTrackKey])
        ? uState.cdInvestedDice[cdTrackKey]
        : [];
      const allInvested = [...prevInvested, ...consumedDiceObjs];

      if (nextCd <= 0) {
        skill.countdownCur = maxCd;
        uState.usedSkills.push(skillIndex);
        if (
          (skill.returnAllCountdownDice || skill.weaponTag === "short_blunt") &&
          allInvested.length > 0
        ) {
          uState.dicePool = [...(uState.dicePool || []), ...allInvested];
          delete uState.cdInvestedDice[cdTrackKey];
          hostLogAndBroadcast(
            `↩ [${skill.name}] [짧은 둔기] 카운트다운에 사용된 주사위(${allInvested.map((d) => d.value).join(", ")})를 모두 돌려받았습니다!`
          );
        }
        if (Number.isInteger(skill._reloadItemIdx)) {
          const items = Array.isArray(sheet.items) ? [...sheet.items] : [];
          const needAmmo = skill.ammoMax || maxCd;
          const ammoType = skill.ammoType || "";
          const totalHave = items.reduce(
            (sum, it) =>
              it.grantType === "ammo" && it.ammoType === ammoType
                ? sum + (Number(it.quantity) || 0)
                : sum,
            0
          );
          if (totalHave < needAmmo) {
            skill.countdownCur = 1;
            hostLogAndBroadcast(
              `✖ ${actorName} [${skill.name}] 실패: ${ammoType} 탄환이 부족합니다! (필요 ${needAmmo}발 / 보유 ${totalHave}발)`
            );
          } else {
            let toDeduct = needAmmo;
            const nextItems = items
              .map((it, idx) => {
                if (idx === skill._reloadItemIdx) {
                  return { ...it, ammoCur: needAmmo, reloadCur: needAmmo };
                }
                if (
                  toDeduct > 0 &&
                  it.grantType === "ammo" &&
                  it.ammoType === ammoType
                ) {
                  const q = Number(it.quantity) || 0;
                  const take = Math.min(q, toDeduct);
                  toDeduct -= take;
                  return { ...it, quantity: q - take };
                }
                return it;
              })
              .filter(
                (it) => it.grantType !== "ammo" || (Number(it.quantity) || 0) > 0
              );
            sheet.items = nextItems;
            hostLogAndBroadcast(
              `🔫 ${actorName} [${skill.name}] 재장전 완료! (${ammoType} ${needAmmo}발 소모)`
            );
          }
        } else {
          if (skill.personalityEffect === "calm_gain_two_6") {
            uState.dicePool = [
              ...(uState.dicePool || []),
              { id: `d-c1-${Date.now()}`, stat: "wis", value: 6 },
              { id: `d-c2-${Date.now() + 1}`, stat: "agi", value: 6 },
            ];
            hostLogAndBroadcast(
              `❄ [냉정 - 인게이지] ${actorName}이(가) 6눈 주사위 2개를 얻었습니다!`
            );
          } else {
            hostLogAndBroadcast(
              `⚡ ${actorName}의 [${skill.name}] 카운트다운 완료(${nextCd} ≤ 0)! 효과 발동 & 수치 ${maxCd}로 초기화!`
            );
          }
        }
        if (skill.specialEffect === "retreat") {
          uState.retreated = true;
          hostLogAndBroadcast(`💨 ${actorName}이(가) 전장에서 퇴각했습니다!`);
        } else if (effectType === "attack" && targetKey) {
          const dmg = skill.fixedPowerOnly ? power : usedDiceVal + power;
          const dealt = applyDamageToUnit(
            targetKey,
            dmg,
            actorKey,
            skill.damageType || "none",
            dmgOptions
          );
          if (dealt > 0) {
            applyExtraStatusesToTarget(targetKey, skill);
          }
        } else if (skill.passiveEffect === "calligrapher_all_shield_2") {
          const allyTargets = (state.battle.allies || []).filter(
            (k) => !isUnitIncapacitated(k)
          );
          allyTargets.forEach((allyKey) => {
            const allySheet = { ...getUnitSheet(allyKey) };
            allySheet.shield = (Number(allySheet.shield) || 0) + (power || 2);
            saveUnitSheet(allyKey, allySheet);
          });
          hostLogAndBroadcast(
            `🖌 [직업 - 서예가] 모든 플레이어(${allyTargets.length}명)가 방어도를 +${power || 2} 얻었습니다!`
          );
        } else if (skill.passiveEffect === "dog_trainer_hound_might_3") {
          const hName = (sheet.houndName || "").trim() || "아이리시 울프하운드";
          const houndKey = (state.battle.allies || []).find(
            (k) => !isUnitIncapacitated(k) && getUnitDisplayName(k) === hName
          );
          if (!houndKey) {
            hostLogAndBroadcast(
              `🐕 [직업 - 개 조련사] 플레이어 진영에 '${hName}'이(가) 존재하지 않아 효과가 발동하지 않았습니다.`
            );
          } else {
            const hSheet = { ...getUnitSheet(houndKey) };
            const gain = power || 3;
            hSheet.powerBuff = (Number(hSheet.powerBuff) || 0) + gain;
            saveUnitSheet(houndKey, hSheet);
            hostLogAndBroadcast(
              `🐕 [직업 - 개 조련사] 물어와! '${hName}'에게 [힘 +${gain}] 부여! (현재 힘 +${hSheet.powerBuff})`
            );
          }
        } else if (effectType === "skill" && power > 0) {
          sheet.shield = (Number(sheet.shield) || 0) + power;
          saveUnitSheet(actorKey, sheet);
          hostLogAndBroadcast(`${actorName} 방어도 +${power} (현재 ${sheet.shield})`);
        }
      } else {
        skill.countdownCur = nextCd;
        if (skill.returnAllCountdownDice || skill.weaponTag === "short_blunt") {
          uState.cdInvestedDice[cdTrackKey] = allInvested;
        }
        hostLogAndBroadcast(
          `⏳ ${actorName} [${skill.name}]에 주사위(${usedDiceVal}) 투입 → 남은 카운트다운: ${nextCd}`
        );
      }
      if (skill._source === "item" && Number.isInteger(skill._itemIdx)) {
        const items = Array.isArray(sheet.items) ? [...sheet.items] : [];
        if (items[skill._itemIdx]) {
          if (Number.isInteger(skill._reloadItemIdx)) {
            items[skill._itemIdx] = {
              ...items[skill._itemIdx],
              reloadCur: skill.countdownCur,
            };
          } else {
            items[skill._itemIdx] = {
              ...items[skill._itemIdx],
              countdownCur: skill.countdownCur,
            };
          }
          sheet.items = items;
        }
      } else if (skill._source === "personality") {
        sheet.calmCdCur = skill.countdownCur;
      } else if (skill.passiveEffect === "calligrapher_all_shield_2" && skill._source === "passive_engage") {
        sheet.calligrapherCdCur = skill.countdownCur;
      } else if (skill.passiveEffect === "dog_trainer_hound_might_3" && skill._source === "passive_engage") {
        sheet.dogTrainerCdCur = skill.countdownCur;
      } else if (Number.isInteger(skill._directIdx)) {
        const directSkills = Array.isArray(sheet.skills) ? [...sheet.skills] : [];
        directSkills[skill._directIdx] = {
          ...directSkills[skill._directIdx],
          countdownCur: skill.countdownCur,
        };
        sheet.skills = directSkills;
      }
      saveUnitSheet(actorKey, sheet);
    } else {
      if (!isCounter) {
        uState.skillUseCounts[skillIndex] =
          (uState.skillUseCounts[skillIndex] || 0) + 1;
        if (uState.skillUseCounts[skillIndex] >= maxUses) {
          uState.usedSkills.push(skillIndex);
        }
      }
      if (isEnemyUnitKey(actorKey)) {
        uState.actionsUsed = (uState.actionsUsed || 0) + 1;
      }
      let totalPower = (useType === "set" ? usedDiceVal : 0) + power;
      let bleedFromAgi = 0;
      if (skill.macheteBleedFromAgi && consumedDiceObjs.length >= 2) {
        const strDie = consumedDiceObjs.find((d) => d.stat === "str");
        const agiDie = consumedDiceObjs.find((d) => d.stat === "agi");
        totalPower = (strDie ? strDie.value : 0) + power;
        bleedFromAgi = agiDie ? agiDie.value : 0;
      }
      if (
        Number(skill.bonusIfDiceValue3) > 0 &&
        consumedDiceObjs.some((d) => d.value === 3)
      ) {
        totalPower += Number(skill.bonusIfDiceValue3);
        hostLogAndBroadcast(
          `✨ [${skill.name}] 3눈 보너스! 추가 피해 +${skill.bonusIfDiceValue3}`
        );
      }
      hostLogAndBroadcast(
        `⚔ ${actorName}의 [${skill.name}] 발동!${useType === "set" ? ` (주사위 ${consumedDiceObjs.map((d) => d.value).join("+")})` : ""}${skill.desc ? ` — ${skill.desc}` : ""}`
      );

      // 패시브 [인게이지] 효과 (퇴역군인[북한], 편의점 알바생)
      if (skill.passiveEffect === "veteran_boost_str_agi") {
        const die =
          (uState.dicePool || []).find(
            (d) =>
              d.id === reqIds[0] && (d.stat === "str" || d.stat === "agi")
          ) ||
          (uState.dicePool || []).find(
            (d) => d.stat === "str" || d.stat === "agi"
          );
        if (!die) {
          hostLogAndBroadcast(`✖ [퇴역군인] 상승시킬 힘/민첩 주사위가 없습니다.`);
        } else {
          die.value += 1;
          hostLogAndBroadcast(
            `🎖 [퇴역군인 - 인게이지] ${actorName}의 ${die.stat === "str" ? "힘" : "민첩"} 주사위 값 +1 → ${die.value}!`
          );
        }
      } else if (skill.passiveEffect === "clerk_reroll_2") {
        const targets = (uState.dicePool || []).filter((d) =>
          reqIds.includes(d.id)
        );
        const toReroll =
          targets.length > 0
            ? targets.slice(0, 2)
            : (uState.dicePool || []).slice(0, 2);
        if (toReroll.length === 0) {
          hostLogAndBroadcast(`✖ [편의점 알바생] 재굴림할 주사위가 없습니다.`);
        } else {
          const results = toReroll.map((d) => {
            const oldVal = d.value;
            d.value = Math.floor(Math.random() * 6) + 1;
            return `${oldVal}→${d.value}`;
          });
          hostLogAndBroadcast(
            `🏪 [편의점 알바생 - 인게이지] ${actorName} 주사위 재굴림: ${results.join(", ")}`
          );
        }
      }

      // 성격 [인게이지] 즉발 / 세트 특수 효과 처리
      if (skill.personalityEffect === "pure_boost_agi") {
        const agiDie = (uState.dicePool || []).find(
          (d) => d.id === reqIds[0] && d.stat === "agi"
        ) || (uState.dicePool || []).find((d) => d.stat === "agi");
        if (!agiDie) {
          hostLogAndBroadcast(`✖ [순수 - 인게이지] 상승시킬 민첩 주사위가 없습니다.`);
        } else {
          agiDie.value += 1;
          hostLogAndBroadcast(
            `✨ [순수 - 인게이지] ${actorName}의 민첩 주사위 값 +1 → ${agiDie.value}!`
          );
        }
      } else if (skill.personalityEffect === "madness_san_for_dmg") {
        sheet.san = Math.max(0, (Number(sheet.san) || 0) - usedDiceVal);
        saveUnitSheet(actorKey, sheet);
        uState.madnessBonusDamage =
          (Number(uState.madnessBonusDamage) || 0) + usedDiceVal;
        hostLogAndBroadcast(
          `🔥 [광기 - 인게이지] ${actorName} 정신력 -${usedDiceVal} (남은 ${sheet.san}/${sheet.maxSan}) → 다음 무기 피해량 +${usedDiceVal}!`
        );
      } else if (skill.personalityEffect === "lively_give_die") {
        const dieIdx = (uState.dicePool || []).findIndex(
          (d) => d.id === reqIds[0]
        );
        const givenDie =
          dieIdx !== -1 ? uState.dicePool[dieIdx] : (uState.dicePool || [])[0];
        if (!givenDie || !targetKey || targetKey === actorKey) {
          hostLogAndBroadcast(`✖ [활발 - 인게이지] 건네줄 주사위와 대상 플레이어를 선택하세요.`);
        } else {
          const rmIdx = uState.dicePool.indexOf(givenDie);
          uState.dicePool.splice(rmIdx, 1);
          const tState = state.battle.unitStates[targetKey] || { dicePool: [] };
          tState.dicePool = [...(tState.dicePool || []), givenDie];
          state.battle.unitStates[targetKey] = tState;
          sheet.san = Math.min(
            Number(sheet.maxSan) || 20,
            (Number(sheet.san) || 0) + givenDie.value
          );
          saveUnitSheet(actorKey, sheet);
          hostLogAndBroadcast(
            `🌟 [활발 - 인게이지] ${actorName}이(가) ${getUnitDisplayName(targetKey)}에게 주사위(${givenDie.value})를 건네고 정신력 +${givenDie.value} 회복!`
          );
        }
      } else if (skill.personalityEffect === "gloomy_steal_die") {
        const tState = targetKey ? state.battle.unitStates[targetKey] : null;
        if (!tState || !tState.dicePool || tState.dicePool.length === 0) {
          hostLogAndBroadcast(`✖ [우울 - 인게이지] 대상 플레이어에게 강탈할 주사위가 없습니다.`);
        } else {
          const stolen = tState.dicePool.shift();
          uState.dicePool = [...(uState.dicePool || []), stolen];
          sheet.san = Math.min(
            Number(sheet.maxSan) || 20,
            (Number(sheet.san) || 0) + stolen.value
          );
          saveUnitSheet(actorKey, sheet);
          hostLogAndBroadcast(
            `🌑 [우울 - 인게이지] ${actorName}이(가) ${getUnitDisplayName(targetKey)}의 주사위(${stolen.value})를 강탈하고 정신력 +${stolen.value} 회복!`
          );
        }
      }

      // [투창] 사용 시 장착된 창 해제
      if (Number.isInteger(skill.throwSpearItemIdx)) {
        const items = Array.isArray(sheet.items) ? [...sheet.items] : [];
        if (items[skill.throwSpearItemIdx]) {
          items[skill.throwSpearItemIdx] = {
            ...items[skill.throwSpearItemIdx],
            unequipped: true,
          };
          sheet.items = items;
          saveUnitSheet(actorKey, sheet);
          hostLogAndBroadcast(
            `🏹 ${actorName}의 [${items[skill.throwSpearItemIdx].name}]이(가) 투척되어 장착 해제되었습니다.`
          );
        }
      }

      if (skill.specialEffect === "evolve-spreader") {
        sheet.hp = 0;
        saveUnitSheet(actorKey, sheet);
        const actorEntry = getSheetEntryByKey(actorKey);
        const sx = actorEntry?.marker?.x ?? 50;
        const sy = actorEntry?.marker?.y ?? 50;
        const spawned = createEnemyPresetMarker("확산자", sx, sy);
        if (spawned) {
          const spawnedKey = `enemy:${spawned.id}`;
          state.battle.enemies.push(spawnedKey);
          if (state.battle.phase === "enemy") {
            state.battle.turnOrder.push(spawnedKey);
            state.battle.unitStates[spawnedKey] = {
              dicePool: rollD6PoolForEnemy(spawnedKey),
              usedSkills: [],
              guarding: false,
              actionsUsed: 0,
            };
          }
          hostLogAndBroadcast(
            `🦋 ${actorName}이(가) 사망하고 [${spawned.name}] 1체를 소환했습니다!`
          );
        }
      } else if (effectType === "attack" && targetKey && totalPower > 0) {
        const tState = state.battle.unitStates?.[targetKey];
        if (tState?.guarding) {
          const evadeRoll = rollDiceWithRig(20);
          tState.guarding = false;
          state.battle.unitStates[targetKey] = tState;

          // 적(공격자)의 스킬 사용 횟수/행동력/소모 주사위 복구
          if (!isCounter) {
            uState.skillUseCounts[skillIndex] = Math.max(
              0,
              (uState.skillUseCounts[skillIndex] || 1) - 1
            );
            if (uState.skillUseCounts[skillIndex] < maxUses) {
              uState.usedSkills = uState.usedSkills.filter((i) => i !== skillIndex);
            }
          }
          if (isEnemyUnitKey(actorKey)) {
            uState.actionsUsed = Math.max(0, (uState.actionsUsed || 1) - 1);
          }
          if (consumedDiceObjs.length > 0) {
            uState.dicePool = [...(uState.dicePool || []), ...consumedDiceObjs];
          }
          state.battle.unitStates[actorKey] = uState;

          hostLogAndBroadcast(
            `⚡ [대비 발동] ${getUnitDisplayName(targetKey)} 회피 판정 d20 = ${evadeRoll} (보유 주사위로 반격 가능) → ${actorName}의 [${skill.name}] 공격이 취소되었습니다. (스킬 사용 횟수 미차감)`
          );
          syncBattleStateToAll();
          return;
        }
        const hasPolice = (sheet.passives || []).some(
          (p) => p.name === "직업 - 경찰"
        );
        if (hasPolice && skill.weaponTag === "firearm") {
          totalPower += 1;
          hostLogAndBroadcast(`👮 [경찰 - 인게이지] 총기류 피해량 +1 적용!`);
        }
        if (Number(uState.madnessBonusDamage) > 0) {
          totalPower += Number(uState.madnessBonusDamage);
          hostLogAndBroadcast(
            `🔥 [광기 버프] 무기 피해량 +${uState.madnessBonusDamage} 적용!`
          );
          uState.madnessBonusDamage = 0;
        }
        const dealt = applyDamageToUnit(
          targetKey,
          totalPower,
          actorKey,
          skill.damageType || "none",
          dmgOptions
        );
        // [순수 - 일상] 적 처치 시 해당 스킬 1회 즉시 재사용 가능
        const isPure =
          sheet.personalityType === "순수" ||
          (sheet.passives || []).some((p) => p.name === "성격 - 순수");
        if (
          dealt >= 0 &&
          isPure &&
          isEnemyUnitKey(targetKey) &&
          Number(getUnitSheet(targetKey).hp) <= 0
        ) {
          uState.usedSkills = uState.usedSkills.filter((i) => i !== skillIndex);
          uState.skillUseCounts[skillIndex] = Math.max(
            0,
            (uState.skillUseCounts[skillIndex] || 1) - 1
          );
          hostLogAndBroadcast(
            `✨ [순수 - 일상] 적 처치! [${skill.name}]을(를) 이번 턴에 1회 더 즉시 사용할 수 있습니다!`
          );
        }
        if (dealt > 0) {
          applyExtraStatusesToTarget(targetKey, skill);
          if (bleedFromAgi > 0) {
            const tSheet = { ...getUnitSheet(targetKey) };
            addStatusValue(tSheet, "출혈", bleedFromAgi, true);
            saveUnitSheet(targetKey, tSheet);
            hostLogAndBroadcast(
              `🩸 [${skill.name}] ${getUnitDisplayName(targetKey)}에게 [출혈 ${bleedFromAgi}] 부여!`
            );
          }
          if (skill.gainShieldEqualToDamage) {
            const aSheet = { ...getUnitSheet(actorKey) };
            aSheet.shield = (Number(aSheet.shield) || 0) + usedDiceVal;
            saveUnitSheet(actorKey, aSheet);
            hostLogAndBroadcast(
              `🛡 [${skill.name}] ${actorName} 방어도 +${usedDiceVal} (현재 ${aSheet.shield})`
            );
          }
          if (skill.destroyEnemyDieOn5Plus && dealt >= 5) {
            const tStateForSmash = state.battle.unitStates?.[targetKey];
            if (tStateForSmash?.dicePool?.length > 0) {
              const rmIdx = Math.floor(Math.random() * tStateForSmash.dicePool.length);
              const [lostDie] = tStateForSmash.dicePool.splice(rmIdx, 1);
              state.battle.unitStates[targetKey] = tStateForSmash;
              hostLogAndBroadcast(
                `🔨 [${skill.name}] 5 이상 피해(${dealt}) 적중! ${getUnitDisplayName(targetKey)}의 주사위 1개(${lostDie.value})를 파괴했습니다!`
              );
            }
          }
        }
        if (dealt >= 0) {
          if (skill.returnDiceOnHit && consumedDiceObjs.length > 0) {
            uState.dicePool = [...uState.dicePool, ...consumedDiceObjs];
            hostLogAndBroadcast(
              `↩ [${skill.name}] 적중 효과로 사용한 주사위(${consumedDiceObjs.map((d) => d.value).join(", ")})를 돌려받았습니다!`
            );
          }
          if (skill.refundOneOnHit && consumedDiceObjs.length > 0) {
            const best = consumedDiceObjs.reduce((a, b) =>
              b.value > a.value ? b : a
            );
            uState.dicePool = [...uState.dicePool, best];
            hostLogAndBroadcast(
              `↩ [${skill.name}] 효과로 주사위(${best.value}) 1개를 돌려받았습니다!`
            );
          }
        }
        // [총기] 사용 횟수(탄약) 소비 및 0발 시 재장전 전환
        if (
          skill.weaponTag === "firearm" &&
          Number.isInteger(skill._itemIdx) &&
          usedDiceVal > 0
        ) {
          const items = Array.isArray(sheet.items) ? [...sheet.items] : [];
          const gun = items[skill._itemIdx];
          if (gun) {
            const nextAmmo = Math.max(0, (Number(gun.ammoCur) || 0) - usedDiceVal);
            items[skill._itemIdx] = {
              ...gun,
              ammoCur: nextAmmo,
              reloadCur: nextAmmo <= 0 ? gun.ammoMax : gun.reloadCur,
            };
            sheet.items = items;
            saveUnitSheet(actorKey, sheet);
            hostLogAndBroadcast(
              `🔫 [${gun.name}] 탄약 ${usedDiceVal}발 소비 (잔탄 ${nextAmmo}/${gun.ammoMax})${
                nextAmmo <= 0 ? " → [재장전] 스킬로 전환!" : ""
              }`
            );
          }
        }
        if (uState.stealth) {
          uState.stealth = false;
          hostLogAndBroadcast(`👁 ${actorName}의 은신/잠행 상태가 해제되었습니다.`);
        }
      } else if (skill.specialEffect === "cross_guard" && actorKey.startsWith("enemy:")) {
        const aliveArms = getAliveConstructArmsCount(actorKey.slice(6));
        const gain = usedDiceVal * aliveArms;
        sheet.shield = (Number(sheet.shield) || 0) + gain;
        saveUnitSheet(actorKey, sheet);
        hostLogAndBroadcast(
          `🛡 [크로스 가드] 주사위(${usedDiceVal}) × 남은 팔(${aliveArms}) → 방어도 +${gain} (현재 ${sheet.shield})`
        );
      } else if (skill.specialEffect === "warm_up_arms" && actorKey.startsWith("enemy:")) {
        const entry = getSheetEntryByKey(actorKey);
        const parts = entry?.marker?.enemySheet?.parts || [];
        let boosted = 0;
        parts.forEach((p) => {
          if ((p.name === "왼팔" || p.name === "오른팔") && Number(p.hp) > 0) {
            p.powerBuff = (Number(p.powerBuff) || 0) + usedDiceVal;
            boosted++;
          }
        });
        hostLogAndBroadcast(
          `💪 [몸풀기] 이번 턴 동안 살아있는 팔(${boosted}개) 피해량 +${usedDiceVal} 상승!`
        );
      } else if (effectType === "skill" && totalPower > 0) {
        sheet.shield = (Number(sheet.shield) || 0) + totalPower;
        saveUnitSheet(actorKey, sheet);
        hostLogAndBroadcast(`${actorName} 방어도 +${totalPower} (현재 ${sheet.shield})`);
      }
    }

    state.battle.unitStates[actorKey] = uState;

    syncRosterToAll();
    syncMapToAll();
    syncBattleStateToAll();
  }

  function handlePlayerBattleAction(slot, data) {
    if (!state.isHost || !state.battle.active) return;
    if (state.battle.forceControl) return;
    const playerKey = `player:${slot.name}`;
    const activeKey = getActiveBattleKey();
    if (activeKey !== playerKey) return;

    if (data.action === "skill") {
      executeUnitSkill(
        playerKey,
        Number(data.skillIndex),
        data.diceIds || data.diceId,
        data.targetKey
      );
    } else if (data.action === "act") {
      const roll = rollDiceWithRig(20);
      hostLogAndBroadcast(`🎲 ${slot.name} 행동 판정 d20 → ${roll}`);
    } else if (data.action === "guard") {
      state.battle.unitStates[playerKey] = {
        ...(state.battle.unitStates[playerKey] || {}),
        guarding: true,
      };
      hostLogAndBroadcast(`🛡 ${slot.name}이(가) 대비 태세에 들어갑니다.`);
      advanceBattleTurn();
    } else if (data.action === "flee") {
      if (state.battle.noEscape) return;
      const roll = rollDiceWithRig(20);
      const chk = evaluateStatCheck(slot.sheet, "agi", roll);
      if (chk.success) {
        state.battle.unitStates[playerKey] = {
          ...(state.battle.unitStates[playerKey] || {}),
          retreated: true,
        };
        hostLogAndBroadcast(`💨 ${slot.name} 도주 판정 d20(${roll}) < 민첩(${chk.statValue}) → 도주 성공!`);
        advanceBattleTurn();
      } else {
        hostLogAndBroadcast(`✖ ${slot.name} 도주 판정 d20(${roll}) ≥ 민첩(${chk.statValue}) → 도주 실패!`);
        advanceBattleTurn();
      }
    } else if (data.action === "extinguish") {
      const uState = state.battle.unitStates[playerKey] || { dicePool: [] };
      const idx = (uState.dicePool || []).findIndex((d) => d.id === data.diceId);
      if (idx === -1) return;
      const die = uState.dicePool[idx];
      const sheet = { ...getUnitSheet(playerKey) };
      const burnVal = getStatusValue(sheet, "발화");
      if (burnVal <= 0) return;
      uState.dicePool.splice(idx, 1);
      const nextBurn = Math.max(0, burnVal - die.value);
      setStatusValue(sheet, "발화", nextBurn, true);
      saveUnitSheet(playerKey, sheet);
      state.battle.unitStates[playerKey] = uState;
      hostLogAndBroadcast(
        `💧 ${slot.name}이(가) 주사위(${die.value})로 [발화]를 진화했습니다! (${burnVal} → ${nextBurn})`
      );
      syncRosterToAll();
      syncBattleStateToAll();
    } else if (data.action === "end-turn") {
      advanceBattleTurn();
    }
  }

  function renderBattleUnitCards(keys, container, isEnemySide) {
    container.innerHTML = "";
    if (!Array.isArray(keys) || keys.length === 0) {
      const empty = document.createElement("div");
      empty.className = "muted";
      empty.textContent = "참가자 없음";
      container.appendChild(empty);
      return;
    }

    const activeKey = getActiveBattleKey();

    keys.forEach((key) => {
      const entry = getSheetEntryByKey(key);
      if (!entry) return;
      const name = entry.part
        ? `${entry.marker.name} - ${entry.part.name}`
        : entry.marker
        ? entry.marker.name
        : entry.entity.name;
      const sheet =
        entry.part ||
        entry.marker?.enemySheet ||
        entry.entity?.sheet ||
        createDefaultSheet();
      const uState = state.battle.unitStates?.[key] || {};
      const hp = Number(sheet.hp) || 0;
      const maxHp = Math.max(1, Number(sheet.maxHp) || 1);
      const hpPct = Math.max(0, Math.min(100, (hp / maxHp) * 100));
      const isParasite =
        entry.kind === "enemy-parasite" || entry.kind === "enemy-part";
      const isSubPart = entry.kind === "enemy-part";
      const dead = hp <= 0 || Number(sheet.infection) >= 3;
      const isActiveTurn = activeKey === key;

      const card = document.createElement("div");
      card.className = `battle-unit-card${isEnemySide ? " is-enemy" : ""}${
        isSubPart ? " is-subpart" : ""
      }${dead ? " is-dead" : ""}${isActiveTurn ? " is-active-turn" : ""}`;
      card.title = "클릭하여 캐릭터 시트 보기";
      card.addEventListener("click", () => {
        state.selectedSheetKey = key;
        renderCharacterSheet();
      });

      if (sheet.epithet && !isSubPart) {
        const epEl = document.createElement("div");
        epEl.className = "battle-unit-epithet";
        epEl.textContent = sheet.epithet;
        card.appendChild(epEl);
      }

      const nameEl = document.createElement("div");
      nameEl.className = "battle-unit-name";
      nameEl.textContent = uState.retreated
        ? `${name} [도주]`
        : dead
        ? `${name} [쓰러짐]`
        : name;
      card.appendChild(nameEl);

      const hpStat = document.createElement("div");
      hpStat.className = "battle-unit-stat";
      hpStat.innerHTML = `<span>HP</span><span>${hp} / ${sheet.maxHp}</span>`;
      const hpBar = document.createElement("div");
      hpBar.className = "battle-bar-track";
      hpBar.innerHTML = `<div class="battle-bar-fill battle-bar-hp" style="width:${hpPct}%"></div>`;
      card.appendChild(hpStat);
      card.appendChild(hpBar);

      if (!isParasite) {
        const san = Number(sheet.san) || 0;
        const maxSan = Math.max(1, Number(sheet.maxSan) || 1);
        const sanPct = Math.max(0, Math.min(100, (san / maxSan) * 100));
        const sanStat = document.createElement("div");
        sanStat.className = "battle-unit-stat";
        sanStat.innerHTML = `<span>SAN</span><span>${san} / ${sheet.maxSan}</span>`;
        const sanBar = document.createElement("div");
        sanBar.className = "battle-bar-track";
        sanBar.innerHTML = `<div class="battle-bar-fill battle-bar-san" style="width:${sanPct}%"></div>`;
        card.appendChild(sanStat);
        card.appendChild(sanBar);
      }

      const badges = document.createElement("div");
      badges.className = "battle-unit-badges";
      if (Number(sheet.shield) > 0) {
        badges.innerHTML += `<span class="unit-mini-badge is-shield">방어 ${sheet.shield}</span>`;
      }
      if (Number(sheet.powerBuff) > 0) {
        badges.innerHTML += `<span class="unit-mini-badge is-guard">힘 +${sheet.powerBuff}</span>`;
      }
      if (uState.guarding) {
        badges.innerHTML += `<span class="unit-mini-badge is-guard">대비중</span>`;
      }
      if (uState.stealth) {
        badges.innerHTML += `<span class="unit-mini-badge is-guard">은신/잠행</span>`;
      }
      if (Number(sheet.imminentDeath) > 0) {
        badges.innerHTML += `<span class="unit-mini-badge is-danger">임박 ${sheet.imminentDeath}</span>`;
      }
      if (Number(sheet.infection) > 0) {
        badges.innerHTML += `<span class="unit-mini-badge is-danger">감염 ${sheet.infection}/3</span>`;
      }
      if (String(sheet.hasCold) === "true") {
        badges.innerHTML += `<span class="unit-mini-badge is-danger">감기</span>`;
      }
      const hStage = Number(sheet.hungerStage) || 0;
      if (hStage >= 1) {
        const hNames = ["", "출출함", "공복", "허기", "갈망"];
        badges.innerHTML += `<span class="unit-mini-badge is-danger">${hNames[hStage]}</span>`;
      }
      const sb = getSanityBreakState(sheet);
      if (sb) {
        badges.innerHTML += `<span class="unit-mini-badge is-danger">${sb.title}</span>`;
      }
      if (badges.childElementCount > 0) {
        card.appendChild(badges);
      }

      container.appendChild(card);
    });
  }

  function renderBattleArena() {
    const active = Boolean(state.battle.active);
    mapCard.classList.toggle("hidden", active);
    battleCard.classList.toggle("hidden", !active);
    btnEndBattle.classList.toggle("hidden", !active || !state.isHost);
    btnToggleForceControl.classList.toggle("hidden", !active || !state.isHost);
    battleGmBar.classList.toggle("hidden", !active || !state.isHost);

    if (!active) return;
    const isForced = Boolean(state.battle.forceControl);
    if (state.isHost) {
      btnToggleForceControl.textContent = `행동 강제: ${isForced ? "ON" : "OFF"}`;
      btnToggleForceControl.classList.toggle("btn-danger", isForced);
      btnToggleForceControl.classList.toggle("btn-ghost", !isForced);
    }
    const visibleEnemies = (state.battle.enemies || []).filter(
      (k) => !isUnitIncapacitated(k)
    );
    renderBattleUnitCards(visibleEnemies, battleEnemyList, true);
    renderBattleUnitCards(state.battle.allies, battleAllyList, false);

    const activeKey = getActiveBattleKey();
    const phaseLabel = state.battle.phase === "enemy" ? "적 턴" : "플레이어 턴";
    const fieldMap = {
      normal: "기본",
      rain: "비",
      bush: "수풀",
      fog: "안개",
      pcz: "P. C. Z",
    };
    battleFieldPill.textContent = `전장: ${fieldMap[state.battle.fieldType] || "기본"}`;
    const dangerVal = Number(state.battle.colonyCoreDanger ?? state.colonyCoreDanger) || 0;
    colonyDangerPill.textContent = `코어 위험도 ${dangerVal}`;
    colonyDangerPill.classList.toggle("hidden", dangerVal <= 0);
    battleRoundPill.textContent = `라운드 ${state.battle.round || 1} · ${phaseLabel}`;
    battleTurnPill.textContent = activeKey
      ? state.battle.tempActiveKey
        ? `임시 차례: ${getUnitDisplayName(activeKey)}`
        : `차례: ${getUnitDisplayName(activeKey)}`
      : "차례: 없음";

    const uState = state.battle.unitStates?.[activeKey] || { dicePool: [] };
    const isMyTurn = activeKey === `player:${state.myName}`;
    const canAct = state.isHost || (!isForced && isMyTurn);
    battleTurnControls.classList.toggle("hidden", !canAct);
    if (
      state.isHost &&
      (state.battle.phase === "enemy" || isEnemyUnitKey(activeKey)) &&
      battleSkillBox
    ) {
      battleSkillBox.classList.remove("hidden");
    }
    if (battleForcedNotice) {
      battleForcedNotice.classList.toggle(
        "hidden",
        state.isHost || !isForced || !isMyTurn
      );
    }
    btnBattleFlee.disabled = Boolean(state.battle.noEscape);

    const activeSheet = getUnitSheet(activeKey);
    const hasBurn = getStatusValue(activeSheet, "발화") > 0;
    if (btnBattleExtinguish) {
      btnBattleExtinguish.classList.toggle(
        "hidden",
        !hasBurn || !uState.dicePool || uState.dicePool.length === 0
      );
    }

    if (state.isHost && battleGmTarget) {
      const prevGmTarget = battleGmTarget.value;
      battleGmTarget.innerHTML = "";
      [...(state.battle.enemies || []), ...(state.battle.allies || [])].forEach((k) => {
        const opt = document.createElement("option");
        opt.value = k;
        opt.textContent = getUnitDisplayName(k);
        battleGmTarget.appendChild(opt);
      });
      if (
        prevGmTarget &&
        Array.from(battleGmTarget.options).some((o) => o.value === prevGmTarget)
      ) {
        battleGmTarget.value = prevGmTarget;
      }
    }

    if (state.isHost && battleGmAddUnit) {
      const prevAddVal = battleGmAddUnit.value;
      const inBattle = new Set([
        ...(state.battle.enemies || []),
        ...(state.battle.allies || []),
      ]);
      battleGmAddUnit.innerHTML = "";
      state.slots.forEach((slot) => {
        const k = `player:${slot.name}`;
        if (inBattle.has(k)) return;
        const opt = document.createElement("option");
        opt.value = k;
        opt.textContent = `${slot.name} (플레이어)`;
        battleGmAddUnit.appendChild(opt);
      });
      state.npcs.forEach((npc) => {
        const k = `npc:${npc.name}`;
        if (inBattle.has(k)) return;
        const opt = document.createElement("option");
        opt.value = k;
        opt.textContent = `${npc.name} (NPC)`;
        battleGmAddUnit.appendChild(opt);
      });
      state.mapState.markers
        .filter((m) => m.role === "enemy")
        .forEach((m) => {
          const k = `enemy:${m.id}`;
          if (inBattle.has(k)) return;
          const opt = document.createElement("option");
          opt.value = k;
          opt.textContent = `${m.name} (맵 적)`;
          battleGmAddUnit.appendChild(opt);
        });
      Object.keys(ENEMY_PRESETS).forEach((presetKey) => {
        const opt = document.createElement("option");
        opt.value = `preset:${presetKey}`;
        opt.textContent = `[프리셋 소환] ${presetKey}`;
        battleGmAddUnit.appendChild(opt);
      });
      if (
        prevAddVal &&
        Array.from(battleGmAddUnit.options).some((o) => o.value === prevAddVal)
      ) {
        battleGmAddUnit.value = prevAddVal;
      }
    }

    // Populate skill & target selectors for active unit
    const skills = getEffectiveSkills(activeSheet);
    const prevSkillVal =
      state.lastBattleSkillActor === activeKey ? battleSkillSelect.value : "";
    state.lastBattleSkillActor = activeKey;
    battleSkillSelect.innerHTML = "";
    if (skills.length === 0) {
      const opt = document.createElement("option");
      opt.value = "";
      opt.textContent = "(등록된 스킬 없음)";
      battleSkillSelect.appendChild(opt);
    } else {
      skills.forEach((sk, idx) => {
        const maxUses = Number(sk.maxUsesPerTurn) || 1;
        const curUses = Number((uState.skillUseCounts || {})[idx] || 0);
        const sb = getSanityBreakState(activeSheet);
        const blockedBySan =
          (sb?.title === "자기혐오" && (sk.effectType || "attack") === "attack") ||
          (sb?.title === "이기주의" && sk.effectType === "skill");
        const hasSharpPhobia = (activeSheet?.passives || []).some(
          (p) => p.name === "장애 - 첨단 공포증"
        );
        const blockedByPhobia = hasSharpPhobia && isSharpWeaponSkill(sk);
        const used =
          blockedBySan ||
          blockedByPhobia ||
          curUses >= maxUses ||
          (maxUses === 1 && (uState.usedSkills || []).includes(idx));
        const opt = document.createElement("option");
        opt.value = String(idx);
        opt.disabled = used;
        const cdLabel =
          sk.useType === "countdown"
            ? ` [CD ${sk.countdownCur ?? sk.countdownMax ?? 8}/${sk.countdownMax ?? 8}]`
            : "";
        opt.textContent = blockedBySan
          ? `${sk.name} (${sb.title} 사용불가)`
          : blockedByPhobia
          ? `${sk.name} (첨단 공포증 사용불가)`
          : used
          ? `${sk.name} (사용됨)`
          : maxUses > 1
          ? `${sk.name}${cdLabel} (${maxUses - curUses}/${maxUses}회)`
          : `${sk.name}${cdLabel}`;
        battleSkillSelect.appendChild(opt);
      });
      if (
        prevSkillVal !== "" &&
        Array.from(battleSkillSelect.options).some(
          (o) => o.value === prevSkillVal && !o.disabled
        )
      ) {
        battleSkillSelect.value = prevSkillVal;
      } else {
        const firstEnabled = Array.from(battleSkillSelect.options).find(
          (o) => !o.disabled
        );
        if (firstEnabled) battleSkillSelect.value = firstEnabled.value;
      }
    }

    const selSkillIdx = Number(battleSkillSelect.value);
    const selSkillObj = Number.isInteger(selSkillIdx) ? skills[selSkillIdx] : null;
    const maxSelectableDice =
      selSkillObj &&
      (Number(selSkillObj.diceCount) >= 2 ||
        selSkillObj.passiveEffect === "clerk_reroll_2")
        ? Math.max(2, Number(selSkillObj.diceCount) || 2)
        : 1;

    // Render active unit's dice pool
    battleDicePool.innerHTML = "";
    if (!uState.dicePool || uState.dicePool.length === 0) {
      battleDicePool.innerHTML = `<span class="muted">남은 주사위 없음</span>`;
      state.selectedBattleDiceId = null;
      state.selectedBattleDiceIds = [];
    } else {
      const validIds = new Set(uState.dicePool.map((d) => d.id));
      state.selectedBattleDiceIds = (state.selectedBattleDiceIds || [])
        .filter((id) => validIds.has(id))
        .slice(-maxSelectableDice);
      if (state.selectedBattleDiceIds.length === 0) {
        state.selectedBattleDiceIds = [uState.dicePool[0].id];
      }
      state.selectedBattleDiceId = state.selectedBattleDiceIds[0] || null;
      const statNames = { str: "힘", wis: "지력", agi: "민첩", any: "주사위" };
      uState.dicePool.forEach((d) => {
        const isSel = state.selectedBattleDiceIds.includes(d.id);
        const chip = document.createElement("button");
        chip.type = "button";
        chip.className = `dice-chip stat-${d.stat}${
          isSel ? " is-selected" : ""
        }`;
        chip.textContent = `${statNames[d.stat] || "주사위"} ${d.value}`;
        chip.addEventListener("click", () => {
          const cur = state.selectedBattleDiceIds || [];
          if (maxSelectableDice <= 1) {
            state.selectedBattleDiceIds = [d.id];
          } else if (cur.includes(d.id)) {
            state.selectedBattleDiceIds =
              cur.length > 1 ? cur.filter((id) => id !== d.id) : cur;
          } else {
            state.selectedBattleDiceIds = [
              ...cur.slice(-(maxSelectableDice - 1)),
              d.id,
            ];
          }
          state.selectedBattleDiceId = state.selectedBattleDiceIds[0] || null;
          renderBattleArena();
        });
        battleDicePool.appendChild(chip);
      });
    }

    function updateBattleTargetOptions() {
      const selIdx = Number(battleSkillSelect.value);
      const selSkill = Number.isInteger(selIdx) ? skills[selIdx] : null;
      const isAllyTarget = Boolean(selSkill?.targetAlly);
      const targetPool = isAllyTarget
        ? state.battle.allies.filter((k) => k !== activeKey)
        : isEnemyUnitKey(activeKey)
        ? state.battle.allies
        : visibleEnemies;
      battleTargetSelect.innerHTML = "";
      targetPool.forEach((k) => {
        const opt = document.createElement("option");
        opt.value = k;
        opt.textContent = getUnitDisplayName(k);
        battleTargetSelect.appendChild(opt);
      });
    }

    battleSkillSelect.onchange = () => {
      renderBattleArena();
    };
    updateBattleTargetOptions();
  }

  function sendOrExecBattleAction(payload) {
    if (state.isHost) {
      const activeKey = getActiveBattleKey();
      if (!activeKey) return;
      if (payload.action === "skill") {
        executeUnitSkill(
          activeKey,
          Number(payload.skillIndex),
          payload.diceIds || payload.diceId,
          payload.targetKey
        );
      } else if (payload.action === "act") {
        const roll = rollDiceWithRig(20);
        hostLogAndBroadcast(`🎲 ${getUnitDisplayName(activeKey)} 행동 판정 d20 → ${roll}`);
      } else if (payload.action === "guard") {
        state.battle.unitStates[activeKey] = {
          ...(state.battle.unitStates[activeKey] || {}),
          guarding: true,
        };
        hostLogAndBroadcast(`🛡 ${getUnitDisplayName(activeKey)}이(가) 대비 태세에 들어갑니다.`);
        advanceBattleTurn();
      } else if (payload.action === "flee") {
        if (isEnemyUnitKey(activeKey)) {
          state.battle.unitStates[activeKey] = {
            ...(state.battle.unitStates[activeKey] || {}),
            retreated: true,
          };
          hostLogAndBroadcast(
            `💨 [적 도주] ${getUnitDisplayName(activeKey)}이(가) 전장에서 도주했습니다!`
          );
          advanceBattleTurn();
          return;
        }
        if (state.battle.noEscape) return;
        const roll = rollDiceWithRig(20);
        const chk = evaluateStatCheck(getUnitSheet(activeKey), "agi", roll);
        if (chk.success) {
          state.battle.unitStates[activeKey] = {
            ...(state.battle.unitStates[activeKey] || {}),
            retreated: true,
          };
          hostLogAndBroadcast(
            `💨 ${getUnitDisplayName(activeKey)} 도주 판정 d20(${roll}) < 민첩(${chk.statValue}) → 도주 성공!`
          );
          advanceBattleTurn();
        } else {
          hostLogAndBroadcast(
            `✖ ${getUnitDisplayName(activeKey)} 도주 판정 d20(${roll}) ≥ 민첩(${chk.statValue}) → 도주 실패!`
          );
          advanceBattleTurn();
        }
      } else if (payload.action === "extinguish") {
        const uState = state.battle.unitStates[activeKey] || { dicePool: [] };
        const idx = (uState.dicePool || []).findIndex(
          (d) => d.id === payload.diceId
        );
        if (idx === -1) return;
        const die = uState.dicePool[idx];
        const sheet = { ...getUnitSheet(activeKey) };
        const burnVal = getStatusValue(sheet, "발화");
        if (burnVal <= 0) return;
        uState.dicePool.splice(idx, 1);
        const nextBurn = Math.max(0, burnVal - die.value);
        setStatusValue(sheet, "발화", nextBurn, true);
        saveUnitSheet(activeKey, sheet);
        state.battle.unitStates[activeKey] = uState;
        hostLogAndBroadcast(
          `💧 ${getUnitDisplayName(activeKey)}이(가) 주사위(${die.value})로 [발화]를 진화했습니다! (${burnVal} → ${nextBurn})`
        );
        syncRosterToAll();
        syncMapToAll();
        syncBattleStateToAll();
      } else if (payload.action === "end-turn") {
        advanceBattleTurn();
      }
    } else if (state.hostConn && state.hostConn.open) {
      state.hostConn.send({ type: "battle-action", ...payload });
    }
  }

  btnBattleSkillMode.addEventListener("click", () => {
    battleSkillBox.classList.toggle("hidden");
  });

  btnExecBattleSkill.addEventListener("click", () => {
    if (battleSkillSelect.value === "") return;
    sendOrExecBattleAction({
      action: "skill",
      skillIndex: Number(battleSkillSelect.value),
      diceIds: state.selectedBattleDiceIds,
      diceId: state.selectedBattleDiceId,
      targetKey: battleTargetSelect.value,
    });
  });

  btnBattleAct.addEventListener("click", () => {
    sendOrExecBattleAction({ action: "act" });
  });

  btnBattleGuard.addEventListener("click", () => {
    sendOrExecBattleAction({ action: "guard" });
  });

  btnBattleExtinguish.addEventListener("click", () => {
    if (!state.selectedBattleDiceId) return;
    sendOrExecBattleAction({
      action: "extinguish",
      diceId: state.selectedBattleDiceId,
    });
  });

  btnBattleFlee.addEventListener("click", () => {
    sendOrExecBattleAction({ action: "flee" });
  });

  btnBattleEndTurn.addEventListener("click", () => {
    sendOrExecBattleAction({ action: "end-turn" });
  });

  btnToggleForceControl.addEventListener("click", () => {
    if (!state.isHost || !state.battle.active) return;
    state.battle.forceControl = !state.battle.forceControl;
    hostLogAndBroadcast(
      state.battle.forceControl
        ? "🔒 GM이 플레이어 행동 강제 모드를 켰습니다. (플레이어 직접 조작 불가)"
        : "🔓 GM이 플레이어 행동 강제 모드를 해제했습니다. (플레이어 직접 조작 가능)"
    );
    syncBattleStateToAll();
  });

  btnGmDealDmg.addEventListener("click", () => {
    if (!state.isHost) return;
    const targetKey = battleGmTarget.value;
    const dmg = Math.max(1, Number(battleGmDmg.value) || 1);
    const dmgType = battleGmDmgType.value || "none";
    if (targetKey) applyDamageToUnit(targetKey, dmg, "", dmgType);
  });

  btnGmCounter.addEventListener("click", () => {
    if (!state.isHost) return;
    const targetKey = battleGmTarget.value;
    if (!targetKey) return;
    const evadeRoll = rollDiceWithRig(20);
    const uState = state.battle.unitStates[targetKey] || {
      dicePool: [],
      usedSkills: [],
    };
    uState.guarding = false;
    state.battle.unitStates[targetKey] = uState;
    hostLogAndBroadcast(
      `⚡ ${getUnitDisplayName(targetKey)} 대비 회피 판정 d20 = ${evadeRoll} (보유 주사위로 반격 가능)`
    );
    syncBattleStateToAll();
  });

  btnGmGiveDice.addEventListener("click", () => {
    if (!state.isHost || !state.battle.active) return;
    const targetKey = battleGmTarget.value;
    if (!targetKey) return;
    const stat = battleGmDiceStat.value || "any";
    const val = Math.max(1, Math.min(20, Number(battleGmDiceVal.value) || 6));
    const uState = state.battle.unitStates[targetKey] || {
      dicePool: [],
      usedSkills: [],
      skillUseCounts: {},
    };
    uState.dicePool = [
      ...(uState.dicePool || []),
      {
        id: `d-gm-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        stat,
        value: val,
      },
    ];
    state.battle.unitStates[targetKey] = uState;
    const statNames = { str: "힘", wis: "지력", agi: "민첩", any: "주사위" };
    hostLogAndBroadcast(
      `🎲 [GM 지급] ${getUnitDisplayName(targetKey)}에게 ${statNames[stat] || "주사위"} ${val} 주사위 1개를 지급했습니다.`
    );
    syncBattleStateToAll();
  });

  if (btnGmTempTurn) {
    btnGmTempTurn.addEventListener("click", () => {
      if (!state.isHost || !state.battle.active) return;
      const targetKey = battleGmTarget.value;
      const curActive = getActiveBattleKey();
      if (!targetKey || targetKey === curActive || isUnitIncapacitated(targetKey)) {
        return;
      }
      if (!Array.isArray(state.battle.tempTurnStack)) {
        state.battle.tempTurnStack = [];
      }
      state.battle.tempTurnStack.push({
        originalKey: curActive,
        originalPhase: state.battle.phase,
        originalIndex: state.battle.turnIndex,
        tempKey: targetKey,
      });
      state.battle.tempActiveKey = targetKey;
      const prevU = state.battle.unitStates[targetKey] || { dicePool: [] };
      state.battle.unitStates[targetKey] = {
        ...prevU,
        usedSkills: [],
        skillUseCounts: {},
        guarding: false,
        actionsUsed: 0,
      };
      hostLogAndBroadcast(
        `⏭ [GM 임시 턴] ${getUnitDisplayName(curActive)} → ${getUnitDisplayName(targetKey)}에게 임시로 턴을 넘겼습니다. (턴 종료 시 복귀)`
      );
      syncBattleStateToAll();
    });
  }

  if (btnGmAddToBattle) {
    btnGmAddToBattle.addEventListener("click", () => {
      if (!state.isHost || !state.battle.active) return;
      const rawVal = battleGmAddUnit?.value || "";
      const side = battleGmAddSide?.value === "ally" ? "ally" : "enemy";
      if (!rawVal) return;

      let baseKey = rawVal;
      if (rawVal.startsWith("preset:")) {
        const presetKey = rawVal.slice(7);
        const offset = (state.mapState.markers.length % 5) * 6;
        const marker = createEnemyPresetMarker(presetKey, 45 + offset, 45 + offset);
        if (!marker) return;
        baseKey = `enemy:${marker.id}`;
      }

      const addedKeys = [baseKey];
      if (baseKey.startsWith("enemy:")) {
        const markerId = baseKey.slice(6);
        const entry = getSheetEntryByKey(baseKey);
        const parts = entry?.marker?.enemySheet?.parts;
        if (Array.isArray(parts) && parts.length > 0) {
          parts.forEach((_, pIdx) => addedKeys.push(`part:${markerId}:${pIdx}`));
        }
      }

      const targetList = side === "ally" ? state.battle.allies : state.battle.enemies;
      const statNamesInit = { str: "힘", wis: "지력", agi: "민첩", any: "주사위" };
      let addedCount = 0;

      addedKeys.forEach((k) => {
        if (targetList.includes(k)) return;
        targetList.push(k);
        addedCount++;

        const uSheet = { ...getUnitSheet(k), shield: 0, powerBuff: 0 };
        saveUnitSheet(k, uSheet);

        const pool = isEnemyUnitKey(k) ? rollD6PoolForEnemy(k) : rollD6PoolForAlly(k);
        state.battle.unitStates[k] = {
          ...(state.battle.unitStates[k] || {}),
          dicePool: pool,
          usedSkills: [],
          skillUseCounts: {},
          guarding: false,
          retreated: false,
          actionsUsed: 0,
        };
        if (state.battle.phase === side && !state.battle.turnOrder.includes(k)) {
          state.battle.turnOrder.push(k);
        }
        const summary =
          pool.length > 0
            ? pool.map((d) => `${statNamesInit[d.stat] || "주사위"} ${d.value}`).join(", ")
            : "주사위 없음";
        hostLogAndBroadcast(
          `➕ [전투 합류] ${getUnitDisplayName(k)}이(가) ${side === "ally" ? "플레이어" : "적"} 진영에 합류! (초기 주사위: ${summary})`
        );
      });

      if (addedCount > 0) {
        syncMapToAll();
        syncRosterToAll();
        syncBattleStateToAll();
      }
    });
  }

  function populateBattleSetupModal() {
    clearError(battleSetupError);
    battlePickAllies.innerHTML = "";
    battlePickEnemies.innerHTML = "";

    state.slots.forEach((slot) => {
      const row = document.createElement("div");
      row.style.display = "flex";
      row.style.alignItems = "center";
      row.style.justifyContent = "space-between";
      row.style.gap = "8px";

      const lbl = document.createElement("label");
      lbl.className = "battle-pick-item";
      const cb = document.createElement("input");
      cb.type = "checkbox";
      cb.className = "battle-ally-cb";
      cb.value = `player:${slot.name}`;
      cb.checked = !isPlayerDead(slot) && !isPlayerSpectator(slot);
      const span = document.createElement("span");
      span.textContent = `${slot.name} (플레이어)`;
      lbl.appendChild(cb);
      lbl.appendChild(span);

      const stealthLbl = document.createElement("label");
      stealthLbl.className = "battle-pick-item";
      stealthLbl.style.fontSize = "0.76rem";
      stealthLbl.style.color = "var(--accent)";
      const stealthCb = document.createElement("input");
      stealthCb.type = "checkbox";
      stealthCb.className = "battle-stealth-cb";
      stealthCb.dataset.unitKey = `player:${slot.name}`;
      const stealthSpan = document.createElement("span");
      stealthSpan.textContent = "은신";
      stealthLbl.appendChild(stealthCb);
      stealthLbl.appendChild(stealthSpan);

      row.appendChild(lbl);
      row.appendChild(stealthLbl);
      battlePickAllies.appendChild(row);
    });

    state.npcs.forEach((npc) => {
      const lbl = document.createElement("label");
      lbl.className = "battle-pick-item";
      const cb = document.createElement("input");
      cb.type = "checkbox";
      cb.value = `npc:${npc.name}`;
      const span = document.createElement("span");
      span.textContent = `${npc.name} (NPC)`;
      lbl.appendChild(cb);
      lbl.appendChild(span);
      battlePickAllies.appendChild(lbl);
    });

    const enemyMarkers = state.mapState.markers.filter((m) => m.role === "enemy");
    enemyMarkers.forEach((m) => {
      const lbl = document.createElement("label");
      lbl.className = "battle-pick-item";
      const cb = document.createElement("input");
      cb.type = "checkbox";
      cb.value = `enemy:${m.id}`;
      cb.checked = true;
      const span = document.createElement("span");
      const sub = m.enemyType === "parasite" ? "기생체형" : "인간형";
      span.textContent = `${m.name} (적·${sub})`;
      lbl.appendChild(cb);
      lbl.appendChild(span);
      battlePickEnemies.appendChild(lbl);
    });

    state.npcs.forEach((npc) => {
      const lbl = document.createElement("label");
      lbl.className = "battle-pick-item";
      const cb = document.createElement("input");
      cb.type = "checkbox";
      cb.value = `npc:${npc.name}`;
      const span = document.createElement("span");
      span.textContent = `${npc.name} (NPC)`;
      lbl.appendChild(cb);
      lbl.appendChild(span);
      battlePickEnemies.appendChild(lbl);
    });

    if (battlePickAllies.childElementCount === 0) {
      battlePickAllies.innerHTML = `<span class="muted">선택 가능한 아군이 없습니다.</span>`;
    }
    if (battlePickEnemies.childElementCount === 0) {
      battlePickEnemies.innerHTML = `<span class="muted">맵에 적 마커나 NPC를 먼저 추가하세요.</span>`;
    }
  }

  btnOpenBattleMenu.addEventListener("click", () => {
    if (!state.isHost) return;
    populateBattleSetupModal();
    battleSetupModal.classList.remove("hidden");
  });

  btnCloseBattleModal.addEventListener("click", () => {
    battleSetupModal.classList.add("hidden");
  });

  battleSetupForm.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!state.isHost) return;
    clearError(battleSetupError);

    const allies = Array.from(
      battlePickAllies.querySelectorAll("input.battle-ally-cb:checked, input[type='checkbox']:not(.battle-stealth-cb):checked")
    ).map((cb) => cb.value);
    const stealthKeys = new Set(
      Array.from(
        battlePickAllies.querySelectorAll("input.battle-stealth-cb:checked")
      ).map((cb) => cb.dataset.unitKey)
    );
    const selectedEnemies = Array.from(
      battlePickEnemies.querySelectorAll("input:checked")
    ).map((cb) => cb.value);

    // [구조체/부위] 하위 부위(parts)가 있는 적은 별도 전투 개체(part:markerId:idx)로 확장
    const enemies = [];
    selectedEnemies.forEach((eKey) => {
      enemies.push(eKey);
      if (eKey.startsWith("enemy:")) {
        const markerId = eKey.slice(6);
        const entry = getSheetEntryByKey(eKey);
        const parts = entry?.marker?.enemySheet?.parts;
        if (Array.isArray(parts) && parts.length > 0) {
          parts.forEach((_, pIdx) => {
            enemies.push(`part:${markerId}:${pIdx}`);
          });
        }
      }
    });

    if (allies.length === 0 || enemies.length === 0) {
      showError(
        battleSetupError,
        "플레이어 진영과 적 진영에 각각 최소 1명 이상 선택해주세요."
      );
      return;
    }

    const rawUrl = battleBgmUrl.value.trim();
    const videoId = rawUrl ? parseYouTubeVideoId(rawUrl) : "";
    if (rawUrl && !videoId) {
      showError(
        battleSetupError,
        "올바른 유튜브 링크 또는 영상 ID를 입력해주세요."
      );
      return;
    }

    const startSec = parseTimeToSeconds(battleBgmStart.value);
    const endSec = parseTimeToSeconds(battleBgmEnd.value);
    if (endSec > 0 && endSec <= startSec) {
      showError(
        battleSetupError,
        "구간 루프 종료 시간은 시작 시간보다 커야 합니다."
      );
      return;
    }

    const firstPhase = battleAmbush.checked ? "enemy" : "ally";
    const fieldType = battleFieldType.value || "normal";
    const isBossBattle = Boolean(battleIsBoss.checked);
    const initUnitStates = {};
    stealthKeys.forEach((k) => {
      if (allies.includes(k)) {
        initUnitStates[k] = { stealth: true };
      }
    });
    state.battle = {
      active: true,
      round: 1,
      phase: firstPhase,
      fieldType,
      isBossBattle,
      colonyCoreDanger: state.colonyCoreDanger,
      turnOrder: [],
      turnIndex: 0,
      noEscape: battleNoEscape.checked,
      forceControl: false,
      allies,
      enemies,
      unitStates: initUnitStates,
      bgm: { videoId, startSec, endSec },
    };

    battleSetupModal.classList.add("hidden");
    if (videoId) {
      startBattleBgm(state.battle.bgm);
    }
    if (isBossBattle) {
      triggerBossIntro();
    }

    const fieldNames = {
      normal: "기본",
      rain: "비",
      bush: "수풀",
      fog: "안개",
      pcz: "P. C. Z (Parasite Colony Zone)",
    };
    hostLogAndBroadcast(
      firstPhase === "enemy"
        ? `전투가 시작되었습니다! [전장: ${fieldNames[fieldType]}] (적의 기습!)`
        : `전투가 시작되었습니다! [전장: ${fieldNames[fieldType]}]`
    );

    // 전투 시작 시 이전 전투에서 남은 방어도·힘 버프 초기화
    [...state.battle.allies, ...state.battle.enemies].forEach((unitKey) => {
      const uSheet = { ...getUnitSheet(unitKey), shield: 0, powerBuff: 0 };
      saveUnitSheet(unitKey, uSheet);
    });

    // [전투 시작] 패시브 처리 (예: 꿈틀거리는 동화자 '준비')
    state.battle.enemies.forEach((enemyKey) => {
      const sheet = { ...getUnitSheet(enemyKey) };
      const hasPrep = (sheet.passives || []).some((p) => p.name === "준비");
      if (hasPrep) {
        const d6 = Math.floor(Math.random() * 6) + 1;
        sheet.shield = (Number(sheet.shield) || 0) + d6;
        saveUnitSheet(enemyKey, sheet);
        hostLogAndBroadcast(
          `🛡 [준비] ${getUnitDisplayName(enemyKey)}: D6(${d6}) → 즉시 '몸 말기' 발동! (방어도 +${d6})`
        );
      }
    });

    // 전투 시작 시 플레이어·적 모두 스텟 5당(적은 행동력만큼) 초기 D6 주사위 굴림
    const statNamesInit = { str: "힘", wis: "지력", agi: "민첩", any: "주사위" };
    state.battle.allies.forEach((key) => {
      const pool = rollD6PoolForAlly(key);
      const prev = state.battle.unitStates[key] || {};
      state.battle.unitStates[key] = {
        ...prev,
        dicePool: pool,
        usedSkills: [],
        skillUseCounts: {},
        guarding: false,
        actionsUsed: 0,
      };
      const summary =
        pool.length > 0
          ? pool.map((d) => `${statNamesInit[d.stat] || "주사위"} ${d.value}`).join(", ")
          : "주사위 없음";
      hostLogAndBroadcast(`[전투 시작] ${getUnitDisplayName(key)} 초기 주사위: ${summary}`);
    });
    state.battle.enemies.forEach((key) => {
      const pool = rollD6PoolForEnemy(key);
      const prev = state.battle.unitStates[key] || {};
      state.battle.unitStates[key] = {
        ...prev,
        dicePool: pool,
        usedSkills: [],
        skillUseCounts: {},
        guarding: false,
        actionsUsed: 0,
      };
      const summary =
        pool.length > 0 ? pool.map((d) => d.value).join(", ") : "주사위 없음";
      hostLogAndBroadcast(`[전투 시작] ${getUnitDisplayName(key)} 행동력(${pool.length}) 초기 주사위: ${summary}`);
    });

    startBattlePhase(firstPhase);
    broadcast({ type: "battle-start", battle: state.battle });
  });

  btnEndBattle.addEventListener("click", () => {
    if (!state.isHost || !state.battle.active) return;

    // 1. 전투 불능(HP 0, 감염도 < 3) 플레이어 체력 1로 부활
    state.battle.allies.forEach((key) => {
      if (!key.startsWith("player:")) return;
      const slot = state.slots.find((s) => `player:${s.name}` === key);
      if (!slot) return;
      if (Number(slot.sheet.hp) <= 0 && Number(slot.sheet.infection) < 3) {
        slot.sheet.hp = 1;
        hostLogAndBroadcast(`✚ ${slot.name}이(가) 체력 1로 되살아났습니다.`);
      }
    });

    // 2. 처치된 적 경험치 계산 & 생존 플레이어 분배 (구조체 부위는 본체 1체로만 합산 계산)
    let totalExp = 0;
    state.battle.enemies.forEach((key) => {
      if (key.startsWith("part:")) return;
      const sheet = getUnitSheet(key);
      if (Number(sheet.hp) <= 0) {
        totalExp += ENEMY_EXP_TABLE[sheet.enemyCategory] || 1;
      }
    });

    const survivingPlayers = state.battle.allies
      .filter((k) => k.startsWith("player:") && !isUnitIncapacitated(k))
      .map((k) => state.slots.find((s) => `player:${s.name}` === k))
      .filter(Boolean);

    if (totalExp > 0 && survivingPlayers.length > 0) {
      const eachExp = Math.max(1, Math.floor(totalExp / survivingPlayers.length));
      hostLogAndBroadcast(`🏆 처치 보상 총 경험치 ${totalExp} → 생존자 ${survivingPlayers.length}명에게 각 ${eachExp} 지급!`);
      survivingPlayers.forEach((slot) => awardExpAndCheckLevelUp(slot, eachExp));
    }

    // 전투 종료 시 잔여 방어도·힘 버프 초기화
    [...(state.battle.allies || []), ...(state.battle.enemies || [])].forEach((unitKey) => {
      const uSheet = getUnitSheet(unitKey);
      if (Number(uSheet.shield) > 0 || Number(uSheet.powerBuff) > 0) {
        saveUnitSheet(unitKey, { ...uSheet, shield: 0, powerBuff: 0 });
      }
    });

    state.battle.active = false;
    stopBattleBgm();
    if (state.ambientBgm?.videoId) {
      startBattleBgm(state.ambientBgm);
    }
    renderBattleArena();
    syncRosterToAll();
    broadcast({ type: "battle-end" });
    hostLogAndBroadcast("전투가 종료되어 전술 맵으로 복귀했습니다.");
  });

  // Full Session Export & Import (.json)
  function buildSessionPayload() {
    return {
      version: 1,
      exportedAt: new Date().toISOString(),
      gmName: state.gmName,
      slowModeSeconds: state.slowModeSeconds,
      slots: state.slots.map(({ name, spectator, sheet }) => ({
        name,
        spectator: Boolean(spectator),
        sheet,
      })),
      npcs: state.npcs,
      mapState: state.mapState,
      savedMaps: state.savedMaps,
      logHistory: state.logHistory,
    };
  }

  function applyRestoredSession(session) {
    if (!session || typeof session !== "object") return;
    if (session.gmName) state.gmName = String(session.gmName);
    state.slowModeSeconds = Number(session.slowModeSeconds) || 0;
    if (state.isHost) slowmodeInput.value = state.slowModeSeconds;
    updateSlowmodeBadge();

    if (Array.isArray(session.slots)) {
      if (state.isHost) {
        const prevConnected = new Map(
          state.slots.map((s) => [s.name, { connected: s.connected, peerId: s.peerId }])
        );
        state.slots = session.slots.map((s) => {
          const prev = prevConnected.get(s.name);
          return {
            name: String(s.name),
            connected: prev ? prev.connected : false,
            peerId: prev ? prev.peerId : null,
            spectator: Boolean(s.spectator),
            sheet: { ...createDefaultSheet(), ...(s.sheet || {}) },
          };
        });
      } else {
        state.slots = session.slots.map((s) => ({
          name: String(s.name),
          connected: Boolean(s.connected),
          spectator: Boolean(s.spectator),
          sheet: { ...createDefaultSheet(), ...(s.sheet || {}) },
        }));
      }
    }

    if (Array.isArray(session.npcs)) {
      state.npcs = session.npcs;
    }
    if (session.mapState && typeof session.mapState === "object") {
      state.mapState = {
        imageData: session.mapState.imageData || "",
        scale: Number(session.mapState.scale) || 100,
        isometric: Boolean(session.mapState.isometric),
        hiddenForPlayers: Boolean(session.mapState.hiddenForPlayers),
        uncertainty: Boolean(session.mapState.uncertainty),
        uncertaintyRadius: Number(session.mapState.uncertaintyRadius) || 20,
        markers: Array.isArray(session.mapState.markers)
          ? session.mapState.markers
          : [],
      };
    }
    if (Array.isArray(session.savedMaps)) {
      state.savedMaps = session.savedMaps;
      if (state.isHost) renderSavedMapsSelect();
    }

    sessionLog.innerHTML = "";
    state.logHistory = [];
    if (Array.isArray(session.logHistory)) {
      session.logHistory.forEach((entry) => appendLog({ ...entry, skipScroll: true }));
    }
    appendLog({ kind: "system", text: "저장된 세션 전체를 불러왔습니다." });

    if (state.isHost) renderNpcControls();
    renderRoster();
    renderCharacterSheet();
    renderMap();
    updateDeadStateUI();
  }

  btnExportSession.addEventListener("click", () => {
    if (!state.isHost) return;
    const payload = buildSessionPayload();
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: "application/json;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    const stamp = new Date().toISOString().slice(0, 16).replace(/[:T]/g, "-");
    a.href = url;
    a.download = `trpg-session-${state.roomId || "backup"}-${stamp}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  });

  btnImportSession.addEventListener("click", () => {
    if (!state.isHost) return;
    importSessionFile.value = "";
    importSessionFile.click();
  });

  importSessionFile.addEventListener("change", async (e) => {
    if (!state.isHost) return;
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const parsed = JSON.parse(await file.text());
      applyRestoredSession(parsed);
      const clientSession = { ...buildSessionPayload(), savedMaps: [] };
      broadcast({ type: "session-restore", session: clientSession });
    } catch {
      appendLog({
        kind: "system",
        text: "세션 파일을 불러오는 중 오류가 발생했습니다. 올바른 JSON 백업 파일인지 확인하세요.",
      });
    }
  });

  // === Room Actions (Chat, Typing Indicator, Chat Image, Dice, Log Export/Import, Copy, Leave) ===
  const typingUsers = new Map();
  let myTypingTimer = null;
  let myTypingActive = false;
  let lastTypingSentAt = 0;

  function renderTypingIndicator() {
    if (!typingIndicator) return;
    const names = Array.from(typingUsers.keys()).filter(Boolean);
    if (names.length === 0) {
      typingIndicator.textContent = "";
      typingIndicator.classList.add("hidden");
    } else {
      typingIndicator.textContent = `✎ ${names.join(", ")} 님이 입력 중...`;
      typingIndicator.classList.remove("hidden");
    }
  }

  function setUserTyping(name, isTyping) {
    const clean = String(name || "").trim();
    if (!clean) return;
    const prevTimer = typingUsers.get(clean);
    if (prevTimer) clearTimeout(prevTimer);
    if (isTyping) {
      const tid = setTimeout(() => {
        typingUsers.delete(clean);
        renderTypingIndicator();
      }, 3200);
      typingUsers.set(clean, tid);
    } else {
      typingUsers.delete(clean);
    }
    renderTypingIndicator();
  }

  function sendTypingStatus(isTyping) {
    if (state.isHost) {
      const sender = getActiveGmSpeaker().sender;
      setUserTyping(sender, isTyping);
      broadcast({ type: "typing", sender, isTyping });
    } else if (state.hostConn && state.hostConn.open) {
      state.hostConn.send({ type: "typing", isTyping });
    }
  }

  chatInput.addEventListener("input", () => {
    const hasText = chatInput.value.trim().length > 0;
    if (myTypingTimer) {
      clearTimeout(myTypingTimer);
      myTypingTimer = null;
    }
    if (!hasText) {
      if (myTypingActive) {
        myTypingActive = false;
        sendTypingStatus(false);
      }
      return;
    }
    myTypingTimer = setTimeout(() => {
      myTypingActive = false;
      sendTypingStatus(false);
    }, 3000);
    const now = Date.now();
    if (!myTypingActive || now - lastTypingSentAt > 1200) {
      myTypingActive = true;
      lastTypingSentAt = now;
      sendTypingStatus(true);
    }
  });

  chatForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const text = chatInput.value.trim();
    if (!text) return;
    if (!checkPlayerSlowmode()) return;
    chatInput.value = "";
    if (myTypingTimer) {
      clearTimeout(myTypingTimer);
      myTypingTimer = null;
    }
    if (myTypingActive) {
      myTypingActive = false;
      sendTypingStatus(false);
    }

    if (state.isHost) {
      const { sender, isGm, isNpc, npcColor } = getActiveGmSpeaker();
      const msgId = `msg-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      const packet = { type: "chat", id: msgId, sender, isGm, isNpc, npcColor, text };
      appendLog({ id: msgId, kind: "chat", sender, isGm, isNpc, npcColor, text });
      broadcast(packet);
    } else if (state.hostConn && state.hostConn.open) {
      state.hostConn.send({ type: "chat", text });
    }
  });

  btnChatImage.addEventListener("click", () => {
    chatImageFile.value = "";
    chatImageFile.click();
  });

  chatImageFile.addEventListener("change", async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!checkPlayerSlowmode()) return;

    const imageData = await compressImageFile(file, 900, "image/jpeg", 0.8);
    const caption = chatInput.value.trim();
    chatInput.value = "";

    if (state.isHost) {
      const { sender, isGm, isNpc, npcColor } = getActiveGmSpeaker();
      const msgId = `msg-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      const packet = {
        type: "chat-image",
        id: msgId,
        sender,
        isGm,
        isNpc,
        npcColor,
        text: caption,
        imageData,
      };
      appendLog({
        id: msgId,
        kind: "image",
        sender,
        isGm,
        isNpc,
        npcColor,
        text: caption,
        imageData,
      });
      broadcast(packet);
    } else if (state.hostConn && state.hostConn.open) {
      state.hostConn.send({ type: "chat-image", text: caption, imageData });
    }
  });

  document.querySelectorAll(".dice-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (isMyCharacterDead() || isMyCharacterSpectator()) return;
      if (!checkPlayerSlowmode()) return;
      const sides = Number(btn.dataset.sides) || 20;
      if (state.isHost) {
        const { sender, isGm, isNpc, npcColor } = getActiveGmSpeaker();
        const result = rollDiceWithRig(sides);
        const text = `d${sides} 주사위 굴림 → ${result}`;
        const packet = { type: "dice", sender, isGm, isNpc, npcColor, text };
        appendLog({ kind: "dice", sender, isGm, isNpc, npcColor, text });
        broadcast(packet);
      } else if (state.hostConn && state.hostConn.open) {
        state.hostConn.send({ type: "dice", sides });
      }
    });
  });

  function formatLogLine(entry) {
    if (entry.kind === "system") {
      return `[${entry.time}] [SYSTEM] ${entry.text}`;
    }
    const roleTag = entry.isGm
      ? "[GM] "
      : entry.isNpc
      ? `[NPC:${sanitizeHexColor(entry.npcColor)}] `
      : "";
    if (entry.kind === "dice") {
      return `[${entry.time}] [DICE] ${roleTag}${entry.sender}: ${entry.text}`;
    }
    if (entry.kind === "image") {
      return `[${entry.time}] ${roleTag}${entry.sender}: [이미지]${entry.text ? ` ${entry.text}` : ""}`;
    }
    return `[${entry.time}] ${roleTag}${entry.sender}: ${entry.text}`;
  }

  function extractRoleTag(str) {
    if (str.startsWith("[GM] ")) {
      return { isGm: true, isNpc: false, npcColor: "", clean: str.slice(5) };
    }
    const npcColorMatch = str.match(/^\[NPC:(#[0-9a-fA-F]{6})\]\s+/);
    if (npcColorMatch) {
      return {
        isGm: false,
        isNpc: true,
        npcColor: npcColorMatch[1],
        clean: str.slice(npcColorMatch[0].length),
      };
    }
    if (str.startsWith("[NPC] ")) {
      return { isGm: false, isNpc: true, npcColor: "", clean: str.slice(6) };
    }
    return { isGm: false, isNpc: false, npcColor: "", clean: str };
  }

  function parseLogLine(line) {
    const trimmed = line.trim();
    if (!trimmed) return null;

    const match = trimmed.match(/^\[(\d{2}:\d{2})\]\s+(.*)$/);
    const time = match ? match[1] : formatTime();
    const body = match ? match[2] : trimmed;

    if (body.startsWith("[SYSTEM] ")) {
      return { time, kind: "system", text: body.slice(9) };
    }

    if (body.startsWith("[DICE] ")) {
      const rest = body.slice(7);
      const { isGm, isNpc, npcColor, clean } = extractRoleTag(rest);
      const sep = clean.indexOf(": ");
      if (sep !== -1) {
        return {
          time,
          kind: "dice",
          sender: clean.slice(0, sep),
          isGm,
          isNpc,
          npcColor,
          text: clean.slice(sep + 2),
        };
      }
      return { time, kind: "system", text: rest };
    }

    const { isGm, isNpc, npcColor, clean } = extractRoleTag(body);
    const sep = clean.indexOf(": ");
    if (sep !== -1) {
      return {
        time,
        kind: "chat",
        sender: clean.slice(0, sep),
        isGm,
        isNpc,
        npcColor,
        text: clean.slice(sep + 2),
      };
    }

    return { time, kind: "system", text: body };
  }

  btnExportLog.addEventListener("click", () => {
    const content = state.logHistory.map(formatLogLine).join("\n");
    const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    const stamp = new Date().toISOString().slice(0, 16).replace(/[:T]/g, "-");
    a.href = url;
    a.download = `trpg-log-${state.roomId || "session"}-${stamp}.txt`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  });

  btnImportLog.addEventListener("click", () => {
    if (!state.isHost) return;
    importLogFile.value = "";
    importLogFile.click();
  });

  importLogFile.addEventListener("change", async (e) => {
    if (!state.isHost) return;
    const file = e.target.files?.[0];
    if (!file) return;
    const rawText = await file.text();
    const entries = rawText
      .split(/\r?\n/)
      .map(parseLogLine)
      .filter(Boolean);

    if (entries.length === 0) return;

    appendLog({ kind: "system", text: "--- 불러온 세션 로그 ---" });
    entries.forEach((entry) => appendLog(entry));
    appendLog({ kind: "system", text: "--- 불러온 로그 끝 ---" });

    if (state.isHost) {
      broadcast({ type: "log-import", entries });
    }
  });

  function showCopyFeedback(msg) {
    copyFeedback.textContent = msg;
    setTimeout(() => {
      if (copyFeedback.textContent === msg) copyFeedback.textContent = "";
    }, 2200);
  }

  btnCopyCode.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(state.roomId);
      showCopyFeedback("방 코드가 복사되었습니다.");
    } catch {
      showCopyFeedback("복사에 실패했습니다.");
    }
  });

  btnCopyLink.addEventListener("click", async () => {
    const baseUrl = window.location.href.split("?")[0];
    const inviteUrl = `${baseUrl}?room=${encodeURIComponent(state.roomId)}`;
    try {
      await navigator.clipboard.writeText(inviteUrl);
      showCopyFeedback("초대 링크가 복사되었습니다.");
    } catch {
      showCopyFeedback("복사에 실패했습니다.");
    }
  });

  function cleanupPeer() {
    if (state.peer) {
      state.peer.destroy();
      state.peer = null;
    }
    state.hostConn = null;
    state.connections.clear();
  }

  function leaveRoom() {
    cleanupPeer();
    stopOmenEffect();
    stopBattleBgm();
    resetBossIntro();
    battleSetupModal.classList.add("hidden");
    state.battle = {
      active: false,
      allies: [],
      enemies: [],
      bgm: { videoId: "", startSec: 0, endSec: 0 },
    };
    state.isHost = false;
    state.roomId = "";
    state.slots = [];
    state.npcs = [];
    state.logHistory = [];
    state.slowModeSeconds = 0;
    state.lastPlayerActionAt = 0;
    updateSlowmodeBadge();
    state.mapState = { imageData: "", scale: 100, isometric: false, markers: [] };
    state.mapView = { panX: 0, panY: 0, rotation: 0, zoom: 1 };
    state.selectedMarkerId = null;
    state.pendingMarkerImage = "";
    closeMarkerContextMenu();
    closeMarkerInspectMenu();
    viewRoom.classList.remove("active");
    viewHome.classList.add("active");
    setBadge("idle", "오프라인");
  }

  btnLeaveRoom.addEventListener("click", leaveRoom);

  // === Init ===
  renderSlotInputs(playerCountInput.value);

  const params = new URLSearchParams(window.location.search);
  const roomFromUrl = params.get("room");
  if (roomFromUrl) {
    joinRoomIdInput.value = roomFromUrl.trim().toUpperCase();
    switchTab("join");
  }
})();
