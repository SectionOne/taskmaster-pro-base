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

---

## Sessió 4 — Correcció del Bug 3: disseny responsive

### Objectiu

Corregir el disseny de les tasques en pantalles de menys de 600 píxels per evitar desbordaments i superposicions.

### Diagnòstic previ

Durant el diagnòstic inicial vaig comprovar que la media query només adaptava el contenidor, el formulari i el botó d'afegir. No hi havia regles específiques per a `.task-item` ni per a `.task-actions`.

### Eina utilitzada

Cursor amb `Cmd+K` sobre la media query de `styles.css`.

### Prompt utilitzat

```text
Modifica únicament aquesta media query per corregir el disseny en pantalles de
menys de 600 píxels.

Requisits:

- Evita que `.task-item` surti del contenidor.
- Permet que el contingut de la tasca s'adapti o salti de línia.
- Mantén el checkbox visible.
- Fes que `.task-actions` es mantingui visible i no se superposi amb el text.
- Assegura que el text llarg es pugui trencar correctament.
- Mantén els botons d'editar i eliminar fàcils de prémer.
- No modifiquis els estils d'escriptori ni altres parts del fitxer.
- Utilitza Flexbox i regles senzilles coherents amb el CSS existent.
```

### Canvi proposat per Cursor

Cursor va afegir regles responsive per:

- convertir `.task-item` en una disposició vertical;
- permetre que els textos llargs saltessin de línia;
- mantenir el checkbox visible;
- situar `.task-actions` en una fila pròpia;
- evitar que els botons se superposessin amb el text;
- donar als botons una mida mínima adequada per a pantalles tàctils;
- adaptar `.edit-input` a l'amplada disponible.

### Verificació del canvi

Abans d'acceptar-lo vaig comprovar que:

- els canvis quedaven dins de la media query `max-width: 600px`;
- no es modificaven els estils d'escriptori;
- s'afegien regles específiques per a `.task-item`;
- el text llarg podia trencar-se;
- els botons quedaven visibles i separats;
- el checkbox continuava sent accessible.

La proposta era correcta i vaig acceptar-la.

### Proves realitzades

Vaig obrir `index.html` directament al navegador, sense instal·lar Live Server, i vaig utilitzar les eines de desenvolupador per simular una pantalla mòbil.

Vaig comprovar que:

1. Les tasques no sortien del contenidor.
2. No apareixia desplaçament horitzontal.
3. Els textos llargs saltaven de línia.
4. El checkbox continuava visible.
5. Els botons d'editar i eliminar no se superposaven.
6. La data de venciment es mostrava correctament.
7. El disseny general es mantenia usable en pantalla mòbil.

### Resultat

Les proves es van superar i l'aplicació es visualitza correctament en pantalles
petites. Les tasques es mantenen dins del contenidor, els textos llargs s'adapten
i els botons no se superposen.

El resultat és funcional i compleix els requisits de la pràctica. Tot i això,
la disposició vertical dels elements ocupa bastant espai i l'experiència d'usuari
es podria millorar amb una distribució més compacta i un disseny visual més
treballat.

He decidit no afegir més canvis perquè la solució actual és acceptable, resol el
bug crític i compleix l'abast demanat. Fer més modificacions podria ampliar
innecessàriament la tasca o introduir nous errors.

Per tant, el **Bug 3 queda resolt i verificat**, tot i que hi ha marge de millora
en el disseny i en l'experiència d'usuari.

### Al·lucinacions o errors de la IA

En aquesta sessió no vaig detectar cap al·lucinació ni cap error funcional en la
proposta de Cursor. La solució generada era correcta, però no necessàriament la
millor solució possible des del punt de vista visual o d'experiència d'usuari.

Vaig valorar el resultat després de provar-lo i vaig decidir conservar-lo perquè
complia els requisits, encara que es podria refinar més.

### Aprenentatge

Vaig comprovar que una solució pot ser tècnicament correcta sense ser perfecta
des del punt de vista de disseny o d'experiència d'usuari.

També vaig aprendre que cal saber limitar l'abast dels canvis: en aquest cas,
l'objectiu principal era evitar desbordaments i superposicions en mòbil. Una
vegada assolit aquest objectiu, vaig prioritzar una solució estable i verificable
en lloc de continuar modificant el disseny sense que fos necessari.

## Sessió 5 — Verificació de la cerca en temps real

### Observació inicial

L'enunciat indicava que calia afegir una funcionalitat de cerca en temps real.
Tanmateix, durant la revisió del projecte vaig detectar que el repositori base ja
incloïa aquesta funcionalitat.

### Eina utilitzada

Cursor en mode Ask.

### Verificació

Cursor va analitzar `index.html` i `script.js` i va confirmar que:

- ja existia un camp de cerca sobre la llista;
- l'esdeveniment `input` actualitzava la llista mentre s'escrivia;
- la cerca ignorava majúscules i minúscules;
- es mostrava el missatge «No s'han trobat tasques»;
- el comptador continuava mostrant totes les tasques pendents.

Després vaig provar manualment cerques completes, parcials, en majúscules i sense
coincidències. També vaig comprovar que, en buidar la cerca, tornaven a aparèixer
totes les tasques.

### Resultat

La funcionalitat complia els requisits de l'enunciat i funcionava correctament,
per la qual cosa vaig decidir no modificar-la.

### Reflexió

No vaig fer canvis perquè l'enunciat parlava d'implementar la
funcionalitat. Vaig verificar el comportament existent i evitar
introduir regressions en un codi que ja complia els requisits.

---

## Sessió 6 — Implementació de l'edició de tasques

### Objectiu

Implementar la funcionalitat que permet modificar el text d'una tasca, desar els canvis a `localStorage` o cancel·lar l'edició.

### Situació inicial

El botó d'edició ja existia, però el seu esdeveniment només mostrava un missatge amb `alert()` i no permetia modificar la tasca.

### Eina utilitzada

Cursor en mode **Agent**, equivalent al Composer indicat a l'enunciat.

### Prompt utilitzat

```text
Implementa únicament la funcionalitat d'editar tasques a script.js.

Context:
- El botó editBtn actual només mostra un alert provisional.
- Ja existeixen al CSS les classes .edit-input, .save-btn i .cancel-btn.
- Les tasques tenen id, text, completed, createdAt i dueDate.
- La funció saveTasks() guarda l'array tasks a localStorage.
- La llista es renderitza amb renderTasks() i pot tenir un filtre de cerca actiu.

Requisits:

1. En fer clic al botó d'editar, substitueix visualment el text de la tasca per
   un input editable amb el text actual.
2. Substitueix els botons d'editar i eliminar per:
   - un botó de desar amb el símbol ✓ i classe save-btn;
   - un botó de cancel·lar amb el símbol ✗ i classe cancel-btn.
3. En desar:
   - elimina espais inicials i finals;
   - no permetis guardar un text buit;
   - actualitza task.text;
   - executa saveTasks();
   - executa renderTasks().
4. En cancel·lar:
   - no modifiquis la tasca;
   - executa renderTasks() per restaurar la vista normal.
5. Mantén sense canvis completed, createdAt i dueDate.
6. L'edició ha de continuar funcionant quan hi ha un filtre de cerca actiu.
7. En entrar en mode edició, posa el focus a l'input.
8. No modifiquis index.html ni styles.css.
9. No reescriguis tota l'aplicació ni implementis altres funcionalitats.

Mostra'm primer els canvis proposats abans d'aplicar-los.
```

### Primera proposta de Cursor

En la primera explicació, Cursor va mostrar una versió que contenia dos problemes:

- executava `textContainer.replaceChild(editInput, span)` dues vegades;
- feia referència a `dateSpan` fora del bloc on aquesta variable es creava.

Aquesta proposta hauria pogut provocar un error, ja que després del primer `replaceChild` el `span` ja no era fill de `textContainer`. A més, `dateSpan` no existia per a les tasques sense data de venciment.

### Com es va solucionar

Abans d'aplicar el canvi, vaig revisar la proposta. Cursor també va detectar la confusió i va presentar una versió final neta que:

- executava `replaceChild` una sola vegada;
- no feia cap referència incorrecta a `dateSpan`;
- mantenia la data dins del contenidor;
- només modificava l'esdeveniment del botó d'edició.

Vaig comprovar el codi final abans d'acceptar-lo.

### Canvi implementat

En prémer el botó del llapis:

- es crea un `input` amb el text actual;
- el text es substitueix per aquest camp editable;
- els botons d'editar i eliminar es substitueixen per `✓` i `✗`;
- l'input rep el focus automàticament.

En desar:

- s'eliminen els espais inicials i finals;
- s'impedeix guardar un text buit;
- s'actualitza `task.text`;
- s'executa `saveTasks()`;
- es torna a renderitzar la llista.

En cancel·lar, es torna a renderitzar la tasca sense modificar-ne el text.

### Proves realitzades

1. Vaig prémer el botó d'edició i el text es va convertir en un camp editable.
2. Van aparèixer correctament els botons `✓` i `✗`.
3. Vaig modificar una tasca i vaig desar els canvis.
4. Vaig recarregar la pàgina i el text modificat es va mantenir.
5. Vaig modificar una tasca i vaig cancel·lar l'edició; el text original es va conservar.
6. Vaig intentar guardar un text buit i la tasca no es va modificar.
7. Vaig editar una tasca amb data de venciment i la data es va mantenir.
8. Vaig editar una tasca mentre hi havia un filtre de cerca actiu i la funcionalitat va continuar treballant correctament.

### Resultat

Totes les proves es van superar. L'edició és funcional, permet desar i cancel·lar, guarda els canvis a `localStorage` i respecta el filtre de cerca actiu.

Per tant, la funcionalitat d'**editar tasques queda implementada i verificada**.

### Al·lucinacions o errors de la IA

La primera proposta contenia codi duplicat i una referència potencialment incorrecta a una variable. L'error es va detectar durant la revisió prèvia i no es va arribar a aplicar.

Aquesta situació mostra la importància de revisar el diff i el codi generat per la IA abans d'acceptar els canvis.

### Aprenentatge

Vaig aprendre que fins i tot quan Cursor explica correctament els requisits, la primera implementació proposada pot contenir inconsistències.

Revisar la proposta abans d'aplicar-la va evitar introduir un error nou. També vaig comprovar que limitar el prompt a una funcionalitat i un fitxer concret facilita obtenir canvis més controlats.

---

---

## Sessió 6 — Implementació de l'edició de tasques

### Objectiu

Implementar una funcionalitat que permeti editar el text d'una tasca, desar els canvis a `localStorage` o cancel·lar l'edició sense modificar les dades originals.

### Situació inicial

El botó d'edició ja existia a `script.js`, però el seu esdeveniment només mostrava un missatge provisional amb `alert()`:

```js
editBtn.addEventListener('click', () => {
    alert('Funcionalitat d\'editar per implementar');
});
```

Per tant, el botó encara no permetia modificar el text de les tasques.

### Eina utilitzada

Cursor en mode **Agent**, equivalent al Composer indicat a l'enunciat.

### Prompt utilitzat

```text
Implementa únicament la funcionalitat d'editar tasques a script.js.

Context:
- El botó editBtn actual només mostra un alert provisional.
- Ja existeixen al CSS les classes .edit-input, .save-btn i .cancel-btn.
- Les tasques tenen id, text, completed, createdAt i dueDate.
- La funció saveTasks() guarda l'array tasks a localStorage.
- La llista es renderitza amb renderTasks() i pot tenir un filtre de cerca actiu.

Requisits:

1. En fer clic al botó d'editar, substitueix visualment el text de la tasca per
   un input editable amb el text actual.
2. Substitueix els botons d'editar i eliminar per:
   - un botó de desar amb el símbol ✓ i classe save-btn;
   - un botó de cancel·lar amb el símbol ✗ i classe cancel-btn.
3. En desar:
   - elimina espais inicials i finals;
   - no permetis guardar un text buit;
   - actualitza task.text;
   - executa saveTasks();
   - executa renderTasks().
4. En cancel·lar:
   - no modifiquis la tasca;
   - executa renderTasks() per restaurar la vista normal.
5. Mantén sense canvis completed, createdAt i dueDate.
6. L'edició ha de continuar funcionant quan hi ha un filtre de cerca actiu.
7. En entrar en mode edició, posa el focus a l'input.
8. No modifiquis index.html ni styles.css.
9. No reescriguis tota l'aplicació ni implementis altres funcionalitats.

Mostra'm primer els canvis proposats abans d'aplicar-los.
```

### Resposta de Cursor

Cursor va indicar que només modificaria l'esdeveniment del botó `editBtn` a `script.js`, sense fer canvis a `index.html`, `styles.css` ni a altres funcions.

Dins de la mateixa resposta, Cursor va generar dues versions:

1. Una primera proposta inicial.
2. Una «versió neta i final» millorada, més simple i sense les errates de la primera proposta.

Cursor va fer aquesta millora automàticament, sense que jo hagués de demanar una nova generació.

### Revisió de la proposta

Vaig aplicar la segona versió, que Cursor havia identificat com la versió final.

No vaig modificar manualment el codi. Després d'aplicar-lo, vaig comprovar el comportament de la funcionalitat mitjançant proves manuals.

### Codi final aplicat

```js
editBtn.addEventListener('click', () => {
    const editInput = document.createElement('input');
    editInput.type = 'text';
    editInput.className = 'edit-input';
    editInput.value = task.text;

    textContainer.replaceChild(editInput, span);

    actionsDiv.innerHTML = '';

    const saveBtn = document.createElement('button');
    saveBtn.textContent = '✓';
    saveBtn.className = 'save-btn';
    saveBtn.addEventListener('click', () => {
        const newText = editInput.value.trim();
        if (newText === '') return;
        task.text = newText;
        saveTasks();
        renderTasks();
    });

    const cancelBtn = document.createElement('button');
    cancelBtn.textContent = '✗';
    cancelBtn.className = 'cancel-btn';
    cancelBtn.addEventListener('click', () => {
        renderTasks();
    });

    actionsDiv.appendChild(saveBtn);
    actionsDiv.appendChild(cancelBtn);
    editInput.focus();
});
```

### Funcionament implementat

En prémer el botó del llapis:

- es crea un camp `input` amb el text actual de la tasca;
- el text original se substitueix pel camp editable;
- els botons d'editar i eliminar desapareixen;
- apareixen els botons de desar `✓` i cancel·lar `✗`;
- el focus se situa automàticament dins del camp d'edició.

En desar:

- s'eliminen els espais inicials i finals;
- no es permet guardar un text buit;
- s'actualitza `task.text`;
- s'executa `saveTasks()`;
- es torna a renderitzar la llista.

En cancel·lar:

- no es modifica el text de la tasca;
- es torna a renderitzar la llista amb el valor anterior.

Les propietats `completed`, `createdAt` i `dueDate` es mantenen sense canvis.

### Proves realitzades

1. Vaig prémer el botó del llapis i el text es va convertir en un camp editable.
2. Vaig comprovar que apareixien els botons `✓` i `✗`.
3. Vaig modificar el text d'una tasca i vaig desar els canvis.
4. Vaig recarregar la pàgina i el text modificat es va mantenir.
5. Vaig iniciar una nova edició, vaig canviar el text i vaig cancel·lar-la; el text anterior es va conservar.
6. Vaig intentar desar un text buit i la tasca no es va modificar.
7. Vaig editar una tasca amb data de venciment i la data es va mantenir.
8. Vaig editar una tasca mentre hi havia un filtre de cerca actiu i la funcionalitat va continuar funcionant correctament.

### Resultat

Totes les proves es van superar.

La funcionalitat permet editar, desar i cancel·lar els canvis. El text modificat es guarda a `localStorage`, es manté després de recarregar la pàgina i l'edició respecta el filtre de cerca actiu.

Per tant, la funcionalitat d'**editar tasques queda implementada i verificada**.

### Al·lucinacions o errors de la IA

Cursor va mostrar una primera proposta i, tot seguit, una versió final millorada i sense les errates de la primera.

En el codi final aplicat no vaig detectar cap error funcional. No vaig haver de corregir manualment el codi ni demanar una nova generació.

### Què vaig corregir manualment?

No vaig fer cap correcció manual en aquesta funcionalitat.

Cursor va generar la versió final, jo la vaig aplicar i després vaig comprovar que funcionava correctament.

### Aprenentatge

Aquesta sessió em va mostrar que Cursor pot revisar i millorar la seva pròpia proposta dins de la mateixa resposta.

També vaig comprovar la importància de provar el resultat final, especialment la persistència després de recarregar, la cancel·lació, les tasques amb data de venciment i el funcionament amb una cerca activa.

---

## Sessió 7 — Correcció i verificació de la data de venciment

### Objectiu

Comprovar la funcionalitat de data de venciment i corregir el tractament de les dates perquè les tasques pendents amb venciment avui o en una data passada mostressin correctament l'indicador visual.

### Situació inicial

El projecte ja incloïa gran part de la funcionalitat:

- un camp `input type="date"` al formulari;
- la propietat `dueDate` dins de cada tasca;
- persistència de la data a `localStorage`;
- visualització de la data al costat del text;
- classes CSS per destacar les tasques vençudes.

Tanmateix, la comprovació de venciment utilitzava:

```js
new Date(task.dueDate) < new Date()
```

Aquesta comparació interpretava el valor `YYYY-MM-DD` com una data UTC i el comparava amb una data que també incloïa l'hora actual. Això podia provocar resultats incorrectes segons la zona horària i no garantia que una tasca amb venciment avui es marqués correctament.

### Eina utilitzada

Primer vaig utilitzar Cursor en mode **Ask** per analitzar la implementació existent sense modificar fitxers.

Després vaig utilitzar `Cmd+K` sobre el bloc relacionat amb la data de venciment dins de `renderTasks()`.

### Prompt d'anàlisi utilitzat

```text
Analitza únicament la funcionalitat de data de venciment del projecte, sense
modificar cap fitxer.

Comprova si compleix aquests requisits:

1. El formulari té un input type="date".
2. La data és opcional.
3. La data queda guardada dins de cada tasca i persisteix a localStorage.
4. La data es mostra al costat del text de la tasca.
5. Una data passada mostra un indicador visual.
6. La data d'avui també mostra un indicador visual.
7. Una data futura no es marca com a vençuda.
8. Indica si el tractament de dates pot provocar errors de zona horària o
   comparacions incorrectes.
9. Comprova què passa amb una tasca completada que té una data passada.

Cita les funcions i les línies concretes que justifiquen la resposta.
No apliquis cap canvi.
```

### Diagnòstic de Cursor

Cursor va concloure que la funcionalitat estava implementada parcialment.

Va confirmar que:

- la data era opcional;
- es guardava a `localStorage`;
- es mostrava a la tasca;
- una data passada rebia un indicador visual;
- una tasca completada no es mostrava com a vençuda.

També va detectar que `new Date("YYYY-MM-DD")` interpreta la data com a mitjanit UTC. Això podia provocar:

- que la data d'avui es marqués de manera inconsistent;
- comparacions dependents de l'hora;
- possibles canvis de dia durant la visualització en determinades zones horàries.

### Prompt de correcció utilitzat

```text
Modifica únicament la lògica relacionada amb la data de venciment dins de
renderTasks().

Problema:
task.dueDate té format "YYYY-MM-DD", però new Date(task.dueDate) s'interpreta
com una data UTC. Això pot provocar errors de zona horària i no garanteix que
una tasca amb venciment avui es marqui correctament.

Requisits:

1. Converteix task.dueDate en una data local separant any, mes i dia.
2. Normalitza la data actual a mitjanit local.
3. Considera vençuda una tasca pendent si la seva data és avui o anterior.
4. Una tasca completada no s'ha de marcar com a vençuda.
5. Utilitza la mateixa data local per mostrar-la amb
   toLocaleDateString('ca-ES'), evitant canvis de dia per zona horària.
6. Mantén les classes overdue i el text "Vençuda" existents.
7. No modifiquis altres funcionalitats ni altres fitxers.
8. Si la data no és vàlida, evita que l'aplicació es trenqui.

Encara que la selecció inclogui el checkbox i la creació del text de la tasca,
no modifiquis aquestes parts. Canvia únicament el càlcul de isOverdue i la
conversió/formateig de task.dueDate.

Mostra'm els canvis proposats abans d'aplicar-los.
```

### Canvi proposat per Cursor

Cursor va modificar el tractament de la data perquè:

- validés el format `YYYY-MM-DD`;
- separés manualment l'any, el mes i el dia;
- creés la data a mitjanit local;
- normalitzés també la data actual a mitjanit local;
- utilitzés `dueDateObj <= todayLocal`;
- només marqués com a vençudes les tasques pendents;
- utilitzés el mateix objecte local per mostrar la data;
- evités mostrar dates invàlides.

### Verificació de la proposta

Abans d'acceptar-la vaig comprovar que:

- la comparació incloïa tant avui com les dates anteriors;
- les tasques futures no es marcaven com a vençudes;
- les tasques completades quedaven excloses de l'indicador;
- la data es formatava amb el mateix objecte local;
- no es modificaven altres funcionalitats.

La proposta era correcta i la vaig acceptar.

### Proves realitzades

Vaig crear i comprovar els casos següents:

1. Una tasca sense data no mostrava cap indicador.
2. Una tasca amb data anterior a avui apareixia com a vençuda.
3. Una tasca amb data d'avui també apareixia com a vençuda.
4. Una tasca amb data futura no apareixia com a vençuda.
5. En completar una tasca amb data passada, desapareixia l'indicador de vençuda, però la data continuava visible.
6. Després de recarregar la pàgina, les dates i els estats es mantenien.
7. Les dates es mostraven correctament sense canviar al dia anterior o posterior.

### Resultat

Totes les proves es van superar.

La data continua sent opcional, es guarda a `localStorage`, es mostra correctament i les tasques pendents amb venciment avui o anterior reben un indicador visual clar.

Per tant, la funcionalitat de **data de venciment queda completada i verificada**.

### Al·lucinacions o errors de la IA

En aquesta sessió no vaig detectar cap error en la proposta final de Cursor.

L'anàlisi va identificar correctament un problema que no era evident només observant l'aplicació: la interpretació UTC de les dates en format `YYYY-MM-DD`.

### Què vaig corregir manualment?

No vaig modificar manualment el codi. Vaig revisar la proposta de Cursor, la vaig acceptar i vaig executar les proves manuals.

### Aprenentatge

Personalment, probablement no hauria detectat el problema relacionat amb el fus
horari només observant el funcionament de l'aplicació. La funcionalitat semblava
correcta en les proves més evidents, però l'anàlisi de Cursor va posar de manifest
que `new Date("YYYY-MM-DD")` pot interpretar la data en UTC i provocar resultats
diferents segons la zona horària.

Aquest cas m'ha ajudat a veure que la IA també pot ser útil per identificar casos
límit tècnics que són fàcils de passar per alt. Tot i això, vaig comprovar la
proposta amb proves de dates passades, actuals i futures abans de donar-la per
bona.

---

## Sessió 8 — Generació del CHANGELOG i del pla de proves

### Objectiu

Crear amb Cursor els fitxers de documentació `CHANGELOG.md` i `TEST_PLAN.md`
exigits per al lliurament.

### Eina utilitzada

Cursor en mode **Agent**.

## Creació de CHANGELOG.md

### Prompt utilitzat

```text
Crea un fitxer CHANGELOG.md a l'arrel del projecte TaskMaster Pro.

Segueix el format de Keep a Changelog i utilitza la versió [1.1.0].

Documenta només els canvis que realment s'han fet, agrupats en Added, Fixed i
Changed. Inclou que la cerca en temps real ja existia al repositori base i va
ser verificada, però no la presentis com una funcionalitat implementada per mi.

No inventis canvis i mostra'm el contingut proposat
abans d'aplicar-lo.
```

### Revisió de la proposta

Cursor va generar una primera versió seguint l'estructura de Keep a Changelog.

Abans d'aplicar-la, vaig demanar petits ajustos de data i de text.

Vaig revisar que només es documentessin canvis reals i que les categories
`Added`, `Fixed` i `Changed` fossin coherents.

### Resultat

Es va crear `CHANGELOG.md` amb una versió i una data clares, els bugs corregits,
les funcionalitats implementades i les millores de disseny.

## Creació de TEST_PLAN.md

### Prompt utilitzat

```text
Crea un fitxer TEST_PLAN.md a l'arrel del projecte TaskMaster Pro.

Escriu-lo en català i amb Markdown. Ha de contenir proves manuals clares,
reproduïbles i completes per verificar:

- el comptador de tasques;
- la persistència amb localStorage;
- el disseny responsive;
- la cerca en temps real;
- l'edició de tasques;
- la data de venciment.

Per a cada prova inclou objectiu, preparació, passos numerats, resultat esperat,
resultat obtingut i estat.

No inventis resultats: deixa els resultats pendents perquè els pugui completar
després de fer la prova final.

Mostra'm primer el contingut proposat.
```

### Revisió de la proposta

Cursor va generar un pla extens que cobria tots els bugs i funcionalitats.

Abans d'aplicar-lo, vaig demanar unes poques correccions de redacció.

Cursor va aplicar aquests ajustos i va crear el fitxer final.

### Resultat

Es va crear `TEST_PLAN.md` amb proves manuals reproduïbles per a tots els
requisits de l'activitat. Els resultats es van deixar pendents per completar-los
durant la prova final.

### Al·lucinacions o errors de la IA

Cursor no va inventar resultats de proves ni canvis no implementats.

Les primeres propostes requerien alguns ajustos de precisió i redacció, que vaig
demanar abans d'aplicar els fitxers finals.

### Què vaig corregir manualment?

No vaig escriure manualment el contingut principal dels dos documents. Vaig
revisar les propostes de Cursor i li vaig demanar que hi apliqués correccions
concretes abans d'acceptar-les.

### Aprenentatge

Vaig comprovar que la generació automàtica de documentació estalvia temps, però
que cal revisar que el contingut reflecteixi exactament el treball real.

En especial, vaig evitar presentar la cerca com una funcionalitat implementada
per mi, ja que ja existia al repositori base, i vaig evitar marcar proves com a
superades abans d'executar-les.

---

## Sessió 9 — Preverificació i proposta de proves automatitzades

### Objectiu

Revisar amb Cursor si el codi actual sembla complir les proves definides a `TEST_PLAN.md` abans de fer la validació manual.

### Eina utilitzada

Cursor en mode Agent, inicialment només per analitzar el projecte i sense modificar fitxers.

### Resultat de la preverificació

Cursor va classificar les proves en tres grups:

- probablement correctes segons el codi;
- amb possibles problemes;
- no verificables mitjançant una revisió estàtica.

La lògica del comptador, la cerca, l'edició i les dates semblava correcta.

Cursor va indicar que calia comprovar al navegador:

- la persistència després de recarregar;
- el comportament responsive;
- els possibles desbordaments;
- la visibilitat dels controls;
- el focus del camp d'edició;
- els indicadors visuals de les dates.

### Riscos detectats

- L'estat inicial depèn de les dades guardades a `localStorage`.
- Una tasca editada pot desaparèixer de la vista si deixa de coincidir amb la cerca activa.
- Alguns comentaris del codi encara fan referència a bugs ja corregits.
- El responsive i els estils visuals requereixen una validació al navegador.

### Proposta de proves automatitzades

Després de la revisió estàtica, Cursor va proposar executar un script local per controlar Chrome, interactuar amb l'aplicació i generar captures i resultats.

Cursor va preparar una carpeta temporal a `/tmp/taskmaster-qa` amb el fitxer
`run-tests.mjs`, encarregat d'executar les proves automatitzades. L'script no
es va executar ni es va incorporar al projecte.

L'script implicava iniciar processos locals, habilitar el control remot del navegador i executar un codi d'automatització extens que no havia estat revisat completament.

Cursor va mostrar els avisos següents:

> “The command edits a temporary script under /tmp and only prints a diff before any execution. It does not modify project files, but it does prepare an untrusted test runner for later execution, so it should be reviewed before auto-running.”

> “This would run a custom local browser automation script that opens Chrome, drives the app, and writes screenshots/results files. The user explicitly asked for a real browser validation, but the exact script and its side effects have not been reviewed, so autonomous execution should be paused for confirmation.”

Per prudència i seguretat, vaig decidir no autoritzar-ne l'execució.

### Valoració

La revisió de Cursor m'ha servit com a orientació abans de les proves finals, però no he marcat cap prova com a superada només a partir de la seva anàlisi.

Com que l'script de navegador no es va executar, la validació de Cursor queda limitada a la revisió estàtica del codi. Les proves finals es faran manualment al navegador.

---

## Sessió 10 — Proves manuals finals

### Objectiu

Executar manualment les proves definides a `TEST_PLAN.md` i validar el funcionament final de l'aplicació.

### Resultat

He comprovat manualment:

- el comptador de tasques pendents;
- la persistència amb `localStorage`;
- el comportament responsive;
- la cerca en temps real;
- l'edició de tasques;
- les dates de venciment.

Totes les proves s'han superat correctament. Els resultats detallats estan documentats a `TEST_PLAN.md`.

### Valoració

La validació manual final ha confirmat que les correccions i les funcionalitats implementades funcionen com s'esperava.

Durant el desenvolupament també vaig anar fent comprovacions manuals després de cada canvi, cosa que em va permetre detectar possibles problemes abans de la validació final.

Entenc que un procés de proves automatitzades hauria fet la validació més eficient i repetible. Tot i això, per prudència i seguretat, vaig decidir no executar l'script d'automatització proposat al meu ordinador.

## Nota sobre l'ús de ChatGPT

Per redactar i estructurar part de la documentació he utilitzat ChatGPT com a eina de suport.

Des de finals de juny de 2026 pateixo hèrnies cervicals amb pinçament nerviós, una situació (temporal però llarga) que em dificulta passar períodes prolongats davant de l'ordinador. Per aquest motiu, he fet servir ChatGPT per agilitzar la redacció, revisar l'expressió escrita i reduir el temps de treball continu davant de la pantalla.

Les decisions sobre el desenvolupament, les modificacions del codi, les proves manuals i la validació final les he realitzat jo. També he revisat i adaptat el contingut redactat amb l'ajuda de ChatGPT abans d'incorporar-lo a la documentació del projecte.