# Pla de Proves

Instruccions per verificar manualment que TaskMaster Pro funciona correctament.

**Preparació:** obre `index.html` al navegador (o amb Live Server). Per començar net, obre la consola del navegador i executa `localStorage.clear()` i recarrega.

## Prova 1: Comptador de tasques (Bug 1)

1. Afegir 3 tasques pendents.
2. Marcar 1 com a completada.
3. **Esperat:** el comptador mostra "Tasques pendents: 2".

## Prova 2: Persistència (Bug 2)

1. Afegir 2 tasques i marcar-ne una com a completada.
2. Recarregar la pàgina (F5).
3. **Esperat:** les tasques segueixen existint i la que estava completada continua marcada.

## Prova 3: Responsive (Bug 3)

1. Obrir les eines de desenvolupador i activar la vista mòbil (amplada < 600px).
2. **Esperat:** el text de les tasques no surt del marge i els botons d'editar/esborrar no se superposen.

## Prova 4: Cerca en temps real (Funcionalitat A)

1. Tenir diverses tasques, per exemple "Comprar pa" i "Estudiar".
2. Escriure "comprar" (o "COMPRAR") al camp de cerca.
3. **Esperat:** només es veuen les tasques que contenen "comprar", sense distingir majúscules.
4. Escriure un text inexistent (p.ex. "zzz").
5. **Esperat:** es mostra "No s'han trobat tasques".

## Prova 5: Editar tasca (Funcionalitat B)

1. Fer clic al botó editar (✏️) d'una tasca.
2. **Esperat:** el text es converteix en un camp editable amb botons ✓ i ✗.
3. Canviar el text i fer clic a ✓.
4. **Esperat:** la tasca s'actualitza a la llista.
5. Recarregar la pàgina.
6. **Esperat:** el text editat es manté (desat al localStorage).
7. Tornar a editar i fer clic a ✗.
8. **Esperat:** es descarten els canvis i es recupera el text anterior.

## Prova 6: Data de venciment (Funcionalitat C)

1. Afegir una tasca amb una data de venciment futura.
2. **Esperat:** la tasca mostra la data (📅).
3. Afegir una tasca amb una data d'avui o passada.
4. **Esperat:** la tasca mostra un indicador visual de vençuda (fons vermell clar i "Vençuda").
5. Recarregar la pàgina.
6. **Esperat:** les dates es mantenen.
