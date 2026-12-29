// =============================================================================
//  I18N — ESPAÑOL (es) / ENGLISH (en)
// =============================================================================

(function () {
  const LANG_STORAGE_KEY = "fortnite_sprites_lang_v1";

  const DICT = {
    es: {
      pageTitle: "Organizador de Espíritus Fortnite — Intercambios de Sala (Cap. 8 Temp. 1)",
      roomPageTitle: "Sala #{roomId} — Organizador de Espíritus Fortnite",
      brandTitle: "Espíritus Fortnite",
      brandSubtitle: "Organizador de Intercambios en Cadena · Cap. 8 Temp. 1",
      personalSubtitle: "Editor Exclusivo de Casillero Personal · #{lockerId}",
      connectingRoom: "Conectando sala...",
      syncingLocker: "Sincronizando casillero...",
      shareRoom: "🔗 Compartir Sala",
      copyPersonalLinkHeader: "📋 Copiar Mi Link Personal",
      goToRoom: "👥 Ir a Sala de Intercambios",
      personalModePill: "🎒 PÁGINA EXCLUSIVA DE MI CASILLERO PERSONAL",
      playerNameLabel: "Nombre del jugador",
      playerNamePlaceholder: "Escribe tu nombre o nick",
      collectionProgress: "Progreso de Colección",
      autoSaveNote: "☁️ Los cambios se guardan automáticamente y actualizan tus salas.",
      personalLinkLabelHtml: "🔗 <strong>Tu Link Personal</strong> (cópialo y pégalo para entrar a cualquier sala con tus espíritus):",
      copyLink: "📋 Copiar Link",
      reload: "🔄 Recargar",
      searchLockerPlaceholder: "🔎 Buscar por nombre o # (ej. #070, Nox, Agua, Bananín, Comando)...",
      originAll: "🌟 Todos los activos ({n})",
      originCurrent: "✨ Solo Cap. 8 Temp. 1 ({n})",
      originReturning: "↩️ Solo de la Bóveda ({n})",
      variantsAll: "🎨 Todas las variantes ({n})",
      statusAll: "👁️ Todos ({n})",
      statusOwned: "✅ Solo los que TIENE",
      statusMissing: "❌ Solo los que LE FALTAN",
      moreActions: "⋯ Más acciones",
      markVisible: "☑️ Marcar visibles",
      unmarkVisible: "⬜ Limpiar visibles",
      clearAll: "🧹 Vaciar todo",
      personalGridHintHtml: "💡 Haz clic en cada espíritu para marcar si <strong>✅ Lo tienes</strong> o <strong>❌ Te falta</strong>. Todo cambio se sincroniza con tu link personal.",
      lobbyTitle: "👥 Sala de Jugadores (Lobby)",
      lobbyDescHtml: "Tu <strong>Link Personal</strong> guarda tus espíritus; pégalo en cualquier sala para ver al instante el plan de intercambios del escuadrón.",
      reloadRoom: "🔄 Recargar Sala",
      joinWithLink: "📥 Entrar con Link Personal",
      addPlayer: "➕ Añadir Jugador",
      tabChain: "🤝 Fila de Compartir (Recomendado)",
      tabVersus: "⚔️ 1 vs 1 Detallado",
      tabMissing: "🔍 Faltantes del Escuadrón",
      tabVault: "🗄️ Bóveda",
      editLockerTitle: "✏️ Editar Casillero:",
      editLockerBtn: "✏️ Editar Casillero",
      linkBtn: "🔗 Vincular",
      lockerNamePlaceholder: "Nombre del jugador",
      lockerFooterHintHtml: "💡 Haz clic en cada espíritu para marcar si <strong>✅ Lo tiene</strong> o <strong>❌ Le falta</strong>.",
      clearBtn: "Limpiar",
      saveToRoom: "💾 Guardar en la Sala",
      avatarTitle: "Elige tu Avatar de Jugador",
      avatarDescHtml: "Selecciona cualquier espíritu (Cap. 8 Temp. 1, Cap. 7 Minitemp., Temp. 4 o Temp. 3). Esto es tu <strong>icono de perfil</strong> en la sala.",
      avatarSearchPlaceholder: "🔎 Buscar por nombre de espíritu (ej. Nox, Motitas, Bananín, Batman, Agua)...",
      avatarSeasonAll: "🌟 Todos los espíritus ({n})",
      avatarSeasonC8S1: "✨ Cap. 8 Temp. 1 activos ({n})",
      avatarSeasonC7MS: "🗄️ Bóveda Cap. 7 Minitemp. ({n})",
      avatarSeasonC7S4: "🗄️ Bóveda Cap. 7 Temp. 4 ({n})",
      avatarSeasonC7S3: "🏛️ Bóveda Cap. 7 Temp. 3 ({n})",
      avatarFooterHint: "💡 Tu avatar no altera los espíritus que tienes en tu casillero; solo te identifica en la sala.",
      cancel: "Cancelar",
      confirm: "Confirmar",
      roomSwitchTitle: "🌐 Sala en Vivo",
      roomSwitchDescHtml: "Sala actual: <strong id=\"roomSwitchCurrentCode\">#...</strong>. Escribe el código de otra sala para unirte o crea una sala nueva con tus jugadores actuales.",
      roomCodeLabel: "Código de sala",
      roomCodePlaceholder: "Ej. escuadron-1",
      createNewRoom: "➕ Crear Nueva Sala",
      connectToRoom: "🔄 Conectar a Sala",
      shareLinkTitle: "🔗 Compartir / Vincular",
      personalLinkModalLabel: "Link Personal (úsalo en otra sala o navegador)",
      personalLinkModalPlaceholder: "Pega aquí tu link personal (#casillero=...)",
      pasteLink: "📥 Pegar Link",
      removePlayerFromRoom: "🗑️ Quitar jugador de la sala",
      editLockerC8S1Btn: "✏️ Editar Casillero (Cap. 8 Temp. 1)",
      confirmActionTitle: "⚠️ Confirmar acción",
      undo: "↩️ Deshacer",
      ownedBadge: "✅ TIENE",
      missingBadge: "❌ FALTA",
      noLinkBadge: "⚠️ Sin Link",
      noSpritesMatch: "No se encontraron espíritus con ese filtro.",
      noVaultSpritesMatch: "No se encontraron espíritus en la bóveda con ese filtro.",
      needTwoPlayersTitle: "⚠️ Se necesitan al menos 2 jugadores con enlaces válidos",
      needTwoPlayersDescHtml: "Añade a otro jugador o usa el botón <strong>📥 Entrar con Link Personal</strong> para calcular la fila de intercambios.",
      chainTitle: "🤝 Fila Principal de Compartir (Cascada de Mayor a Menor)",
      chainDesc: "Organiza a los jugadores de mayor a menor y calcula la fila de entregas paso a paso.",
      copyChainPlan: "📋 Copiar Plan de Intercambio",
      roomOrderLabel: "Orden de la sala:",
      stepOf: "Paso {step} de {total}",
      givesTo: "🎁 <strong>{donor}</strong> le pasa a <strong>{recipient}</strong>:",
      spritesDustTotal: "{count} espíritus · 💨 {dust} polvo total",
      spritesDustShort: "{count} espíritus · 💨 {dust} polvo",
      alreadyHasAll: "¡{recipient} ya tiene todos los espíritus que posee {donor}!",
      returnTradeTitle: "🔄 Intercambio de vuelta: <strong>{recipient}</strong> tiene {count} espíritus que le faltan a <strong>{donor}</strong>",
      dustParen: "(💨 {dust} polvo)",
      dustUnit: "💨 {dust} polvo",
      versusTitle: "⚔️ Comparador 1 vs 1",
      versusDesc: "Compara directamente dos jugadores para coordinar un intercambio bilateral.",
      hasNeeds: "🎁 {a} tiene ➜ {b} necesita",
      none: "Ninguno.",
      missingTitle: "🔍 Espíritus Faltantes del Escuadrón ({count} en total)",
      missingDesc: "Ningún jugador de la sala tiene estos espíritus aún. ¡Búsquenlos juntos en cofres!",
      congratsTitle: "🎉 ¡Felicidades!",
      congratsDesc: "Entre todos los jugadores de la sala tienen el 100% de la colección cubierta.",
      vaultTitle: "🗄️ Bóveda de Espíritus — {season} ({sprites} espíritus · {cells} variantes)",
      vaultDesc: "Roster completo de temporadas anteriores conservado en la bóveda. Cambia de temporada para consultar cualquier catálogo anterior.",
      vaultSearchPlaceholder: "🔎 Buscar en la bóveda (ej. Bananín, Plumitas, Arbusto, Klombo, Sonic)...",
      alreadyHasAction: "✅ Ya lo tiene {name}",
      gotItAction: "➕ Lo consiguió {name}",
      vaultedCardNote: "ℹ️ Datos de {season} ({count}/{total} en Bóveda). Pulsa «Editar Casillero» para empezar Cap. 8 Temp. 1.",
      vaultedModalNote: "📦 Este casillero aún tiene datos de {season} ({count}/{total} en Bóveda). Tu Link Personal sigue siendo el mismo: solo abre «Editar Casillero» para marcar tus espíritus de Cap. 8 Temp. 1 (o pega un nuevo link de SpriteLocker).",
      exportHeaderDiscord: "**🎮 FORTNITE - FILA DE INTERCAMBIO DE ESPÍRITUS (CAP. 8 TEMP. 1)**",
      exportHeaderWhatsapp: "🎮 *FORTNITE - FILA DE INTERCAMBIO DE ESPÍRITUS (CAP. 8 TEMP. 1)*",
      exportStep: "PASO {i}: {donor} ({dCount}) ➜ {recipient} ({rCount})",
      exportReturn: "🔄 De vuelta ({recipient} ➜ {donor}): {count} espíritus (💨 {dust} polvo)",
      exportCopied: "📋 ¡Plan de intercambio copiado al portapapeles!",
      returningTooltip: "Regresó de {season}",
      seasonC8S1Short: "Cap. 8 Temp. 1 (Actual)",
      seasonC7MSShort: "Bóveda Cap. 7 (Minitemp.)",
      seasonC7S4Short: "Bóveda Cap. 7 (T4)",
      seasonC7S3Short: "Cap. 7 Temp. 3",
      vaultSeasonOption: "🗄️ {label} ({sprites} esp. · {cells} var.)",
      seasonVaultSuffix: "(En la Bóveda)",
      gridDensityGroupLabel: "Ajuste de cuadrícula (espíritus por fila)",
      gridDensityFewerTitle: "Menos por fila (tarjetas y letras más grandes)",
      gridDensityMoreTitle: "Más por fila (tarjetas más compactas)",
      gridDensityLabel: "{n}/fila"
    },
    en: {
      pageTitle: "Fortnite Sprites Organizer — Squad Trade Queue (Ch. 8 Season 1)",
      roomPageTitle: "Room #{roomId} — Fortnite Sprites Organizer",
      brandTitle: "Fortnite Sprites",
      brandSubtitle: "Squad Trade Chain Organizer · Ch. 8 Season 1",
      personalSubtitle: "Personal Locker Editor · #{lockerId}",
      connectingRoom: "Connecting room...",
      syncingLocker: "Syncing locker...",
      shareRoom: "🔗 Share Room",
      copyPersonalLinkHeader: "📋 Copy My Personal Link",
      goToRoom: "👥 Go to Trade Room",
      personalModePill: "🎒 PERSONAL LOCKER PAGE",
      playerNameLabel: "Player name",
      playerNamePlaceholder: "Enter your name or gamertag",
      collectionProgress: "Collection Progress",
      autoSaveNote: "☁️ Changes save automatically and sync across your rooms.",
      personalLinkLabelHtml: "🔗 <strong>Your Personal Link</strong> (copy & paste it to join any room with your sprites):",
      copyLink: "📋 Copy Link",
      reload: "🔄 Reload",
      searchLockerPlaceholder: "🔎 Search by name or # (e.g. #070, Nox, Water, Peely, Cammo)...",
      originAll: "🌟 All active ({n})",
      originCurrent: "✨ Ch. 8 Season 1 only ({n})",
      originReturning: "↩️ Returning from Vault ({n})",
      variantsAll: "🎨 All variants ({n})",
      statusAll: "👁️ All ({n})",
      statusOwned: "✅ Owned only",
      statusMissing: "❌ Missing only",
      moreActions: "⋯ More actions",
      markVisible: "☑️ Mark visible",
      unmarkVisible: "⬜ Clear visible",
      clearAll: "🧹 Clear all",
      personalGridHintHtml: "💡 Click each sprite to mark <strong>✅ Owned</strong> or <strong>❌ Missing</strong>. Every change syncs with your personal link.",
      lobbyTitle: "👥 Squad Lobby",
      lobbyDescHtml: "Your <strong>Personal Link</strong> saves your sprites; paste it into any room to instantly see your squad's trade plan.",
      reloadRoom: "🔄 Reload Room",
      joinWithLink: "📥 Join with Personal Link",
      addPlayer: "➕ Add Player",
      tabChain: "🤝 Share Queue (Recommended)",
      tabVersus: "⚔️ 1 vs 1 Detailed",
      tabMissing: "🔍 Squad Missing",
      tabVault: "🗄️ Vault",
      editLockerTitle: "✏️ Edit Locker:",
      editLockerBtn: "✏️ Edit Locker",
      linkBtn: "🔗 Link",
      lockerNamePlaceholder: "Player name",
      lockerFooterHintHtml: "💡 Click each sprite to toggle <strong>✅ Owned</strong> or <strong>❌ Missing</strong>.",
      clearBtn: "Clear",
      saveToRoom: "💾 Save to Room",
      avatarTitle: "Choose Your Player Avatar",
      avatarDescHtml: "Pick any sprite (Ch. 8 S1, Ch. 7 Mini Season, S4, or S3). This is your <strong>profile icon</strong> in the room.",
      avatarSearchPlaceholder: "🔎 Search sprite name (e.g. Nox, Specks, Peely, Batman, Water)...",
      avatarSeasonAll: "🌟 All sprites ({n})",
      avatarSeasonC8S1: "✨ Ch. 8 Season 1 active ({n})",
      avatarSeasonC7MS: "🗄️ Vault Ch. 7 Mini Season ({n})",
      avatarSeasonC7S4: "🗄️ Vault Ch. 7 Season 4 ({n})",
      avatarSeasonC7S3: "🏛️ Vault Ch. 7 Season 3 ({n})",
      avatarFooterHint: "💡 Your avatar does not affect your sprite collection; it only identifies you in the room.",
      cancel: "Cancel",
      confirm: "Confirm",
      roomSwitchTitle: "🌐 Live Room",
      roomSwitchDescHtml: "Current room: <strong id=\"roomSwitchCurrentCode\">#...</strong>. Enter another room code to join, or create a new room with your current players.",
      roomCodeLabel: "Room code",
      roomCodePlaceholder: "e.g. squad-1",
      createNewRoom: "➕ Create New Room",
      connectToRoom: "🔄 Join Room",
      shareLinkTitle: "🔗 Share / Link",
      personalLinkModalLabel: "Personal Link (use in another room or browser)",
      personalLinkModalPlaceholder: "Paste your personal link (#casillero=...) or SpriteLocker link",
      pasteLink: "📥 Paste Link",
      removePlayerFromRoom: "🗑️ Remove player from room",
      editLockerC8S1Btn: "✏️ Edit Locker (Ch. 8 Season 1)",
      confirmActionTitle: "⚠️ Confirm action",
      undo: "↩️ Undo",
      ownedBadge: "✅ OWNED",
      missingBadge: "❌ MISSING",
      noLinkBadge: "⚠️ No Link",
      noSpritesMatch: "No sprites match that filter.",
      noVaultSpritesMatch: "No vaulted sprites match that filter.",
      needTwoPlayersTitle: "⚠️ At least 2 players with valid lockers are needed",
      needTwoPlayersDescHtml: "Add another player or click <strong>📥 Join with Personal Link</strong> to compute the trade queue.",
      chainTitle: "🤝 Main Share Queue (Highest to Lowest Cascade)",
      chainDesc: "Orders players from most to fewest sprites and calculates step-by-step trades.",
      copyChainPlan: "📋 Copy Trade Plan",
      roomOrderLabel: "Squad order:",
      stepOf: "Step {step} of {total}",
      givesTo: "🎁 <strong>{donor}</strong> gives to <strong>{recipient}</strong>:",
      spritesDustTotal: "{count} sprites · 💨 {dust} total dust",
      spritesDustShort: "{count} sprites · 💨 {dust} dust",
      alreadyHasAll: "{recipient} already has every sprite that {donor} owns!",
      returnTradeTitle: "🔄 Return trade: <strong>{recipient}</strong> has {count} sprites that <strong>{donor}</strong> is missing",
      dustParen: "(💨 {dust} dust)",
      dustUnit: "💨 {dust} dust",
      versusTitle: "⚔️ 1 vs 1 Comparator",
      versusDesc: "Directly compare two players to coordinate a bilateral trade.",
      hasNeeds: "🎁 {a} has ➜ {b} needs",
      none: "None.",
      missingTitle: "🔍 Squad Missing Sprites ({count} total)",
      missingDesc: "Nobody in the room has these sprites yet. Hunt for them together in chests!",
      congratsTitle: "🎉 Congratulations!",
      congratsDesc: "Together, your squad has 100% of the active collection covered.",
      vaultTitle: "🗄️ Sprite Vault — {season} ({sprites} sprites · {cells} variants)",
      vaultDesc: "Complete roster from previous seasons preserved in the vault. Switch seasons to browse any past catalog.",
      vaultSearchPlaceholder: "🔎 Search vault (e.g. Halfpeel'd, Bush, Klombo, Sonic, Peely)...",
      alreadyHasAction: "✅ {name} got it",
      gotItAction: "➕ {name} found it",
      vaultedCardNote: "ℹ️ Data from {season} ({count}/{total} in Vault). Click «Edit Locker» to start Ch. 8 Season 1.",
      vaultedModalNote: "📦 This locker still holds data from {season} ({count}/{total} in Vault). Your Personal Link stays the same: just open «Edit Locker» to mark your Ch. 8 Season 1 sprites (or paste a new SpriteLocker link).",
      exportHeaderDiscord: "**🎮 FORTNITE - SPRITE TRADE QUEUE (CH. 8 SEASON 1)**",
      exportHeaderWhatsapp: "🎮 *FORTNITE - SPRITE TRADE QUEUE (CH. 8 SEASON 1)*",
      exportStep: "STEP {i}: {donor} ({dCount}) ➜ {recipient} ({rCount})",
      exportReturn: "🔄 Return ({recipient} ➜ {donor}): {count} sprites (💨 {dust} dust)",
      exportCopied: "📋 Trade plan copied to clipboard!",
      returningTooltip: "Returning from {season}",
      seasonC8S1Short: "Ch. 8 Season 1 (Active)",
      seasonC7MSShort: "Vault Ch. 7 (Mini Season)",
      seasonC7S4Short: "Vault Ch. 7 (S4)",
      seasonC7S3Short: "Ch. 7 Season 3",
      vaultSeasonOption: "🗄️ {label} ({sprites} spr. · {cells} var.)",
      seasonVaultSuffix: "(Vaulted)",
      gridDensityGroupLabel: "Grid density (sprites per row)",
      gridDensityFewerTitle: "Fewer per row (larger cards and text)",
      gridDensityMoreTitle: "More per row (more compact cards)",
      gridDensityLabel: "{n}/row"
    }
  };

  let currentLang = "es";
  try {
    const saved = localStorage.getItem(LANG_STORAGE_KEY);
    if (saved === "en" || saved === "es") currentLang = saved;
  } catch (_) {}

  const listeners = [];

  function t(key, vars = {}) {
    const table = DICT[currentLang] || DICT.es;
    let str = table[key] ?? DICT.es[key] ?? key;
    for (const [k, v] of Object.entries(vars)) {
      str = str.replaceAll(`{${k}}`, String(v));
    }
    return str;
  }

  function applyDomTranslations() {
    document.documentElement.lang = currentLang;
    document.querySelectorAll("[data-i18n]").forEach(el => {
      const key = el.getAttribute("data-i18n");
      if (key) el.textContent = t(key);
    });
    document.querySelectorAll("[data-i18n-html]").forEach(el => {
      const key = el.getAttribute("data-i18n-html");
      if (key) el.innerHTML = t(key);
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
      const key = el.getAttribute("data-i18n-placeholder");
      if (key) el.setAttribute("placeholder", t(key));
    });
    document.querySelectorAll("[data-lang-btn]").forEach(btn => {
      const isAct = btn.getAttribute("data-lang-btn") === currentLang;
      btn.classList.toggle("is-active", isAct);
      btn.setAttribute("aria-pressed", isAct ? "true" : "false");
    });
  }

  function setLang(lang) {
    if (lang !== "es" && lang !== "en") return;
    if (lang === currentLang) return;
    currentLang = lang;
    try {
      localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch (_) {}
    applyDomTranslations();
    listeners.forEach(fn => {
      try { fn(currentLang); } catch (e) { console.error(e); }
    });
  }

  function spriteName(obj) {
    if (!obj) return "";
    return currentLang === "en"
      ? (obj.spriteNameEn || obj.name_en || obj.spriteNameEs || obj.name_es || obj.key || "")
      : (obj.spriteNameEs || obj.name_es || obj.spriteNameEn || obj.name_en || obj.key || "");
  }

  function variantName(obj) {
    if (!obj) return "";
    return currentLang === "en"
      ? (obj.variantNameEn || obj.name_en || obj.variantNameEs || obj.name_es || obj.key || "")
      : (obj.variantNameEs || obj.name_es || obj.variantNameEn || obj.name_en || obj.key || "");
  }

  function rarityName(obj) {
    if (!obj) return "";
    return currentLang === "en"
      ? (obj.rarity || obj.rarityEs || obj.rarity_es || "")
      : (obj.rarityEs || obj.rarity_es || obj.rarity || "");
  }

  function seasonName(vaultObj) {
    if (!vaultObj) return "";
    const raw = currentLang === "en"
      ? (vaultObj.seasonNameEn || vaultObj.seasonNameEs || vaultObj.season || "")
      : (vaultObj.seasonNameEs || vaultObj.seasonNameEn || vaultObj.season || "");
    return raw.replace(/\s*\((?:En la Bóveda|Vaulted)\)\s*/i, "");
  }

  window.I18N = {
    getLang: () => currentLang,
    setLang,
    t,
    spriteName,
    variantName,
    rarityName,
    seasonName,
    applyDomTranslations,
    onChange: (fn) => { if (typeof fn === "function") listeners.push(fn); }
  };
})();
