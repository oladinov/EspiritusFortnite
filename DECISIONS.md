# DECISIONS.md — Registro de Decisiones de Producto y Arquitectura

Este documento registra **qué decidimos, por qué lo decidimos y qué restricciones debemos respetar** en *Espíritus Fortnite* para que cualquier agente o desarrollador pueda continuar sin redescubrir el contexto ni repetir errores ya resueltos.

---

## ADR-01: Fortnite (no SpriteLocker) es la fuente de verdad del orden y del pool activo
- **Contexto:** `spritelocker.com` solo lista los espíritus originados en la temporada actual (`c8s1`) y usa su propio orden (`gameOrder`), que **no** coincide con la numeración real dentro de Fortnite ni incluye los espíritus de temporadas anteriores que Epic reactiva en el *loot pool*.
- **Decisión:**
  - Usar `spritelocker.com` exclusivamente como fuente de assets (imágenes `.webp`), metadatos base (rarezas, polvo, variantes, traducciones) y compatibilidad de importación de links (`6.xxx`).
  - Usar el **locker real de Fortnite** como fuente de verdad para:
    1. El **número global `#`** (`lockerNumber`, p. ej. `#001`, `#005`, `#024`, `#070`–`#078`), que dicta el orden visual en toda la app.
    2. Qué espíritus de temporadas anteriores están activos en la temporada actual (`activeReturning`).
    3. El contador de colección (`X/36`) y la **Fila de Compartir**, que incluyen tanto los nuevos de la temporada como los que regresaron de la Bóveda.
  - Respetar overrides de nombres reales dentro del juego en español cuando difieren de SpriteLocker:
    - `CAMMO` → **Comando** (en lugar de *Camuflaje*).
    - `PEELY` → **Bananín** (en lugar de *Peeky Peely*).
    - `PEPP` → **Pimiento** (en lugar de *Guindilla*).
    - `CHIRI` → **Animador** (en lugar de *Chiri*).

---

## ADR-02: Catálogo híbrido por referencia a la Bóveda + Filtro de origen en UI
- **Contexto:** En Cap. 8 Temp. 1 regresaron espíritus de **Cap. 7 Temp. 3** (`#001 Agua`, `#005 Fantasma`, `#024 Bananín`) conservando **todas sus variantes originales** (`Normal`, `Oro`, `Gominola`, `Galaxia`, `Gema`, `Holográfica`, `Cuac`). Además, Epic rotará el pool mensualmente: en **enero** entrarán sprites de **C7T4** y saldrán algunos de **C7T3**; en **febrero** entrarán de **C7MS** y saldrán de **C7T4**.
- **Decisión:**
  - Guardar las 3 temporadas pasadas completas en `DB.vault` (`vault.c7ms`, `vault.c7s4`, `vault.c7s3`) sin duplicar información.
  - Declarar los sprites que regresan mediante la lista ligera `activeReturning` en `sprites_db.json`, construyendo a partir de ahí el catálogo híbrido activo (`sprites`, `cells`, `variants`).
  - Exponer un **filtro de origen** en Casillero Personal y Modal de Edición:
    - `Todos los activos (36)` *(por defecto, alineado con Fortnite)*
    - `Solo Cap. 8 Temp. 1 (19)`
    - `Solo de la Bóveda (17)`
  - Mostrar en cada tarjeta su número `#` (ej. `#070`) y, si regresó de la bóveda, la etiqueta `↩️ C7T3`.

---

## ADR-03: Ocultar espíritus aún no lanzados en el juego (`unreleasedSprites`)
- **Contexto:** `spritelocker.com` publica con anticipación espíritus datamineados que todavía no salen en Fortnite (ej. `FIN` / *Infinito* en `c8s1`).
- **Decisión:**
  - Mover los espíritus aún no disponibles en el juego a `unreleasedSprites` en `sprites_db.json` para ocultarlos del casillero, contador y Fila de Compartir hasta que Epic los habilite y tengan número `#`.
  - Conservar `cells_v6_21` (que sí incluye `FIN`) solo para decodificar correctamente los bits si alguien pega un link `6.xxx` de SpriteLocker, filtrando por `activeKeySet`.

---

## ADR-04: Bitpacking compacto `v7` en lugar de JSON `v3` (Restricción crítica de Firestore)
- **Contexto (Incidente resuelto en `d982f04`):** Inicialmente se intentó guardar el catálogo híbrido en formato JSON por clave (`3.<base64url>`). Sin embargo, [`firestore.rules`](file:///home/antigravity/oladinov/EspiritusFortnite/firestore.rules) y [`syncPersonalLockerToCloud`](file:///home/antigravity/oladinov/EspiritusFortnite/app.js#L895-L919) imponen límites estrictos:
  - `code.size() <= 300` caracteres
  - `url.size() <= 500` caracteres (con `.slice(0, 500)` en cliente)
  - Con ~15+ espíritus marcados, el JSON `3.` en base64url superaba 500 caracteres, se truncaba a la mitad, corrompía el JSON y al recargar el casillero fallaba `JSON.parse()` dejando la colección en `0/36`.
- **Decisión:**
  - **Usar bitpacking compacto (`shareVersion: "9"`, antes `"8"` y `"7"`)** para guardar el catálogo híbrido activo: 81 celdas ocupan **siempre exactamente 110 caracteres** (`9.` + 108 chars base64url; ~160 chars con toda la URL), incluso con `81/81` marcados.
  - Mantener en [`decodeCollection`](file:///home/antigravity/oladinov/EspiritusFortnite/app.js#L387-L565):
    - `9.xxx`: catálogo híbrido activo (`DB.cells`, 81 celdas: 40 de bóveda C7T3 + 41 de C8T1).
    - `8.xxx`: migración transparente del catálogo híbrido anterior (`DB.cells_v8_58`, 58 celdas).
    - `7.xxx`: migración transparente del catálogo híbrido inicial (`DB.cells_v7_36`, 36 celdas).
    - `6.xxx`: importación de links pegados de `spritelocker.com` (`DB.cells_v6_18` para <=18 bytes, `DB.cells_v6_21` para <=21 bytes y `DB.cells_v6_41` para >21 bytes).
    - `5.xxx` y `4.xxx`: detectados como enlaces en bóveda (`isVaultedLink: true`) de C7MS y C7S4.
    - `3.xxx`: soporte para links en vivo + **recuperación automática** por regex ante cualquier JSON truncado.
- **Regla obligatoria para rotaciones futuras (enero/febrero):**
  - **Nunca** reordenar ni insertar/borrar celdas dentro de la `shareVersion` activa in-place si ya hay casilleros guardados en Firestore.
  - Al rotar el pool en enero o febrero: guardar el layout actual en `cells_v9_81`, subir `shareVersion` a `"10"` (y luego `"11"`), y hacer que `decodeCollection()` decodifique `version === "9"` usando `cells_v9_81` mapeando las claves que sigan activas en `activeKeySet` (migración transparente sin perder progreso ni exceder los 300/500 chars de Firestore).

---

## ADR-05: Migración clara de temporada en la UI (sin confundir con "Actualizar Link")
- **Contexto:** Al cambiar de temporada, los jugadores existentes en Firestore conservan su progreso de la temporada anterior (ej. `59/59` de C7MS). El mensaje anterior decía *"Actualiza el link"*, lo cual confundía al usuario haciéndole abrir **Vincular** donde no había qué cambiar porque su **Link Personal (`#casillero=...`) nunca cambia**.
- **Decisión:**
  - Cambiar el aviso de tarjeta para indicar explícitamente que pulse **«Editar Casillero»** para iniciar la nueva temporada.
  - Mostrar un banner contextual dentro del modal **Compartir / Vincular** cuando `player.data.isVaultedLink === true`, aclarando que su `#casillero=...` sigue siendo el mismo y ofreciendo un botón directo **✏️ Editar Casillero (Cap. 8 Temp. 1)**.

---

## ADR-06: Soporte i18n (`ES` / `EN`) en vivo sin build step
- **Contexto:** Además de abrir la app a más usuarios, muchos jugadores hispanohablantes juegan Fortnite en **inglés** y conocen los espíritus, variantes y rarezas por su nombre oficial en inglés (`Specks`, `Stitchup`, `Cammo`, `Peeky Peely`, `Holofoil`, `Infinite`, etc.).
- **Decisión:**
  - Crear [`i18n.js`](file:///home/antigravity/oladinov/EspiritusFortnite/i18n.js) (`window.I18N`) con diccionario completo `es`/`en` y helpers [`spriteName`](file:///home/antigravity/oladinov/EspiritusFortnite/i18n.js#L261-L266), [`variantName`](file:///home/antigravity/oladinov/EspiritusFortnite/i18n.js#L268-L273), [`rarityName`](file:///home/antigravity/oladinov/EspiritusFortnite/i18n.js#L275-L280) y [`seasonName`](file:///home/antigravity/oladinov/EspiritusFortnite/i18n.js#L282-L288) que leen directamente los campos bilingües de `sprites_db.json`.
  - Agregar selector `ES | EN` en el header (persistido en `localStorage` bajo `fortnite_sprites_lang_v1`, default `es`) con re-render reactivo inmediato en Sala, Casillero Personal, Bóveda, modales y texto copiado para Discord/WhatsApp.
  - Mantener el buscador bilingüe en todo momento (busca simultáneamente en español, inglés y `#`).
