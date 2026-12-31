# Progress

Persoonlijke web-app (PWA) in het Nederlands voor iPhone: training, voetbal, eten, stappen, winning streak en foto's.
De gebruiker is geen programmeur. Antwoord in eenvoudig Nederlands.

## Opbouw
- `index.html`: de hele app (HTML, CSS en JavaScript, zonder framework of build).
- `nevo.js`: voedingswaarden uit NEVO-online 2025/9.0 (RIVM, CC BY 4.0). Laat de bronvermelding in de app staan en wijzig de cijfers niet.
- `sw.js`: maakt de app offline bruikbaar.
- GitHub Pages publiceert de branch `main`. Een wijziging staat pas online na het samenvoegen met `main`.

## Regels
- Verhoog bij elke wijziging het nummer van `C` in `sw.js` (`octaaf-14` wordt `octaaf-15`). Zet nieuwe bestanden in `FILES`.
- Verander nooit de opslagsleutel `octaaf.v1` of de databasenaam `sterk-fotos`: dan raakt de gebruiker alle gegevens kwijt.
- Een nieuw veld per dag moet ook in `clean()`, anders verdwijnt het bij het laden.
- Deze repository is openbaar. Zet er geen persoonlijke gegevens, foto's, back-ups of sleutels in.
- Geen beenoefeningen toevoegen. Donderdag en zaterdag zijn voetbaldagen. Een training duurt maximaal 30 minuten.
- Gebruik `esc()` voor alle tekst die de gebruiker of een website aanlevert.
- Controleer de lay-out op 375 pixels breed.
