# Pla de proves manuals — TaskMaster Pro

Proves manuals per verificar el comportament de l'aplicació. Completa
**Resultat obtingut** i marca l'estat després d'executar cada prova.

---

## 1. Comptador de tasques pendents

### 1.1 Valor inicial

- **Objectiu:** Verificar el valor del comptador en carregar l'aplicació.
- **Preparació:** Obrir l'aplicació amb les dades inicials del projecte (o localStorage buit / netejat segons l'estat esperat del repositori).
- **Passos:**
  1. Obrir `index.html` al navegador.
  2. Observar el text «Tasques pendents» i el valor de `#pendingCount`.
- **Resultat esperat:** El comptador mostra el nombre de tasques amb `completed: false` presents a l'array carregat (no un valor fix erroni).
- **Resultat obtingut:** _Pendent_
- **Estat:** [ ] Superada / [ ] Fallida

### 1.2 Afegir una tasca

- **Objectiu:** Comprovar que el comptador s'incrementa en afegir una tasca pendent.
- **Preparació:** Anotar el valor actual del comptador.
- **Passos:**
  1. Escriure una tasca nova al camp de text.
  2. Fer clic a «+ Afegir».
  3. Observar el comptador.
- **Resultat esperat:** El comptador augmenta en 1.
- **Resultat obtingut:** _Pendent_
- **Estat:** [ ] Superada / [ ] Fallida

### 1.3 Completar i descompletar

- **Objectiu:** Verificar que el comptador reflecteix l'estat del checkbox.
- **Preparació:** Tenir almenys una tasca pendent visible.
- **Passos:**
  1. Marcar el checkbox d'una tasca pendent.
  2. Observar el comptador.
  3. Desmarcar el mateix checkbox.
  4. Observar el comptador.
- **Resultat esperat:** En completar, el comptador disminueix en 1. En descompletar, torna a augmentar en 1.
- **Resultat obtingut:** _Pendent_
- **Estat:** [ ] Superada / [ ] Fallida

### 1.4 Eliminar

- **Objectiu:** Verificar que eliminar una tasca pendent actualitza el comptador.
- **Preparació:** Tenir almenys una tasca pendent; anotar el valor del comptador.
- **Passos:**
  1. Fer clic al botó d'eliminar (🗑️) d'una tasca pendent.
  2. Observar el comptador.
- **Resultat esperat:** El comptador disminueix en 1.
- **Resultat obtingut:** _Pendent_
- **Estat:** [ ] Superada / [ ] Fallida

### 1.5 Recarregar

- **Objectiu:** Comprovar que el comptador es recalcula correctament després de recarregar.
- **Preparació:** Deixar l'aplicació amb un nombre conegut de tasques pendents.
- **Passos:**
  1. Anotar el valor del comptador.
  2. Recarregar la pàgina (F5 / Cmd+R).
  3. Observar el comptador.
- **Resultat esperat:** El comptador mostra el mateix nombre de tasques pendents que abans de recarregar.
- **Resultat obtingut:** _Pendent_
- **Estat:** [ ] Superada / [ ] Fallida

### 1.6 Comportament amb una cerca activa

- **Objectiu:** Verificar que el comptador no es limita a les tasques visibles pel filtre.
- **Preparació:** Tenir diverses tasques pendents; anotar el total de pendents.
- **Passos:**
  1. Escriure al cercador un terme que redueixi la llista a menys tasques (o a cap).
  2. Observar el comptador mentre el filtre està actiu.
- **Resultat esperat:** El comptador continua mostrant el total de tasques pendents de totes les tasques, no només les filtrades.
- **Resultat obtingut:** _Pendent_
- **Estat:** [ ] Superada / [ ] Fallida

---

## 2. Persistència amb localStorage

### 2.1 Afegir una tasca i recarregar

- **Objectiu:** Verificar que una tasca nova persisteix després de recarregar.
- **Preparació:** Obrir l'aplicació.
- **Passos:**
  1. Afegir una tasca amb un text únic identificable.
  2. Recarregar la pàgina.
  3. Comprovar que la tasca continua a la llista.
- **Resultat esperat:** La tasca afegida segueix present després de la recàrrega.
- **Resultat obtingut:** _Pendent_
- **Estat:** [ ] Superada / [ ] Fallida

### 2.2 Completar i descompletar i recarregar

- **Objectiu:** Verificar que l'estat del checkbox persisteix.
- **Preparació:** Tenir una tasca a la llista.
- **Passos:**
  1. Marcar la tasca com a completada.
  2. Recarregar la pàgina.
  3. Comprovar que segueix completada.
  4. Desmarcar-la.
  5. Recarregar de nou.
  6. Comprovar que torna a estar pendent.
- **Resultat esperat:** L'estat `completed` es manté després de cada recàrrega.
- **Resultat obtingut:** _Pendent_
- **Estat:** [ ] Superada / [ ] Fallida

### 2.3 Editar i recarregar

- **Objectiu:** Verificar que el text editat persisteix.
- **Preparació:** Tenir una tasca amb un text conegut.
- **Passos:**
  1. Entrar en mode edició, canviar el text i desar.
  2. Recarregar la pàgina.
  3. Comprovar el text de la tasca.
- **Resultat esperat:** Es mostra el text editat després de recarregar.
- **Resultat obtingut:** _Pendent_
- **Estat:** [ ] Superada / [ ] Fallida

### 2.4 Eliminar i recarregar

- **Objectiu:** Verificar que una tasca eliminada no reapareix.
- **Preparació:** Tenir una tasca identificable.
- **Passos:**
  1. Eliminar la tasca.
  2. Recarregar la pàgina.
  3. Comprovar que ja no hi és.
- **Resultat esperat:** La tasca eliminada no torna a aparèixer.
- **Resultat obtingut:** _Pendent_
- **Estat:** [ ] Superada / [ ] Fallida

### 2.5 Persistència de la data de venciment

- **Objectiu:** Verificar que la data de venciment es conserva a localStorage.
- **Preparació:** Obrir l'aplicació.
- **Passos:**
  1. Afegir una tasca amb una data de venciment concreta.
  2. Recarregar la pàgina.
  3. Comprovar que la data es mostra a la tasca.
- **Resultat esperat:** La mateixa data de venciment es mostra després de recarregar.
- **Resultat obtingut:** _Pendent_
- **Estat:** [ ] Superada / [ ] Fallida

---

## 3. Disseny responsive

### 3.1 Amplada de 375 px

- **Objectiu:** Verificar el layout en una amplada típica de mòbil.
- **Preparació:** Obrir les eines de desenvolupador i fixar l'amplada del viewport a 375 px.
- **Passos:**
  1. Visualitzar la llista amb almenys una tasca (amb data i botons).
  2. Comprovar layout, textos i controls.
- **Resultat esperat:** El contingut s'adapta sense desbordament; elements usables.
- **Resultat obtingut:** _Pendent_
- **Estat:** [ ] Superada / [ ] Fallida

### 3.2 Amplada de 599 px

- **Objectiu:** Verificar el layout just per sota del breakpoint de 600 px.
- **Preparació:** Fixar el viewport a 599 px.
- **Passos:**
  1. Visualitzar formulari, cerca i llista de tasques.
  2. Comprovar la disposició vertical dels elements de cada tasca.
- **Resultat esperat:** S'aplica el disseny mòbil (columna); sense talls ni solapaments.
- **Resultat obtingut:** _Pendent_
- **Estat:** [ ] Superada / [ ] Fallida

### 3.3 Amplada de més de 600 px

- **Objectiu:** Verificar el layout d'escriptori.
- **Preparació:** Fixar el viewport a més de 600 px (p. ex. 768 px o 1024 px).
- **Passos:**
  1. Visualitzar formulari i tasques.
  2. Comprovar que els elements de cada tasca es disposen en fila.
- **Resultat esperat:** Layout horitzontal coherent; sense estils mòbils forçats.
- **Resultat obtingut:** _Pendent_
- **Estat:** [ ] Superada / [ ] Fallida

### 3.4 Textos llargs

- **Objectiu:** Comprovar el comportament amb textos de tasca molt llargs.
- **Preparació:** Viewport mòbil (p. ex. 375 px).
- **Passos:**
  1. Afegir una tasca amb un text molt llarg sense espais o amb moltes paraules.
  2. Observar si el text es trenca correctament dins del contenidor.
- **Resultat esperat:** El text no provoca desbordament horitzontal; es fa salt de línia o `word-break`.
- **Resultat obtingut:** _Pendent_
- **Estat:** [ ] Superada / [ ] Fallida

### 3.5 Absència de desbordament horitzontal

- **Objectiu:** Confirmar que no hi ha scroll horitzontal indesitjat.
- **Preparació:** Viewport a 375 px i a 599 px.
- **Passos:**
  1. Revisar la pàgina amb contingut representatiu (tasques, dates, botons).
  2. Comprovar que no cal fer scroll horitzontal.
- **Resultat esperat:** No hi ha desbordament horitzontal.
- **Resultat obtingut:** _Pendent_
- **Estat:** [ ] Superada / [ ] Fallida

### 3.6 Checkbox i botons visibles

- **Objectiu:** Verificar que checkbox i botons d'acció són visibles i clicables.
- **Preparació:** Viewport mòbil amb almenys una tasca.
- **Passos:**
  1. Localitzar el checkbox.
  2. Localitzar els botons d'editar i eliminar.
  3. Interactuar-hi.
- **Resultat esperat:** Tots són visibles, amb mida adequada i funcionen.
- **Resultat obtingut:** _Pendent_
- **Estat:** [ ] Superada / [ ] Fallida

### 3.7 Data de venciment visible

- **Objectiu:** Verificar que la data de venciment es veu en mòbil.
- **Preparació:** Una tasca amb data de venciment; viewport 375 px.
- **Passos:**
  1. Localitzar l'indicador de data a la tasca.
  2. Comprovar que no queda tallat ni ocult.
- **Resultat esperat:** La data és llegible i visible.
- **Resultat obtingut:** _Pendent_
- **Estat:** [ ] Superada / [ ] Fallida

---

## 4. Cerca en temps real

### 4.1 Coincidència completa

- **Objectiu:** Verificar el filtre amb el text exacte d'una tasca.
- **Preparació:** Tenir una tasca amb text conegut (p. ex. «Comprar pa»).
- **Passos:**
  1. Escriure al cercador el text complet de la tasca.
  2. Observar la llista.
- **Resultat esperat:** Només es mostren les tasques que contenen aquell text.
- **Resultat obtingut:** _Pendent_
- **Estat:** [ ] Superada / [ ] Fallida

### 4.2 Coincidència parcial

- **Objectiu:** Verificar el filtre amb una part del text.
- **Preparació:** Tenir tasques amb textos diferents.
- **Passos:**
  1. Escriure només una part del text (p. ex. «pa» o «Estudiar»).
  2. Observar la llista.
- **Resultat esperat:** Es mostren les tasques el text de les quals conté el fragment.
- **Resultat obtingut:** _Pendent_
- **Estat:** [ ] Superada / [ ] Fallida

### 4.3 Majúscules i minúscules

- **Objectiu:** Verificar que la cerca ignora majúscules/minúscules.
- **Preparació:** Una tasca amb text en minúscules o mixt.
- **Passos:**
  1. Cercar el mateix terme en majúscules, minúscules i mixt.
  2. Comparar els resultats.
- **Resultat esperat:** Els resultats són els mateixos independentment de les majúscules.
- **Resultat obtingut:** _Pendent_
- **Estat:** [ ] Superada / [ ] Fallida

### 4.4 Cap coincidència

- **Objectiu:** Verificar el missatge quan no hi ha resultats.
- **Preparació:** Tenir almenys una tasca a la llista.
- **Passos:**
  1. Escriure un terme que no coincideixi amb cap tasca.
  2. Observar la llista.
- **Resultat esperat:** Es mostra «No s'han trobat tasques».
- **Resultat obtingut:** _Pendent_
- **Estat:** [ ] Superada / [ ] Fallida

### 4.5 Buidar la cerca

- **Objectiu:** Verificar que en buidar el cercador es restaura la llista completa.
- **Preparació:** Tenir un filtre actiu que redueixi la llista.
- **Passos:**
  1. Esborrar tot el contingut del camp de cerca.
  2. Observar la llista.
- **Resultat esperat:** Tornen a mostrar-se totes les tasques.
- **Resultat obtingut:** _Pendent_
- **Estat:** [ ] Superada / [ ] Fallida

### 4.6 Comptador independent del filtre

- **Objectiu:** Confirmar que el filtre no altera el total de pendents mostrat.
- **Preparació:** Diverses tasques pendents; anotar el comptador sense filtre.
- **Passos:**
  1. Activar un filtre que amagui part de les tasques.
  2. Comparar el comptador amb el valor anotat.
- **Resultat esperat:** El comptador no canvia només per filtrar.
- **Resultat obtingut:** _Pendent_
- **Estat:** [ ] Superada / [ ] Fallida

---

## 5. Edició de tasques

### 5.1 Entrar en mode edició

- **Objectiu:** Verificar la UI del mode edició.
- **Preparació:** Tenir una tasca a la llista.
- **Passos:**
  1. Fer clic al botó d'editar (✏️).
  2. Observar text i botons d'acció.
- **Resultat esperat:** El text se substitueix per un input amb el valor actual; els botons passen a ✓ (`save-btn`) i ✗ (`cancel-btn`); l'input té el focus.
- **Resultat obtingut:** _Pendent_
- **Estat:** [ ] Superada / [ ] Fallida

### 5.2 Desar

- **Objectiu:** Verificar que desar actualitza el text.
- **Preparació:** Entrar en mode edició d'una tasca.
- **Passos:**
  1. Canviar el text de l'input (amb espais inicials/finals opcionals).
  2. Fer clic a ✓.
  3. Observar la tasca.
- **Resultat esperat:** Es mostra el nou text sense espais inicials/finals; vista normal restaurada.
- **Resultat obtingut:** _Pendent_
- **Estat:** [ ] Superada / [ ] Fallida

### 5.3 Cancel·lar

- **Objectiu:** Verificar que cancel·lar no modifica la tasca.
- **Preparació:** Anotar el text original; entrar en mode edició.
- **Passos:**
  1. Canviar el text a l'input.
  2. Fer clic a ✗.
  3. Observar la tasca.
- **Resultat esperat:** Es restaura la vista normal amb el text original intacte.
- **Resultat obtingut:** _Pendent_
- **Estat:** [ ] Superada / [ ] Fallida

### 5.4 Intentar guardar text buit

- **Objectiu:** Verificar que no es pot desar un text buit o només espais.
- **Preparació:** Entrar en mode edició.
- **Passos:**
  1. Esborrar tot el contingut de l'input (o deixar només espais).
  2. Fer clic a ✓.
  3. Observar el comportament.
- **Resultat esperat:** No es desa el text buit. La tasca es manté en mode edició i conserva el text anterior a localStorage.
- **Resultat obtingut:** _Pendent_
- **Estat:** [ ] Superada / [ ] Fallida

### 5.5 Persistència després de recarregar

- **Objectiu:** Verificar que l'edició desada persisteix.
- **Preparació:** Desar un text nou en una tasca.
- **Passos:**
  1. Recarregar la pàgina.
  2. Comprovar el text.
- **Resultat esperat:** El text editat es manté.
- **Resultat obtingut:** _Pendent_
- **Estat:** [ ] Superada / [ ] Fallida

### 5.6 Edició amb filtre actiu

- **Objectiu:** Verificar l'edició mentre hi ha una cerca activa.
- **Preparació:** Activar un filtre que mostri la tasca a editar.
- **Passos:**
  1. Editar i desar un text nou (que encara coincideixi amb el filtre, o comprovar després de buidar el filtre).
  2. Comprovar que el canvi s'ha aplicat correctament a la tasca.
- **Resultat esperat:** L'edició funciona amb el filtre actiu; el canvi es reflecteix a la tasca.
- **Resultat obtingut:** _Pendent_
- **Estat:** [ ] Superada / [ ] Fallida

### 5.7 Manteniment de la data i de l'estat completat

- **Objectiu:** Verificar que editar el text no altera `dueDate` ni `completed`.
- **Preparació:** Una tasca amb data de venciment i marcada com a completada (o pendent, segons el cas a provar).
- **Passos:**
  1. Anotar data i estat del checkbox.
  2. Editar només el text i desar.
  3. Comprovar data i checkbox.
- **Resultat esperat:** `dueDate` i `completed` es mantenen iguals; només canvia el text.
- **Resultat obtingut:** _Pendent_
- **Estat:** [ ] Superada / [ ] Fallida

---

## 6. Data de venciment

### 6.1 Sense data

- **Objectiu:** Verificar que la data és opcional.
- **Preparació:** Obrir l'aplicació.
- **Passos:**
  1. Afegir una tasca deixant el camp de data buit.
  2. Observar la tasca a la llista.
- **Resultat esperat:** La tasca es crea sense indicador de data de venciment.
- **Resultat obtingut:** _Pendent_
- **Estat:** [ ] Superada / [ ] Fallida

### 6.2 Data passada

- **Objectiu:** Verificar l'indicador visual per a dates passades.
- **Preparació:** Obrir l'aplicació.
- **Passos:**
  1. Afegir una tasca amb una data anterior a avui.
  2. Observar l'estil de la tasca i de la data.
- **Resultat esperat:** Indicador visual de vençuda (classe/estil overdue i/o text «Vençuda»).
- **Resultat obtingut:** _Pendent_
- **Estat:** [ ] Superada / [ ] Fallida

### 6.3 Data d'avui

- **Objectiu:** Verificar l'indicador visual per a la data d'avui.
- **Preparació:** Obrir l'aplicació.
- **Passos:**
  1. Afegir una tasca amb la data d'avui.
  2. Observar l'estil de la tasca i de la data.
- **Resultat esperat:** La tasca pendent amb data d'avui mostra l'estil overdue i el text «Vençuda».
- **Resultat obtingut:** _Pendent_
- **Estat:** [ ] Superada / [ ] Fallida

### 6.4 Data futura

- **Objectiu:** Verificar que una data futura no es marca com a vençuda.
- **Preparació:** Obrir l'aplicació.
- **Passos:**
  1. Afegir una tasca amb una data posterior a avui.
  2. Observar l'estil de la tasca i de la data.
- **Resultat esperat:** La data es mostra sense estil ni text de vençuda.
- **Resultat obtingut:** _Pendent_
- **Estat:** [ ] Superada / [ ] Fallida

### 6.5 Tasca completada amb data passada

- **Objectiu:** Verificar el comportament quan una tasca vençuda es completa.
- **Preparació:** Una tasca pendent amb data passada (marcada com a vençuda).
- **Passos:**
  1. Marcar la tasca com a completada.
  2. Observar estils i text de la data.
- **Resultat esperat:** Desapareix l'indicador de vençuda; la data (si es mostra) ja no es presenta com a overdue.
- **Resultat obtingut:** _Pendent_
- **Estat:** [ ] Superada / [ ] Fallida

### 6.6 Persistència després de recarregar

- **Objectiu:** Verificar que la data persisteix i que l'indicador visual es recalcula després de recarregar.
- **Preparació:** Tenir tasques amb dates passada, avui i futura.
- **Passos:**
  1. Recarregar la pàgina.
  2. Comprovar que cada data es manté i que els indicadors visuals es tornen a aplicar correctament.
- **Resultat esperat:** La data persisteix a localStorage. L'indicador visual no es desa: es recalcula correctament després de recarregar.
- **Resultat obtingut:** _Pendent_
- **Estat:** [ ] Superada / [ ] Fallida
