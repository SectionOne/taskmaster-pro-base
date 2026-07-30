# Changelog

Tots els canvis rellevants d'aquest projecte es documenten en aquest fitxer.

El format es basa en [Keep a Changelog](https://keepachangelog.com/en/1.1.0/)
i el projecte segueix [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.1.0] - 2026-07-30

> La cerca en temps real ja existia al repositori base i va ser verificada;
> no forma part dels canvis implementats en aquesta versió.

### Added

- Funcionalitat d'edició de tasques amb opcions de desar i cancel·lar.
- Persistència dels canvis d'edició a `localStorage`.
- Fitxer `VIBE_LOG.md` amb el registre de prompts, verificacions i reflexions sobre l'ús de Cursor.
- Fitxer `TEST_PLAN.md` amb proves manuals reproduïbles dels bugs i les funcionalitats.


### Fixed

- Comptador de tasques pendents.
- Càrrega inicial de les tasques des de `localStorage`.
- Persistència de l'estat completat del checkbox.
- Disseny responsive en pantalles de menys de 600 píxels.
- Comparació de dates de venciment d'avui o passades.
- Tractament local de dates per evitar errors de zona horària.

### Changed

- Millora de la distribució mòbil de les tasques i dels botons d'acció.