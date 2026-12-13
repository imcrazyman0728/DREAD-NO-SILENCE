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
  const slowmodeBadge = document.getElementById("slowmode-badge");
  const deadStatusBadge = document.getElementById("dead-status-badge");
  const btnTriggerOmen = document.getElementById("btn-trigger-omen");
  const omenBanner = document.getElementById("omen-banner");
  const btnTriggerBoss = document.getElementById("btn-trigger-boss");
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
  const passiveAddForm = document.getElementById("passive-add-form");
  const passiveNameInput = document.getElementById("passive-name-input");
  const passiveDescInput = document.getElementById("passive-desc-input");
  const btnAddPassive = document.getElementById("btn-add-passive");
  const passiveListEl = document.getElementById("passive-list");
  const skillAddForm = document.getElementById("skill-add-form");
  const skillNameInput = document.getElementById("skill-name-input");
  const skillDescInput = document.getElementById("skill-desc-input");
  const btnAddSkill = document.getElementById("btn-add-skill");
  const skillListEl = document.getElementById("skill-list");
  const sheetSectionInfo = document.getElementById("sheet-section-info");
  const sheetSectionStats = document.getElementById("sheet-section-stats");
  const sheetSectionSan = document.getElementById("sheet-section-san");
  const sheetInputs = Array.from(document.querySelectorAll("[data-sheet-field]"));

  const mapReadonlyBadge = document.getElementById("map-readonly-badge");
  const mapGmTopActions = document.getElementById("map-gm-top-actions");
  const btnUploadMap = document.getElementById("btn-upload-map");
  const mapImageFile = document.getElementById("map-image-file");
  const btnClearMap = document.getElementById("btn-clear-map");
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

  const markerInspectMenu = document.getElementById("marker-inspect-menu");
  const inspectMenuTitle = document.getElementById("inspect-menu-title");
  const inspectBtnSheet = document.getElementById("inspect-btn-sheet");
  const inspectBtnPassives = document.getElementById("inspect-btn-passives");
  const inspectBtnSkills = document.getElementById("inspect-btn-skills");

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
      markers: [],
    },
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
  };

  function createDefaultSheet() {
    return {
      gender: "",
      job: "",
      birthAndAge: "",
      personality: "",
      str: 10,
      wis: 10,
      agi: 10,
      hp: 20,
      maxHp: 20,
      san: 20,
      maxSan: 20,
      passives: [],
      skills: [],
    };
  }

  function sanitizeSheetPatch(patch) {
    const clean = {};
    if (!patch || typeof patch !== "object") return clean;
    const textFields = ["gender", "job", "birthAndAge", "personality"];
    const numFields = ["str", "wis", "agi", "hp", "maxHp", "san", "maxSan"];

    textFields.forEach((key) => {
      if (key in patch) clean[key] = String(patch[key] ?? "").slice(0, 80);
    });
    numFields.forEach((key) => {
      if (key in patch) {
        const num = Number(patch[key]);
        clean[key] = Number.isFinite(num) ? Math.trunc(num) : 0;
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
    return Number(slot?.sheet?.hp) <= 0;
  }

  function isMyCharacterDead() {
    if (state.isHost) return false;
    const mySlot = state.slots.find((s) => s.name === state.myName);
    return isPlayerDead(mySlot);
  }

  function updateDeadStateUI() {
    const dead = isMyCharacterDead();
    deadStatusBadge.classList.toggle("hidden", !dead);
    document.querySelectorAll(".dice-btn").forEach((btn) => {
      btn.disabled = dead;
    });
  }

  function appendLog({
    kind = "chat",
    sender = "",
    isGm = false,
    isNpc = false,
    isDead = false,
    npcColor = "",
    text = "",
    imageData = "",
    time = formatTime(),
  }) {
    const resolvedNpcColor = isNpc ? sanitizeHexColor(npcColor) : "";
    state.logHistory.push({
      time,
      kind,
      sender,
      isGm,
      isNpc,
      isDead: Boolean(isDead),
      npcColor: resolvedNpcColor,
      text,
      imageData: imageData || "",
    });

    const row = document.createElement("div");
    row.className = `log-entry${isDead ? " is-dead" : ""}`;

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
        msgSpan.textContent = text;
        if (resolvedNpcColor) msgSpan.style.color = resolvedNpcColor;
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

    sessionLog.appendChild(row);
    sessionLog.scrollTop = sessionLog.scrollHeight;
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
    renderMap();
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
    selectedMarkerName.textContent = `선택됨: ${marker.name} (${roleLabel})`;
    selectedMarkerSize.value = marker.size;
    selectedMarkerSizeVal.textContent = `${marker.size}px`;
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

  function renderMap() {
    const { imageData, scale, markers } = state.mapState;
    const clampedScale = Math.max(50, Math.min(180, Number(scale) || 100));
    mapStage.style.width = `${clampedScale}%`;
    mapScaleInput.value = clampedScale;
    mapScaleValue.textContent = `${clampedScale}%`;
    applyMapViewTransform();

    if (imageData) {
      mapImage.src = imageData;
      mapImage.classList.remove("hidden");
      mapPlaceholder.classList.add("hidden");
    } else {
      mapImage.removeAttribute("src");
      mapImage.classList.add("hidden");
      mapPlaceholder.classList.remove("hidden");
    }

    mapMarkersLayer.innerHTML = "";
    markers.forEach((marker) => {
      const el = document.createElement("div");
      const parasiteClass =
        marker.role === "enemy" && marker.enemyType === "parasite"
          ? " role-enemy-parasite"
          : "";
      el.className = `map-marker role-${marker.role}${parasiteClass}${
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

      if (marker.imageData) {
        const img = document.createElement("img");
        img.src = marker.imageData;
        img.alt = marker.name;
        token.appendChild(img);
      } else {
        token.textContent = marker.name.slice(0, 2);
      }

      const label = document.createElement("span");
      label.className = "map-marker-label";
      label.textContent = marker.linkedTarget
        ? `${marker.name} (${marker.linkedTarget})`
        : marker.name;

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
    const isParasite = target?.kind === "enemy-parasite";
    const isEnemy =
      target?.kind === "enemy-humanoid" || target?.kind === "enemy-parasite";
    const sheet =
      target?.marker?.enemySheet ||
      target?.entity?.sheet ||
      createDefaultSheet();
    const canEdit = state.isHost;

    sheetPlayerSelect.style.color = isEnemy ? "#ff7b77" : "";
    sheetSectionInfo.classList.toggle("hidden", isParasite);
    sheetSectionStats.classList.toggle("hidden", isParasite);
    sheetSectionSan.classList.toggle("hidden", isParasite);

    sheetReadonlyBadge.classList.toggle("hidden", canEdit);
    passiveAddForm.classList.toggle("hidden", !canEdit);
    skillAddForm.classList.toggle("hidden", !canEdit);

    sheetInputs.forEach((inp) => {
      const field = inp.dataset.sheetField;
      inp.disabled = !canEdit;
      if (document.activeElement !== inp) {
        inp.value = sheet[field] ?? "";
      }
    });

    renderTraitList("passives", sheet.passives || [], passiveListEl, canEdit);
    renderTraitList("skills", sheet.skills || [], skillListEl, canEdit);
    updateSheetTabUI();
  }

  function updateSheetTabUI() {
    const tab = state.activeSheetTab || "stats";
    sheetTabBtns.forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.sheetTab === tab);
    });
    sheetPanelStats.classList.toggle("hidden", tab !== "stats");
    sheetPanelPassives.classList.toggle("hidden", tab !== "passives");
    sheetPanelSkills.classList.toggle("hidden", tab !== "skills");
  }

  function setSheetTab(tab) {
    state.activeSheetTab = ["stats", "passives", "skills"].includes(tab)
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
      nameDiv.textContent = item.name;
      const descDiv = document.createElement("div");
      descDiv.className = "trait-item-desc";
      descDiv.textContent = item.desc || "-";
      info.appendChild(nameDiv);
      info.appendChild(descDiv);
      li.appendChild(info);

      if (canEdit) {
        const delBtn = document.createElement("button");
        delBtn.type = "button";
        delBtn.className = "btn btn-danger kick-btn";
        delBtn.textContent = "삭제";
        delBtn.addEventListener("click", () => removeTrait(kind, idx));
        li.appendChild(delBtn);
      }

      listEl.appendChild(li);
    });
  }

  function addTrait(kind, nameInput, descInput) {
    if (!state.isHost) return;
    const name = nameInput.value.trim();
    const desc = descInput.value.trim();
    if (!name) return;

    const target = getSheetEntryByKey(state.selectedSheetKey);
    if (!target) return;

    const currentSheet =
      target.marker?.enemySheet ||
      target.entity?.sheet ||
      createDefaultSheet();
    const list = Array.isArray(currentSheet[kind])
      ? [...currentSheet[kind]]
      : [];
    list.push({ name, desc });

    if (target.marker) {
      target.marker.enemySheet = { ...currentSheet, [kind]: list };
      syncMapToAll();
      renderCharacterSheet();
    } else {
      target.entity.sheet = { ...currentSheet, [kind]: list };
      syncRosterToAll();
    }

    nameInput.value = "";
    descInput.value = "";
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

  btnAddPassive.addEventListener("click", () =>
    addTrait("passives", passiveNameInput, passiveDescInput)
  );
  btnAddSkill.addEventListener("click", () =>
    addTrait("skills", skillNameInput, skillDescInput)
  );

  sheetPlayerSelect.addEventListener("change", () => {
    state.selectedSheetKey = sheetPlayerSelect.value;
    renderCharacterSheet();
  });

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
      if (target.marker) {
        target.marker.enemySheet = {
          ...(target.marker.enemySheet || createDefaultSheet()),
          ...patch,
        };
        syncMapToAll();
      } else {
        const prevDead =
          target.kind === "player" && isPlayerDead(target.entity);
        target.entity.sheet = {
          ...(target.entity.sheet || createDefaultSheet()),
          ...patch,
        };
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
      const li = document.createElement("li");
      li.className = `roster-item${dead ? " is-dead" : ""}`;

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
  function broadcast(payload, excludePeerId = null) {
    state.connections.forEach((conn, peerId) => {
      if (peerId !== excludePeerId && conn.open) {
        conn.send(payload);
      }
    });
  }

  function syncRosterToAll() {
    renderRoster();
    renderCharacterSheet();
    updateDeadStateUI();
    const publicSlots = state.slots.map(({ name, connected, sheet }) => ({
      name,
      connected,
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

    conn.on("data", (data) => {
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

        conn.send({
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

      if (data.type === "chat") {
        const text = String(data.text || "").trim();
        if (!text) return;
        const dead = isPlayerDead(authenticatedSlot);
        const packet = {
          type: "chat",
          sender: authenticatedSlot.name,
          isGm: false,
          isDead: dead,
          text,
        };
        appendLog({
          kind: "chat",
          sender: packet.sender,
          isGm: false,
          isDead: dead,
          text,
        });
        broadcast(packet);
      } else if (data.type === "chat-image") {
        const imageData = String(data.imageData || "");
        if (!imageData.startsWith("data:image/")) return;
        const text = String(data.text || "").trim();
        const dead = isPlayerDead(authenticatedSlot);
        const packet = {
          type: "chat-image",
          sender: authenticatedSlot.name,
          isGm: false,
          isNpc: false,
          isDead: dead,
          text,
          imageData,
        };
        appendLog({
          kind: "image",
          sender: packet.sender,
          isGm: false,
          isDead: dead,
          text,
          imageData,
        });
        broadcast(packet);
      } else if (data.type === "dice") {
        if (isPlayerDead(authenticatedSlot)) {
          conn.send({
            type: "system",
            text: "사망 상태에서는 주사위를 굴릴 수 없습니다.",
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
    });

    const handleDisconnect = () => {
      if (!authenticatedSlot) return;
      if (authenticatedSlot.peerId === conn.peer) {
        authenticatedSlot.connected = false;
        authenticatedSlot.peerId = null;
        state.connections.delete(conn.peer);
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

    const peer = new Peer(roomId, { debug: 1 });
    state.peer = peer;

    peer.on("open", () => {
      btnStartHost.disabled = false;
      setBadge("online", "호스팅 중");
      enterRoomView();
      renderRoster();
      appendLog({
        kind: "system",
        text: `세션이 열렸습니다. 방 코드(${roomId}) 또는 초대 링크를 플레이어에게 공유하세요.`,
      });
    });

    peer.on("connection", handleHostIncomingConnection);

    peer.on("error", (err) => {
      btnStartHost.disabled = false;
      setBadge("error", "연결 오류");
      showError(hostErrorEl, `호스팅 오류: ${err.message || err.type}`);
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

    const peer = new Peer(undefined, { debug: 1 });
    state.peer = peer;
    state.isHost = false;

    peer.on("open", () => {
      const conn = peer.connect(roomId, { reliable: true });
      state.hostConn = conn;

      conn.on("open", () => {
        conn.send({ type: "join-request", name: playerName });
      });

      conn.on("data", (data) => {
        if (!data || typeof data !== "object") return;

        if (data.type === "join-accepted") {
          btnJoinRoom.disabled = false;
          state.roomId = data.roomId;
          state.gmName = data.gmName;
          state.myName = data.assignedName;
          state.slots = data.slots;
          if (Array.isArray(data.npcs)) state.npcs = data.npcs;
          if (data.mapState) state.mapState = data.mapState;
          state.slowModeSeconds = Number(data.slowModeSeconds) || 0;
          setBadge("online", "접속됨");
          enterRoomView();
          renderRoster();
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
        } else if (data.type === "map-sync") {
          if (data.mapState) {
            state.mapState = data.mapState;
            renderMap();
            renderCharacterSheet();
          }
        } else if (data.type === "system") {
          appendLog({ kind: "system", text: data.text });
        } else if (data.type === "chat") {
          appendLog({
            kind: "chat",
            sender: data.sender,
            isGm: data.isGm,
            isNpc: data.isNpc,
            isDead: Boolean(data.isDead),
            npcColor: data.npcColor,
            text: data.text,
          });
        } else if (data.type === "chat-image") {
          appendLog({
            kind: "image",
            sender: data.sender,
            isGm: data.isGm,
            isNpc: data.isNpc,
            isDead: Boolean(data.isDead),
            npcColor: data.npcColor,
            text: data.text,
            imageData: data.imageData,
          });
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
        } else if (data.type === "session-restore") {
          applyRestoredSession(data.session);
        } else if (data.type === "log-import") {
          if (Array.isArray(data.entries)) {
            appendLog({ kind: "system", text: "--- 불러온 세션 로그 ---" });
            data.entries.forEach((entry) => appendLog(entry));
            appendLog({ kind: "system", text: "--- 불러온 로그 끝 ---" });
          }
        } else if (data.type === "kicked") {
          alert(data.reason || "세션에서 퇴장되었습니다.");
          leaveRoom();
        }
      });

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

  // YouTube IFrame Player for Omen Effect
  let ytPlayer = null;
  let omenFadeStartTimer = null;
  let omenFadeInterval = null;
  let omenHideTimer = null;

  function initYouTubeOmenPlayer() {
    if (ytPlayer || !window.YT || !window.YT.Player) return;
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

  // Full Session Export & Import (.json)
  function buildSessionPayload() {
    return {
      version: 1,
      exportedAt: new Date().toISOString(),
      gmName: state.gmName,
      slowModeSeconds: state.slowModeSeconds,
      slots: state.slots.map(({ name, sheet }) => ({ name, sheet })),
      npcs: state.npcs,
      mapState: state.mapState,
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
            sheet: { ...createDefaultSheet(), ...(s.sheet || {}) },
          };
        });
      } else {
        state.slots = session.slots.map((s) => ({
          name: String(s.name),
          connected: Boolean(s.connected),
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
        markers: Array.isArray(session.mapState.markers)
          ? session.mapState.markers
          : [],
      };
    }

    sessionLog.innerHTML = "";
    state.logHistory = [];
    if (Array.isArray(session.logHistory)) {
      session.logHistory.forEach((entry) => appendLog(entry));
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
      broadcast({ type: "session-restore", session: buildSessionPayload() });
    } catch {
      appendLog({
        kind: "system",
        text: "세션 파일을 불러오는 중 오류가 발생했습니다. 올바른 JSON 백업 파일인지 확인하세요.",
      });
    }
  });

  // === Room Actions (Chat, Chat Image, Dice, Log Export/Import, Copy, Leave) ===
  chatForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const text = chatInput.value.trim();
    if (!text) return;
    if (!checkPlayerSlowmode()) return;
    chatInput.value = "";

    if (state.isHost) {
      const { sender, isGm, isNpc, npcColor } = getActiveGmSpeaker();
      const packet = { type: "chat", sender, isGm, isNpc, npcColor, text };
      appendLog({ kind: "chat", sender, isGm, isNpc, npcColor, text });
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
      const packet = {
        type: "chat-image",
        sender,
        isGm,
        isNpc,
        npcColor,
        text: caption,
        imageData,
      };
      appendLog({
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
      if (isMyCharacterDead()) return;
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
    resetBossIntro();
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
