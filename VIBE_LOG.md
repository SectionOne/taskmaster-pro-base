# VIBE_LOG.md

Diari d'ús de Cursor durant la resolució de TaskMaster Pro.

> Nota: revisa i ajusta aquest document amb els teus detalls reals abans d'entregar-lo.

## Quins prompts he fet servir per diagnosticar cada bug?

- **Bug 1 (comptador):** "El comptador de tasques pendents sempre mostra 0 encara que hi hagi tasques. Mira `updatePendingCount()` a `script.js` i digues per què." Cursor va detectar de seguida que la variable estava fixada a `0` en comptes de comptar les tasques no completades.
- **Bug 2 (persistència):** "Quan marco una tasca com a completada i recarrego, es perd l'estat. Revisa com es guarda i es carrega al `localStorage`." Va identificar que el listener del checkbox no cridava `saveTasks()` i que `loadTasks()` estava buida.
- **Bug 3 (responsive):** "En pantalles de menys de 600px les tasques surten del marge i els botons se superposen. Què falta al `@media` de `styles.css`?" Va veure que faltaven regles per a `.task-item` dins de la media query.

## La IA va al·lucinar (va donar respostes incorrectes)? Com ho vaig solucionar?

Sí, un parell de vegades:

- En un moment em va suggerir crear una funció `getPendingCount()` nova i cridar-la des de diversos llocs, quan en realitat ja existia `updatePendingCount()` i només calia arreglar una línia. Ho vaig detectar llegint el codi i li vaig dir que reutilitzés la funció existent.
- Per a l'edició de tasques, en una primera versió em va proposar desar directament amb el text sense fer `trim()` ni comprovar que no fos buit, cosa que permetia deixar tasques sense text. Ho vaig corregir afegint la validació `if (newText === '') return;`.

## Què vaig haver de corregir manualment i per què?

- Vaig afegir el suport de tecles **Enter** (desar) i **Escape** (cancel·lar) a l'edició, perquè la primera versió només tenia els botons ✓/✗ i era menys còmode.
- Vaig ajustar les regles CSS de mòbil (`word-break`, `flex-wrap`) perquè el text llarg no trenqués el disseny.

## Quin va ser el prompt més útil que vaig fer servir?

El de l'edició de tasques: "Implementa l'edició en línia d'una tasca: en fer clic a ✏️ el text passa a ser un input amb botons desar (✓) i cancel·lar (✗); en desar actualitza el `localStorage` i respecta el filtre de cerca actiu." Va generar gairebé tota la funció `startEditing()` d'una tirada, i només vaig haver de polir la validació i les dreceres de teclat.
