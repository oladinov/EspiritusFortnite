# AGENTS.md — Contexto Técnico y Operativo de Espíritus Fortnite

Este documento concentra el contexto de negocio, arquitectura, convenciones críticas y el procedimiento de actualización por temporada para que cualquier agente pueda retomar el trabajo sin perder contexto.

---

## 1. Propósito de la Aplicación

**Espíritus Fortnite** es una aplicación web (con acompañantes CLI) en español para que un escuadrón de amigos lleve el tracking de sus **espíritus (*sprites*)** de Fortnite y organice la **fila óptima de intercambio**:

- Ordena a los jugadores de **mayor a menor** cantidad de espíritus.
- Calcula en cascada (`1º → 2º → 3º → ...`) qué espíritus puede donar cada jugador al siguiente y su costo total en **polvo (*dust*)**.
- Detecta **intercambios de retorno** (variantes raras que tiene un jugador con menor colección y le faltan al de arriba).
- Muestra **faltantes del escuadrón** (espíritus que nadie en la sala tiene todavía), **comparador 1 vs 1**, y exportación formateada para **Discord** y **WhatsApp**.
- Incluye una **Bóveda** para consultar los rosters de temporadas anteriores y reutilizar sus espíritus como avatares de perfil.

### Fuente de datos
Como los servidores y recursos de Epic Games para sprites no son abiertos, la fuente de verdad del catálogo, imágenes, costos de polvo y formato de códigos compartibles es **`https://spritelocker.com`**.

---

## 2. Arquitectura y Mapa de Archivos

Arquitectura **zero-build** (HTML + CSS + Vanilla JS) pensada para abrirse localmente o desplegarse como sitio estático con sincronización en tiempo real mediante **Firebase Firestore**:

| Archivo | Rol |
| --- | --- |
| `index.html` | Interfaz web completa: modo **Casillero Personal** (`#casillero=<id>`), modo **Sala de Escuadrón** (`#sala=<id>`), modal de edición de casillero, modal selector de avatar y pestaña **Bóveda**. |
| `style.css` | Estilos oscuros con temática Fortnite y ergonomía mobile-first. |
| `app.js` | Toda la lógica de la app web: decodificación/codificación de códigos SpriteLocker, cálculo de fila en cascada, sincronización con Firestore (`espiritus-fortnite-sync`), renderizado de vistas y Bóveda. |
| `sprites_db.json` | Base de datos fuente en JSON (temporada activa, variantes, celdas en orden de bits, `vault` de temporadas anteriores y layouts legados). |
| `db.js` | Wrapper JS de `sprites_db.json` (`window.SPRITES_DB = <JSON>;`) para funcionar sin servidor ni restricciones CORS. **Siempre debe regenerarse en sincronía con `sprites_db.json`.** |
| `compartir.py` / `compartir.mjs` | Scripts CLI en Python y Node.js que leen `sprites_db.json` para análisis rápido desde terminal. |
| `firebase.json` / `firestore.rules` | Configuración y reglas de seguridad de Firestore para salas y casilleros sincronizados. |
| `PRODUCT.md` / `README.md` | Principios de producto y guía de uso rápido para usuarios. |

---

## 3. Reglas Críticas de Diseño (No Romper)

### A. Separación estricta entre **orden visual** y **orden de bits**
Esta es la invariante más importante del proyecto:

1. **`DB.cells` = Orden de bits de SpriteLocker (INMUTABLE para una misma `shareVersion`)**
   - `encodeCollection()` y `decodeCollection()` en `app.js` (y en `compartir.py` / `compartir.mjs`) usan el índice `i` de `DB.cells` para leer/escribir bits.
   - **Nunca reordenes `DB.cells`** para cambiar cómo se muestran los espíritus en pantalla; hacerlo corrompería la compatibilidad con los links de `spritelocker.com` y con los casilleros ya guardados en Firestore.

2. **`DB.sprites` y `DB.variants` = Orden visual en la UI (orden del locker de Fortnite)**
   - Al inicio de `app.js`, `SPIRIT_DISPLAY_ORDER` y `VARIANT_DISPLAY_ORDER` se construyen a partir del orden de `DB.sprites` y `DB.variants`, y `compareCellsDisplayOrder(a, b)` ordena las tarjetas visibles en pantalla.
   - Para alinear el orden visual con el locker dentro de Fortnite, **solo reordena el arreglo `sprites` (y/o `variants`)** en `sprites_db.json` y `db.js`.

### B. Formato de códigos de colección (`#c=<version>.<base64url>`)
- **Bitpacking (`version` numérica, p. ej. `"6"` para C8S1, `"5"` para C7MS, `"4"` para C7S4):**
  - Para `N = cells.length`, se usa `new Uint8Array(N)`:
    - Bits `[0 .. N-1]`: `owned`
    - Bits `[N .. 2N-1]`: `mastered`
    - Bits `[2N .. 3N-1]`: `lost`
    - Bits `[3N .. 6N-1]`: `level` (3 bits por celda, valor `level - 1`)
    - Bits `[6N .. 7N-1]`: `firstEdition` (usado por SpriteLocker)
    - Bits `[7N .. 8N-1]`: `wonMatch` (usado por SpriteLocker)
- **Formato JSON (`3.<base64url>`):** usado por enlaces en vivo (`api.spritelocker.com/share/<token>`). Filtra por `activeKeySet` (celdas activas) y manda el resto a `vaultedOwned`.
- **Enlaces de temporadas anteriores:** `decodeCollection()` reconoce `version === "5"` (C7MS) y `version === "4"` (C7S4) devolviendo `isVaultedLink: true`, `vaultedSeason`, `vaultedSeasonLabel`, `vaultedCount` y `vaultedTotal` sin romper la sala.

---

## 4. Estado Actual del Catálogo

> **Ver también [`DECISIONS.md`](DECISIONS.md)** para el registro completo de decisiones de producto/arquitectura (por qué usamos bitpacking `v7` en vez de `3.` JSON, reglas de rotación mensual, UX de bóveda e i18n).

- **Temporada activa:** Capítulo 8 — Temporada 1 (`season: "c8s1"`, formato de guardado compacto `shareVersion: "9"` bitpacking de 81 celdas = **110 caracteres** para respetar los límites de `firestore.rules`: `code <= 300`, `url <= 500`). También migra links previos `8.xxx` (`cells_v8_58`) y `7.xxx` (`cells_v7_36`), importa links `6.xxx` de SpriteLocker mediante `cells_v6_18` / `cells_v6_21` / `cells_v6_41` y recupera códigos `3.` JSON.
  - **Catálogo híbrido activo: 21 espíritus, 81 celdas/variantes** (ordenados por `lockerNumber` `#` real de Fortnite):
    - **Regresados de la Bóveda (`activeReturning`, referenciados desde `vault.c7s3` con todas sus variantes originales y costos de polvo C8T1 — 40 celdas):**
      - `#001` `WATER` (Agua) — Raro — 7 variantes (`Normal`, `Oro`, `Gominola`, `Galaxia`, `Gema`, `Holográfica`, `Cuac`)
      - `#005` `GHOST` (Fantasma) — Épico — 5 variantes (`Normal`, `Oro`, `Gominola`, `Galaxia`, `Holográfica`)
      - `#011` `ZERO POINT` (El Punto Cero) — Mítico — 8 variantes (`Normal`, `Oro`, `Gominola`, `Galaxia`, `Gema`, `Holográfica`, `Cubo`, `Cuac`) *(oleada 12 dic)*
      - `#014` `AURA` (Aura) — Épico — 5 variantes (`Normal`, `Oro`, `Gominola`, `Galaxia`, `Gema`) *(oleada 12 dic)*
      - `#017` `AIR` (Aire) — Raro — 5 variantes (`Normal`, `Oro`, `Gominola`, `Galaxia`, `Holográfica`) *(oleada 12 dic)*
      - `#018` `SEVEN` (Siete) — Legendario — 5 variantes (`Normal`, `Oro`, `Gominola`, `Galaxia`, `Holográfica`) *(oleada 12 dic)*
      - `#024` `PEELY` (Bananín) — Legendario — 5 variantes (`Normal`, `Oro`, `Gominola`, `Galaxia`, `Holográfica`)
    - **Propios de Cap. 8 Temp. 1 (14 activos — 41 celdas, con nueva variante `Congelado`/`FROZEN`):**
      - `#070` `NOX` (Nox) — Legendario (`Normal`, `Out of Time` no intercambiable, `Congelado`; `NOX::INFINITE` aún no lanzado; `dust`: 100 base / 2100 variante)
      - `#071` `SPECKS` (Motitas) — Raro (`Normal`, `Infinito`, `Congelado`)
      - `#072` `STITCHUP` (Cirujano) — Raro (`Normal`, `Infinito`, `Congelado`)
      - `#073` `FIXEM` (Mecánico) — Raro (`Normal`, `Infinito`, `Congelado`)
      - `#074` `BURDIE` (Burdie) — Épico (`Normal`, `Infinito`, `Congelado`)
      - `#075` `MADDIVAL` (Paladín) — Épico (`Normal`, `Infinito`, `Congelado`)
      - `#076` `DURRRY` (Durrry) — Épico (`Normal`, `Infinito`, `Congelado`)
      - `#077` `CAMMO` (Comando) — Legendario (`Normal`, `Infinito`, `Congelado`)
      - `#078` `DIRK` (Bandido) — Legendario (`Normal`, `Infinito`, `Congelado`)
      - `#079` `FIN` (Infinito) — Mítico (`Normal`, `Congelado`; `FIN::INFINITE` aún no lanzado)
      - `#080` `PEPP` (Pimiento) — Raro (`Normal`, `Infinito`, `Congelado`)
      - `#081` `CHIRI` (Animador) — Épico (`Normal`, `Infinito`, `Congelado`)
      - `#082` `SNOWBUD` (Muñeco de nieve) — Legendario (`Normal`, `Infinito`, `Congelado`)
      - `#083` `GLITCH` (Glitch) — Mítico (`Normal`, `Infinito`, `Congelado`)
- **Internacionalización (`i18n.js`):** Selector `ES | EN` en el header (`fortnite_sprites_lang_v1`), traduce toda la UI, nombres de espíritus/variantes/rarezas/temporadas y exportación de Discord/WhatsApp.
- **Bóveda (`DB.vault`):**
  - `vault.c7ms`: Capítulo 7 — Minitemporada (`shareVersion: "5"`, 17 espíritus / 59 variantes).
  - `vault.c7s4`: Capítulo 7 — Temporada 4 (`shareVersion: "4"`, 27 espíritus / 162 variantes).
  - `vault.c7s3`: Capítulo 7 — Temporada 3 (`shareVersion: "2"`, 25 espíritus / 117 variantes).
- **Rotaciones mensuales previstas:** El 8 de enero regresarán sprites de `vault.c7s4` (`8-BIT`, `POND`, `HONEY`, `X-RAY`, `KLOMBO`, `JACKRABBIT`, `ONIGIRI`) y saldrán los de `vault.c7s3`; en febrero entrarán de `vault.c7ms` (`HALFPEELD`, `CHESTER`, `BARRY OFISH`, `LIL SQUIBBLY`, `SWEET DREAMS`, y luego `ZEE`). Al rotar `activeReturning`: conservar el layout actual en `cells_v9_81`, subir `shareVersion` a `"10"` y mapear `version === "9"` por clave en `decodeCollection()` (nunca mutar índices in-place ni usar JSON `3.` largo por el límite de Firestore).
- **Layouts legados conservados en `sprites_db.json`:** `cells_v8_58`, `cells_v7_36`, `cells_v6_41`, `cells_v6_18`, `cells_v6_21`, `cells_v5_59`, `cells_v5_42`, `cells_v5_35`, `cells_v5_34`, `cells_v5_24`, `cells_v4_162`, `cells_v4_145`, `cells_v4_122`.

---

## 5. Playbook: Cómo Actualizar en Futuras Temporadas o Parches

### Paso 1: Scraping de `spritelocker.com`
`spritelocker.com` es una app Nuxt cuyos datos estructurados viven directamente en los bundles estáticos:

1. Descarga el HTML con `curl -sL https://spritelocker.com` *(nota: `urllib` con User-Agent por defecto de Python recibe `403`; usa `curl` o un User-Agent de navegador)*.
2. Extrae los scripts `/_nuxt/*.js` referenciados en el HTML y busca el chunk que contiene `shareVersion`, `allSprites`, `allVariants`, `gameOrder` y `imageDir`. Ese módulo tiene:
   - Definición exacta de cada temporada (`id`, `shareVersion`, `allVariants`, `allSprites`, `gameOrder`, `rarityDust`, `imageDir`, `unreleasedCells`).
   - La función `cells` (`allSprites.filter(released).flatMap(...)`), que da el **orden exacto de bits**.
3. Para las traducciones oficiales en español e inglés:
   - Busca en el bundle principal (`/_nuxt/*.js`) la referencia a `messages.json` para obtener el hash de i18n (`/_i18n/<hash>/es/messages.json` y `/_i18n/<hash>/en/messages.json`).
   - De ahí se obtienen `variants.<KEY>.name`, `sprites.<slug>.name` y `sprites.<slug>.ability`.
4. Verifica con `curl -s -o /dev/null -w "%{http_code}"` que todas las imágenes `https://spritelocker.com/sprites/<season>/<slug>_<variantSlug>.webp` respondan `200`.

### Paso 2: Checklist de archivos a actualizar en un cambio de temporada o rotación
1. **`sprites_db.json` y `db.js`:**
   - En cambio de temporada: mover la temporada saliente a `vault.<oldSeason>` (preservando sus `sprites`, `variants`, `cells`, `totalSprites`, `totalCells`, `shareVersion` y `status: "vaulted"`).
   - Conservar `cells_v<oldVer>_<N>` para decodificar links anteriores sin romper casilleros existentes.
   - Escribir la temporada/rotación activa en la raíz (`season`, `seasonNameEs`, `seasonNameEn`, `shareVersion`, `totalSprites`, `totalCells`, `activeReturning`, `sprites`, `unreleasedSprites`, `variants`, `allVariants`, `cells`).
   - Regenerar `db.js` como `window.SPRITES_DB = <JSON>;\n`.
2. **`app.js` y `i18n.js`:**
   - Actualizar `STORAGE_KEY` (solo en cambio de temporada), `EMPTY_SHARE_CODE` (`<ver>.` + `N` bytes en cero en base64url; verificar que `code.length <= 300` y `url.length <= 500`), `CURRENT_SEASON_KEY` y fallback de `VARIANT_DISPLAY_ORDER`.
   - En `decodeCollection()`: agregar decodificación del `shareVersion` saliente (como `isVaultedLink: true` si cambió de temporada, o mapeo por clave si fue rotación mensual).
   - Actualizar textos de temporada en `i18n.js` (`es` y `en`).
3. **`index.html`:**
   - Actualizar `<title>`, `#appSubtitle`, versión cache-busting (`?v=<season>.<n>`) en CSS/JS y contadores iniciales (`0/<N>`).
4. **`compartir.py`, `compartir.mjs`, `README.md`, `AGENTS.md` y `DECISIONS.md`:**
   - Actualizar `shareVersion`, layouts legados y documentación.

### Paso 3: Verificación mínima antes de terminar
```bash
node --check db.js && node --check i18n.js && node --check app.js && node --check compartir.mjs
python3 -m py_compile compartir.py
```
Además, probar round-trip de codificación/decodificación de `shareVersion` nueva verificando que:
- `EMPTY_SHARE_CODE` decodifica exactamente a `N` bytes.
- El código completo con `N/N` marcados mide `<= 300` chars (y la URL completa `<= 500` chars).

---

## 6. Próximos Hitos Previstos

- **Rotación de enero (C7T4 entra / C7T3 sale) y febrero (C7MS entra / C7T4 sale):** actualizar `activeReturning` con los `#` reales de Fortnite, conservar el layout previo `cells_v9_81` y subir `shareVersion` a `"10"`.

