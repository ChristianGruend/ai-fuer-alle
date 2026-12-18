# AI für alle

Kostenlose Nachmittage für die Menschen hier vor Ort, rund um Großbreitenbach. Erklärt wird ohne Technikkram, wie man gefälschte Bilder erkennt, wie Betrug mit nachgemachten Stimmen funktioniert und wie man sich davor schützt.

## Erstes Format: „Echt oder KI?“

Dauer etwa eine Stunde, kostenlos.

| Teil | Dauer | Inhalt |
|---|---|---|
| Vorstellung | 5 Min | Wer ich bin und worum es heute geht |
| Quiz „Echt oder KI?“ | 20 Min | 10 Bilder oder Videos, abgestimmt wird per Handzeichen |
| Woran man es erkennt | 10 Min | Auge reicht nicht mehr: Profil, „zu perfekt“, Gefühl, Bildersuche, KI-Kennzeichnung |
| Der neue Enkeltrick | 15 Min | Geklonte Stimmen, Codewort, Zurückrufen |
| Fragen und Handy-Hilfe | 10 Min | Offene Runde |

## Aufbau

```
ai-fuer-alle/
├── workshop/   Ablauf und Sprechtext für den Nachmittag
├── quiz/       Quiz-Ablauf und Bilderliste (bilder/ für die Dateien)
├── handout/    Merkzettel zum Mitnehmen
├── flyer/      Flyer als HTML und PDF
└── kontakte/   Anschreiben für Frauengruppe, Schule, Stadt
```

## Zielgruppen

- Frauengruppe Großbreitenbach
- Regelschule (Eltern und Schüler, eigene Fassung)
- Stadtverwaltung und Seniorentreff

## Flyer neu bauen

```bash
cd flyer && node render.js
```

Dafür braucht es Node und Playwright mit Chromium.

## Kontakt

Christian Gründer, Friedersdorf
