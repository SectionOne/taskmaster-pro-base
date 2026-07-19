# Changelog

Tots els canvis rellevants d'aquest projecte queden documentats en aquest fitxer.

El format segueix [Keep a Changelog](https://keepachangelog.com/) i el projecte fa servir versionat semàntic.

## [1.1.0] - 2026-07-19

### Fixed

- **Bug 1 (comptador):** `updatePendingCount()` estava fixada a `0` i sempre mostrava "Tasques pendents: 0". Ara compta les tasques no completades amb `tasks.filter(task => !task.completed).length`.
- **Bug 2 (persistència):** en marcar/desmarcar el checkbox no es desava l'estat i `loadTasks()` no llegia del `localStorage`. Ara el canvi del checkbox crida `saveTasks()` i `loadTasks()` recupera les tasques desades en carregar la pàgina.
- **Bug 3 (responsive):** en pantalles de menys de 600px les tasques sortien del marge i els botons se superposaven. S'han afegit regles al `@media (max-width: 600px)` per a `.task-item` (`flex-wrap`, ajust de `.task-text` i `.task-actions`).

### Added

- **Cerca en temps real:** camp de cerca que filtra les tasques mentre s'escriu, sense distingir majúscules/minúscules, amb missatge "No s'han trobat tasques" quan no hi ha coincidències.
- **Edició de tasques:** botó d'editar (✏️) que converteix el text en un `input` editable amb botons de desar (✓) i cancel·lar (✗). En desar s'actualitza la llista i el `localStorage`, i es respecta el filtre de cerca actiu.
- **Data de venciment:** camp `input type="date"` al formulari; cada tasca mostra la seva data i les vençudes (avui o abans) es marquen visualment. Les dates es desen al `localStorage`.

### Changed

- CSS responsive millorat per a mòbils.
- Comentari de capçalera de `script.js` actualitzat a "Versió corregida i ampliada".
