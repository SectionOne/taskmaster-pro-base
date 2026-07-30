# Changelog

Tots els canvis rellevants fets a aquest projecte estan documentats en aquest fitxer.

## [1.0.0] - 2026-07-30

### Corregit
- **Comptador de tasques pendents (Bug #1):** S'ha modificat la funció `updatePendingCount()` a `script.js` per comptar de manera dinàmica les tasques amb estat `completed: false` en lloc de mostrar un valor estàtic de `0`.
- **Persistència de l'estat de les tasques (Bug #2):**
  - S'ha afegit la crida a `saveTasks()` dins de l'esdeveniment `change` del checkbox de cada tasca per guardar la seva compleció a `localStorage`.
  - S'ha completat la funció `loadTasks()` per recuperar i parsejar correctament les tasques emmagatzemades des de `localStorage` al carregar l'aplicació.
- **Disseny adaptatiu / Responsive (Bug #3):**
  - S'ha corregit el disseny per a pantalles menors de `600px` a `styles.css`.
  - S'han adaptat els inputs del formulari de creació per apilar-se verticalment ocupant el 100% de l'ample.
  - S'ha configurat `.task-item` amb `flex-wrap: wrap` i un amplada mínima per al text per evitar el desbordament i millorar l'experiència d'usuari en mòbils.
- **Venciment de tasques (Millora de precisió):**
  - S'ha corregit la comparació de la data de venciment perquè compari dates locals a la mitjanit (`00:00:00`), de manera que les tasques no es marquin com a vençudes fins que el dia en qüestió hagi finalitzat completament.

### Afegit
- **Edició de tasques en línia:**
  - S'ha implementat la funcionalitat d'editar tasques. En fer clic a la icona del llapis `✏️`, el text es converteix en un input de text enfocat automàticament.
  - S'han afegit botons d'acció per Desar (`✓`) i Cancel·lar (`✗`).
  - Desar els canvis desa les dades en l'estat i a `localStorage`, i re-renderitza respectant qualsevol filtre de cerca actiu.
  - S'han afegit dreceres de teclat de manera que en prémer **Enter** es desen els canvis i en prémer **Escape** es cancel·la l'edició.
