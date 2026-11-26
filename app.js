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
  const displayMyRole = document.getElementById("display-my-role");
  const btnLeaveRoom = document.getElementById("btn-leave-room");

  const gmControls = document.getElementById("gm-controls");
  const riggedDiceInput = document.getElementById("rigged-dice-input");
  const npcColorInput = document.getElementById("npc-color-input");
  const npcNameInput = document.getElementById("npc-name-input");
  const btnAddNpc = document.getElementById("btn-add-npc");
  const npcListEl = document.getElementById("npc-list");
  const speakerSelect = document.getElementById("speaker-select");

  const btnExportLog = document.getElementById("btn-export-log");
  const btnImportLog = document.getElementById("btn-import-log");
  const importLogFile = document.getElementById("import-log-file");

  const sheetPlayerSelect = document.getElementById("sheet-player-select");
  const sheetReadonlyBadge = document.getElementById("sheet-readonly-badge");
  const btnToggleSheet = document.getElementById("btn-toggle-sheet");
  const sheetBody = document.getElementById("sheet-body");
  const sheetInputs = Array.from(document.querySelectorAll("[data-sheet-field]"));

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
    // Host-only: Array<{ name: string, color: string }>
    npcs: [],
    // All: [{ time, kind, sender, isGm, isNpc, npcColor, text }]
    logHistory: [],
    // Selected character sheet player name
    selectedSheetPlayer: "",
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

  function appendLog({
    kind = "chat",
    sender = "",
    isGm = false,
    isNpc = false,
    npcColor = "",
    text = "",
    time = formatTime(),
  }) {
    const resolvedNpcColor = isNpc ? sanitizeHexColor(npcColor) : "";
    state.logHistory.push({
      time,
      kind,
      sender,
      isGm,
      isNpc,
      npcColor: resolvedNpcColor,
      text,
    });

    const row = document.createElement("div");
    row.className = "log-entry";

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
    } else {
      const senderSpan = document.createElement("span");
      senderSpan.className = senderClass;
      senderSpan.textContent = `${isNpc ? `[NPC] ${sender}` : sender}:`;
      const msgSpan = document.createElement("span");
      msgSpan.textContent = text;
      if (resolvedNpcColor) {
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
    if (state.isHost) {
      riggedDiceInput.value = "";
      renderNpcControls();
      state.selectedSheetPlayer = state.slots[0]?.name || "";
    } else {
      state.selectedSheetPlayer = state.myName;
    }
    sheetBody.classList.remove("hidden");
    btnToggleSheet.textContent = "접기";
    renderCharacterSheet();
  }

  // === Character Sheet Rendering & Sync ===
  function renderCharacterSheet() {
    if (state.slots.length === 0) return;

    if (!state.slots.some((s) => s.name === state.selectedSheetPlayer)) {
      state.selectedSheetPlayer = state.isHost
        ? state.slots[0].name
        : state.myName;
    }

    sheetPlayerSelect.innerHTML = "";
    state.slots.forEach((slot) => {
      const opt = document.createElement("option");
      opt.value = slot.name;
      opt.textContent =
        !state.isHost && slot.name === state.myName
          ? `${slot.name} (나)`
          : slot.name;
      sheetPlayerSelect.appendChild(opt);
    });
    sheetPlayerSelect.value = state.selectedSheetPlayer;

    const targetSlot = state.slots.find(
      (s) => s.name === state.selectedSheetPlayer
    );
    const sheet = targetSlot?.sheet || createDefaultSheet();
    const canEdit =
      state.isHost || state.selectedSheetPlayer === state.myName;

    sheetReadonlyBadge.classList.toggle("hidden", canEdit);

    sheetInputs.forEach((inp) => {
      const field = inp.dataset.sheetField;
      inp.disabled = !canEdit;
      if (document.activeElement !== inp) {
        inp.value = sheet[field] ?? "";
      }
    });
  }

  sheetPlayerSelect.addEventListener("change", () => {
    state.selectedSheetPlayer = sheetPlayerSelect.value;
    renderCharacterSheet();
  });

  btnToggleSheet.addEventListener("click", () => {
    const collapsed = sheetBody.classList.toggle("hidden");
    btnToggleSheet.textContent = collapsed ? "펼치기" : "접기";
  });

  sheetInputs.forEach((inp) => {
    inp.addEventListener("change", () => {
      const field = inp.dataset.sheetField;
      const canEdit =
        state.isHost || state.selectedSheetPlayer === state.myName;
      if (!canEdit) return;

      const patch = sanitizeSheetPatch({
        [field]: inp.type === "number" ? Number(inp.value) : inp.value,
      });

      if (state.isHost) {
        const slot = state.slots.find(
          (s) => s.name === state.selectedSheetPlayer
        );
        if (!slot) return;
        slot.sheet = { ...slot.sheet, ...patch };
        syncRosterToAll();
      } else if (state.hostConn && state.hostConn.open) {
        const mySlot = state.slots.find((s) => s.name === state.myName);
        if (mySlot) mySlot.sheet = { ...mySlot.sheet, ...patch };
        state.hostConn.send({ type: "sheet-update", patch });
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
      state.npcs.push({ name, color });
    }
    renderNpcControls();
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
      const li = document.createElement("li");
      li.className = "roster-item";

      const left = document.createElement("div");
      left.className = "roster-name-wrap";
      left.style.cursor = "pointer";
      left.title = "클릭하여 캐릭터 시트 보기";
      left.addEventListener("click", () => {
        state.selectedSheetPlayer = slot.name;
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

      li.appendChild(right);
      rosterList.appendChild(li);
    });
  }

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
    const publicSlots = state.slots.map(({ name, connected, sheet }) => ({
      name,
      connected,
      sheet,
    }));
    broadcast({
      type: "roster-sync",
      gmName: state.gmName,
      slots: publicSlots,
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
        });

        syncRosterToAll();
        const joinMsg = `${slot.name} 님이 세션에 입장했습니다.`;
        appendLog({ kind: "system", text: joinMsg });
        broadcast({ type: "system", text: joinMsg }, conn.peer);
        return;
      }

      // Ignore unauthenticated messages
      if (!authenticatedSlot) return;

      if (data.type === "chat") {
        const text = String(data.text || "").trim();
        if (!text) return;
        const packet = {
          type: "chat",
          sender: authenticatedSlot.name,
          isGm: false,
          text,
        };
        appendLog({ kind: "chat", sender: packet.sender, isGm: false, text });
        broadcast(packet);
      } else if (data.type === "sheet-update") {
        const patch = sanitizeSheetPatch(data.patch);
        authenticatedSlot.sheet = { ...authenticatedSlot.sheet, ...patch };
        syncRosterToAll();
      } else if (data.type === "dice") {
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
          renderRoster();
          renderCharacterSheet();
        } else if (data.type === "system") {
          appendLog({ kind: "system", text: data.text });
        } else if (data.type === "chat") {
          appendLog({
            kind: "chat",
            sender: data.sender,
            isGm: data.isGm,
            isNpc: data.isNpc,
            npcColor: data.npcColor,
            text: data.text,
          });
        } else if (data.type === "sheet-update") {
        const patch = sanitizeSheetPatch(data.patch);
        authenticatedSlot.sheet = { ...authenticatedSlot.sheet, ...patch };
        syncRosterToAll();
      } else if (data.type === "dice") {
          appendLog({
            kind: "dice",
            sender: data.sender,
            isGm: data.isGm,
            isNpc: data.isNpc,
            npcColor: data.npcColor,
            text: data.text,
          });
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

  // === Room Actions (Chat, Dice, Log Export/Import, Copy, Leave) ===
  chatForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const text = chatInput.value.trim();
    if (!text) return;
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

  document.querySelectorAll(".dice-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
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
    importLogFile.value = "";
    importLogFile.click();
  });

  importLogFile.addEventListener("change", async (e) => {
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
    state.isHost = false;
    state.roomId = "";
    state.slots = [];
    state.npcs = [];
    state.logHistory = [];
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
