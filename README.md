# Getränkekarte (privat)

Für Handys optimierte Getränkekarte, die Gäste per QR-Code aufrufen. Sie enthält keine Preise.

## Aufbau

```
getraenkekarte/
├── index.html      → Design und Darstellung (normalerweise nicht anfassen)
├── getraenke.js    → ALLE INHALTE (hier wird gepflegt)
└── img/            → Bilder (aus der PowerPoint-Karte übernommen)
```

## Inhalte pflegen

| Ich möchte …                        | So geht's (in `getraenke.js`)                                  |
|-------------------------------------|-----------------------------------------------------------------|
| ein Getränk vorübergehend ausblenden | `verfuegbar: false` beim Getränk ergänzen                       |
| ein Getränk hinzufügen               | bestehenden Block `{ name: ... }` kopieren und anpassen          |
| ein Bild hinzufügen                  | Datei in `img/` legen und unter `bild: "datei.jpg"` eintragen    |
| „alkoholfrei“ markieren              | `tags: ["alkoholfrei"]`                                          |
| eine Kategorie hinzufügen            | Block `{ id, name, getraenke: [...] }` kopieren                  |

Die Kategorien Bier, Longdrinks und Cocktails erscheinen als Bildkacheln.
Wer auf eine Kachel tippt, sieht Rezept und Zubereitung.
Kategorien ohne Bilder je Getränk (Weine, Spirituosen) erscheinen als Liste.

## Lokal ansehen

Doppelklick auf `index.html`. Dafür wird kein Server benötigt.

## Hinweis

Die Seite ist mit `noindex` markiert, Suchmaschinen nehmen sie also nicht auf.
