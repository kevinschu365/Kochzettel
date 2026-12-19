# Kochzettel

Rezept-App fürs iPhone: Einkaufsliste für Aldi Süd und Wasgau abhaken, Schritt für Schritt kochen (mit Timer).

- Vorschläge und Auswahl passieren im Chat mit Claude. In `rezepte.json` kommen nur bestätigte Rezepte.
- Haken, „Habe ich“, Laden und Portionen speichert das iPhone lokal (`kochzettel-v1`).
- Installieren: Seite in Safari öffnen → Teilen → „Zum Home-Bildschirm“.

## Datenformat

Status eines Rezepts: `gewaehlt` = bestätigt, erscheint unter „Meine Rezepte“. `vorschlag` (alt) = muss in der App noch ausgewählt werden.
Ein in der App gelöschtes Rezept taucht erst wieder auf, wenn es mit `gewaehlt` und neuem `erstellt` kommt.

Ein Eintrag in `einkauf` kann Preise je Laden haben:

```json
"laeden": {
  "aldi":   {"n": "…", "pk": "500 g", "pm": 500, "p": 4.99, "angebot": {"p": 3.99, "von": "2026-12-21", "bis": "2026-12-24"}},
  "wasgau": {"n": "…", "pk": "400 g", "pm": 400, "p": null}
}
```

- `p` ist der Normalpreis, `null` = unbekannt. `"ca": true` = geschätzt.
- `angebot` ist optional und gilt von `von` bis `bis` einschließlich.
- Ohne `laeden` gelten die alten Felder als Aldi-Preis. Fehlt ein Laden in `laeden`, ist sein Preis unbekannt.
- `angebotStand` (Text) am Rezept steht unter der Einkaufsliste.
