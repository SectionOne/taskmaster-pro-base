# Vibe Log — TaskMaster Pro

Aquest document registra com he utilitzat Cursor per diagnosticar, corregir i ampliar l'aplicació TaskMaster Pro.

---

## Sessió 1 — Diagnòstic inicial

### Objectiu

Analitzar l'estructura del projecte i identificar les causes dels tres bugs abans de modificar el codi.

### Eina utilitzada

Cursor en mode **Ask**.

### Prompt utilitzat

```text
Analitza aquest projecte TaskMaster Pro sense modificar cap fitxer encara.

Necessito que:

1. Identifiquis l'estructura del projecte i la responsabilitat de cada fitxer.
2. Expliquis com es creen, es renderitzen i es guarden actualment les tasques.
3. Localitzis el codi relacionat amb:
   - el comptador de tasques pendents;
   - el checkbox de tasca completada;
   - localStorage;
   - el disseny responsive.
4. Proposis una hipòtesi concreta per a cadascun dels tres bugs.
5. Indiquis quines funcions o selectors s'haurien de revisar.
6. Proposis un ordre de correcció i un pla de proves.

No implementis encara les solucions i no reescriguis tota l'aplicació. Vull primer un diagnòstic justificat basat en el codi existent.
```

### Resposta obtinguda

Cursor va identificar les causes següents:

- `updatePendingCount()` assignava sempre el valor `0`.
- L'esdeveniment `change` del checkbox modificava l'estat de la tasca, però no el guardava a `localStorage`.
- `loadTasks()` no recuperava les dades guardades a `localStorage`.
- La media query per a mòbil no contenia regles suficients per adaptar les tasques.
- El botó d'edició només mostrava un missatge provisional.

Cursor també va proposar corregir primer la persistència, després el comptador i finalment el disseny responsive.

### Verificació manual del diagnòstic

Després de rebre la resposta de Cursor, vaig revisar directament els fitxers del projecte abans d'acceptar el diagnòstic.

Vaig comprovar que:

- `updatePendingCount()` assignava literalment el valor `0` i no calculava les tasques pendents.
- L'esdeveniment `change` del checkbox actualitzava `task.completed`, però no executava `saveTasks()`.
- `loadTasks()` només executava `renderTasks()` i no utilitzava `localStorage.getItem()`.
- La media query per a pantalles de menys de 600 píxels no contenia regles per adaptar `.task-item` ni `.task-actions`.

Per tant, les observacions principals de Cursor coincidien amb el codi existent.

### Al·lucinacions o errors de la IA

En aquesta fase no vaig detectar cap al·lucinació ni cap afirmació incorrecta. Tot i això, vaig verificar manualment el diagnòstic per no acceptar automàticament la resposta de la IA.

### Aprenentatge

El diagnòstic inicial em va permetre entendre el flux de dades de l'aplicació abans de modificar-la. També em va ajudar a separar el Bug 2 en dos problemes diferents: guardar els canvis i recuperar-los durant la càrrega inicial.

---

## Sessió 2 — Correcció del Bug 2: persistència amb localStorage

### Objectiu

Aconseguir que les tasques i el seu estat de completada es mantinguessin després de recarregar la pàgina.

La correcció es va dividir en dos passos:

1. Recuperar les tasques guardades durant la càrrega inicial.
2. Guardar l'estat cada vegada que es marca o desmarca un checkbox.

---

### Pas 1 — Càrrega de tasques des de localStorage

#### Eina utilitzada

Cursor amb `Cmd+K` sobre la funció `loadTasks()`.

#### Prompt utilitzat

```text
Modifica únicament la funció loadTasks() seleccionada.

Requisits:

- Llegeix la clau "tasks" de localStorage.
- Si hi ha dades guardades, converteix-les amb JSON.parse.
- Comprova que el resultat sigui un array abans d'assignar-lo a tasks.
- Si no hi ha dades guardades, conserva les tasques inicials existents.
- Si les dades no són JSON vàlid, evita que l'aplicació es trenqui i mostra un console.warn.
- Crida renderTasks() al final.

No modifiquis cap altra funció ni implementis altres bugs o funcionalitats.
Mantén el codi senzill i coherent amb l'estil actual del projecte.
```

#### Proposta generada per Cursor

Cursor va modificar `loadTasks()` perquè:

- llegís la clau `tasks` de `localStorage`;
- convertís les dades amb `JSON.parse`;
- comprovés el resultat amb `Array.isArray`;
- conservés les tasques inicials si no hi havia dades vàlides;
- controlés possibles errors amb `try/catch`;
- executés `renderTasks()` al final.

#### Verificació del canvi

Abans d'acceptar-lo vaig comprovar que:

- només modificava `loadTasks()`;
- utilitzava `localStorage.getItem('tasks')`;
- utilitzava `JSON.parse`;
- comprovava que les dades fossin un array;
- mostrava un `console.warn` si les dades eren incorrectes;
- mantenia `renderTasks()` al final.

La proposta complia tots els requisits del prompt i vaig acceptar-la.

#### Prova realitzada

1. Vaig afegir una tasca nova.
2. Vaig recarregar la pàgina amb `F5`.
3. La tasca va continuar apareixent després de la recàrrega.

#### Resultat

La prova es va superar. `loadTasks()` recuperava correctament les tasques guardades a `localStorage`.

---

### Pas 2 — Persistència de l'estat del checkbox

#### Eina utilitzada

Cursor amb `Cmd+K` sobre l'esdeveniment `change` del checkbox.

#### Prompt utilitzat

```text
Modifica únicament aquest event listener del checkbox.

Després d'actualitzar task.completed, crida saveTasks() abans de renderTasks()
perquè l'estat completat es guardi a localStorage.

No modifiquis cap altra funció ni cap altra part del projecte.
```

#### Canvi proposat per Cursor

Cursor va afegir `saveTasks()` després d'actualitzar `task.completed` i abans de tornar a renderitzar la llista.

L'ordre resultant va ser:

```js
task.completed = checkbox.checked;
saveTasks();
renderTasks();
```

#### Verificació del canvi

Abans d'acceptar-lo vaig comprovar que:

- només modificava l'esdeveniment `change` del checkbox;
- mantenia l'actualització de `task.completed`;
- desava l'array actualitzat a `localStorage`;
- mantenia la crida a `renderTasks()`;
- respectava l'ordre actualitzar, desar i renderitzar.

La proposta era correcta i vaig acceptar-la.

#### Prova realitzada

1. Vaig marcar una tasca com a completada.
2. Vaig recarregar la pàgina amb `F5`.
3. La tasca va continuar marcada com a completada.
4. Vaig desmarcar la mateixa tasca.
5. Vaig recarregar novament la pàgina.
6. La tasca va continuar apareixent com a pendent.

#### Resultat

Les proves es van superar.

L'esdeveniment `change` del checkbox actualitza `task.completed`, desa l'array amb `saveTasks()` i torna a renderitzar la llista. Posteriorment, `loadTasks()` recupera aquest estat des de `localStorage`.

Per tant, el **Bug 2 queda resolt i verificat**.

### Al·lucinacions o errors de la IA

En aquesta sessió no vaig detectar cap al·lucinació. Cursor va respectar l'abast dels dos prompts i no va modificar altres funcions.

### Aprenentatge

Dividir el bug en dos canvis petits va facilitar les proves i va permetre identificar clarament què resolia cada modificació. També vaig comprovar que guardar dades i carregar-les són responsabilitats diferents i que totes dues són necessàries per aconseguir una persistència completa.

---

## Sessió 3 — Correcció del Bug 1: comptador de tasques pendents

### Objectiu

Corregir el comptador perquè mostrés el nombre real de tasques pendents i s'actualitzés després de cada acció.

### Diagnòstic previ

Durant el diagnòstic inicial vaig comprovar que `updatePendingCount()` assignava literalment el valor `0` i no calculava el nombre de tasques pendents.

### Eina utilitzada

Cursor amb `Cmd+K` sobre la funció `updatePendingCount()`.

### Prompt utilitzat

```text
Modifica únicament la funció updatePendingCount() seleccionada.

Calcula el nombre de tasques pendents filtrant l'array tasks i comptant només
les tasques que tenen completed igual a false.

El comptador ha de reflectir totes les tasques pendents, independentment del
filtre de cerca actiu.

Actualitza el text de l'element amb id "pendingCount" amb el resultat.

No modifiquis cap altra funció ni cap altra part del projecte.
```

### Canvi proposat per Cursor

Cursor va substituir el valor fix `0` per un recompte de les tasques que no estan completades:

```js
const pendingCount = tasks.filter(task => task.completed === false).length;
document.getElementById('pendingCount').textContent = pendingCount;
```

### Verificació del canvi

Abans d'acceptar-lo vaig comprovar que:

- només modificava la funció `updatePendingCount()`;
- comptava les tasques amb `completed === false`;
- utilitzava l'array complet `tasks`;
- no depenia de les tasques visibles després d'aplicar el filtre de cerca;
- actualitzava l'element `#pendingCount`.

La proposta era correcta i vaig acceptar-la.

### Proves realitzades

1. Vaig comprovar que el valor inicial coincidia amb el nombre de tasques pendents.
2. Vaig marcar una tasca com a completada i el comptador va disminuir en una unitat.
3. Vaig desmarcar-la i el comptador va augmentar en una unitat.
4. Vaig afegir una tasca nova i el comptador va augmentar.
5. Vaig eliminar una tasca pendent i el comptador va disminuir.
6. Vaig aplicar un filtre de cerca que amagava algunes tasques i el comptador va continuar mostrant el total de pendents.
7. Vaig recarregar la pàgina i el comptador es va mantenir correcte segons les dades recuperades de `localStorage`.

### Resultat

Totes les proves es van superar. El comptador es recalcula correctament després d'afegir, eliminar, completar, descompletar, cercar i recarregar les tasques.

Per tant, el **Bug 1 queda resolt i verificat**.

### Al·lucinacions o errors de la IA

En aquesta sessió no vaig detectar cap al·lucinació. Cursor va aplicar una solució mínima, correcta i limitada a la funció seleccionada.

### Aprenentatge

Vaig comprovar que el comptador no necessita un estat independent. Es pot calcular directament a partir de l'array `tasks`, evitant que el valor mostrat quedi desincronitzat respecte de les dades reals.

