# Diari d'Ús d'Antigravity

Aquest document resumeix com s'ha utilitzat l'eina de programació assistida per IA **Antigravity** durant el desenvolupament i correcció del projecte **TaskMaster Pro**.

---

### 1. Quins prompts has fet servir per diagnosticar cada bug?

*   **Comptador de tasques (Bug #1):**
    *   *Prompt:* `"El contador de tareas pendientes que se muestra en la parte superior ("Tasques pendents: X") siempre muestra 0, sin importar cuántas tareas haya en la lista. [Instruccions detallades...]"`
    *   *Ús:* S'ha utilitzat per assenyalar la localització del bug a `updatePendingCount()` i descriure el comportament desitjat (filtratge dinàmic de tasques no completades).
*   **Persistència a localStorage (Bug #2):**
    *   *Prompt:* `"Corrige el bug en el guardado de los estados de las tareas. Al marcar o desmarcar la casilla de completado, el cambio debe ser persistente (guardarse en localStorage) para que se mantenga al recargar la página."`
    *   *Ús:* Va identificar el punt exacte de fallada en el flux de canvi d'estat del checkbox i la càrrega inicial incompleta a `loadTasks()`.
*   **Disseny responsiu mòbil (Bug #3):**
    *   *Prompt:* `"adapta styles.css para que el diseño sea responsivo para pantallas de menos de 600 px."`
    *   *Ús:* Va servir per expandir la secció de media query buida a `styles.css` amb regles adequades per a flex-wrap, botons al 100% d'amplada i inputs apilats.
*   **Venciment de tasques al final del dia:**
    *   *Prompt:* `"si implenta ese cambio, las tareas deben vencerse al final del dia."`
    *   *Ús:* Va guiar la modificació de la comparació de dates per evitar que les tasques es consideressin vençudes a mitjanit UTC o durant el propi dia de venciment.

---

### 2. La IA va al·lucinar (va donar respostes incorrectes)? Com ho vas solucionar?

*   **Problema de llibreria interna (`modern-web-guidance`):**
    *   *Detall:* La comanda d'anàlisi de codi modern va fallar internament amb un error de tipus de dada (`TypeError [ERR_INVALID_ARG_TYPE]`).
    *   *Solució:* Es va optar per resoldre els canvis utilitzant codi JavaScript estàndard segur i provat sense dependre del motor de cerca de guies de bones pràctiques del plugin.

---

### 3. Què vas haver de corregir manualment i per què?

*   **Lògica de dates (mitjanit local vs UTC):**
    *   *Motiu:* El codi previ feia `new Date(task.dueDate) < new Date()`. Això provocava que a causa de la diferència horària, les tasques s'automarqueren com a vençudes immediatament en arribar al dia de venciment o segons la zona horària UTC.
    *   *Correcció:* Es va corregir manualment la cadena de data concatenant `"T00:00:00"` per forçar la zona horària local de l'usuari, i es va reiniciar l'hora d'avui a les zero hores (`today.setHours(0, 0, 0, 0)`) per permetre que la comparació fos justa i només considerés com a vençudes les dates d'ahir o anteriors.

---

### 4. Quin va ser el prompt més útil que vas fer servir?

El prompt més útil va ser:
> *"Agrega la siguiente funcionalidad a la accion de editar tasques: En fer clic al botó d'editar, el text de la tasca es converteix en un camp input editable. Hi ha un botó per desar els canvis (✓) i un per cancel·lar ( ✗ ). En desar, la tasca s'actualitza a la llista i es guarda a localStorage. L'edició ha de respectar el filtre de cerca actiu."*

**Per què?** 
Perquè definia d'una sola vegada tot el flux de treball funcional i les dependències d'estat de la interfície de manera molt acotada (comportament visual, botons, persistència de dades en memòria i a disc, i compatibilitat amb els filtres actius). Això va permetre a la IA dissenyar l'estructura completa de la funció `isEditing` a `renderTasks()` sense trencar les funcionalitats ja existents.
