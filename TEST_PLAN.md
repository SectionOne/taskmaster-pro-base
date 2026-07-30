# Pla de Proves (Test Plan) - TaskMaster Pro

Aquest document descriu el procediment detallat per provar que totes les funcionalitats i correccions de l'aplicació funcionen correctament.

---

## 1. Prova del Comptador de Tasques Pendents (Bug #1)
**Objectiu:** Verificar que el comptador superior s'actualitza correctament en temps real.

1. Obre l'aplicació al navegador.
2. Comprova que a la capçalera es llegeix: **"Tasques pendents: 3"** (les 3 tasques inicials per defecte).
3. Marca la casella de selecció (checkbox) d'una tasca (ex. "Comprar pa").
   * *Resultat esperat:* El comptador ha de passar immediatament a **2**.
4. Desmarca la mateixa tasca.
   * *Resultat esperat:* El comptador ha de tornar a **3**.
5. Afegeix una nova tasca sense completar.
   * *Resultat esperat:* El comptador ha de pujar a **4**.
6. Elimina una tasca no completada fent clic a la icona de la paperera (🗑️).
   * *Resultat esperat:* El comptador ha de decréixer en conseqüència.

---

## 2. Prova de Persistència de Dades (Bug #2)
**Objectiu:** Verificar que les modificacions i tasques es guarden correctament i es recuperen en recarregar la pàgina.

1. Marca dues tasques com a completades.
2. Afegeix una tasca nova anomenada `"Tasca de Prova"`.
3. Recarrega completament la pàgina (F5 o Ctrl+R / Cmd+R).
4. *Resultats esperats:*
   * Les dues tasques completades han de continuar marcades com a completades (ratllades).
   * La `"Tasca de Prova"` ha de continuar llistada.
   * El comptador superior ha de reflectir el valor correcte en base a l'estat guardat.

---

## 3. Prova del Disseny Responsiu (Bug #3)
**Objectiu:** Comprovar que la interfície s'adapta bé a dispositius mòbils.

1. Obre les eines de desenvolupador (F12 al teu navegador) i activa la vista de dispositiu mòbil (simulant un ample inferior a `600px`, ex. `375px` o `414px`).
2. *Resultats esperats:*
   * El formulari superior per afegir tasca s'ha d'apilar verticalment (l'input del text de la tasca, el selector de data i el botó `+ Afegir` es col·loquen un a sota de l'altre al 100% de l'amplada).
   * Els elements de la llista de tasques `.task-item` no s'han de tallar ni generar desplaçament horitzontal. Si el text és molt llarg, s'ha d'ajustar correctament en diverses línies i, si l'espai és massa petit, els botons d'acció s'han de desplaçar a sota de manera alineada.

---

## 4. Prova d'Edició de Tasques (Nova funcionalitat)
**Objectiu:** Validar la transformació de l'element de text en un camp editable, guardar modificacions o cancel·lar-les.

1. Fes clic al botó d'editar (✏️) d'una tasca qualsevol.
2. *Resultats esperats:*
   * El text de la tasca es converteix en un input editable amb el valor actual de la tasca auto-seleccionat.
   * Els botons `✏️` i `🗑️` es reemplacen temporalment per `✓` (Desar) i `✗` (Cancel·lar).
3. Modifica el text a `"Tasca modificada"` i prem el botó `✓`.
   * *Resultat esperat:* La tasca s'ha d'actualitzar visualment amb el nou text, sortir del mode d'edició i desar-se al `localStorage` (pots recarregar la pàgina per comprovar-ho).
4. Torna a prémer `✏️`, modifica el text i prem `✗`.
   * *Resultat esperat:* Els canvis s'han de descartar i recuperar el text anterior.
5. Prova de prémer `✏️`, fer una edició i prémer la tecla **Enter**.
   * *Resultat esperat:* S'han de desar els canvis automàticament.
6. Prova de prémer `✏️`, fer una edició i prémer la tecla **Escape**.
   * *Resultat esperat:* S'han de cancel·lar els canvis.
7. Prova a cercar una tasca utilitzant la barra de cerca superior. Un cop estigui filtrada, edita-la.
   * *Resultat esperat:* La llista ha de romandre correctament filtrada després de desar o cancel·lar el canvi.

---

## 5. Prova del Venciment al Final del Dia
**Objectiu:** Garantir que les tasques que vencen el dia d'avui es marquin com a vençudes només en finalitzar el dia.

1. Crea una nova tasca configurant la data de venciment a la **data d'avui**.
   * *Resultat esperat:* La tasca s'ha de crear amb el marcador `📅 [data d'avui]` de color gris normal. No s'ha de mostrar en vermell ni amb el text "Vençuda", ja que encara és vigent fins al final del dia.
2. Crea una altra tasca configurant la data de venciment a la **data d'ahir** (o qualsevol dia passat).
   * *Resultat esperat:* La tasca s'ha de pintar automàticament de color de fons vermell clar amb un indicador vermell on es llegeix: `📅 [data d'ahir] Vençuda`.
