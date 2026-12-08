# Getränkekarte (privat)

Für Handys optimierte Getränkekarte, die Gäste per QR-Code aufrufen. Sie enthält keine Preise.

## Aufbau

```
getraenkekarte/
├── index.html          → Getränkekarte (Darstellung, normalerweise nicht anfassen)
├── trinksprueche.html  → Unterseite Trinksprüche
├── style.css           → gemeinsames Design beider Seiten
├── getraenke.js        → ALLE GETRÄNKE-INHALTE (hier wird gepflegt)
├── trinksprueche.json  → Trinksprüche (über die Website pflegbar, siehe unten)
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

## Zwischenspeicher (Cache)

Browser dürfen die Dateien dieser Seite bis zu 10 Minuten zwischenspeichern.
Damit Änderungen trotzdem sofort ankommen:

- `getraenke.js` und `trinksprueche.json` werden bei jedem Aufruf frisch geladen.
- Design, Programmcode und Bilder hängen eine Versionsnummer an
  (`data-v` im `<html>`-Element von `index.html` und `trinksprueche.html`).
  **Nach dem Austausch von Bildern oder Design-Änderungen diese Nummer in beiden Dateien erhöhen.**
  Befehl (ersetzt nur die Zahlen, nicht den Platzhalter `${V}` im Programmcode):
  `V=$(date -u +%Y%m%d%H%M); sed -i "s|data-v=\"[0-9]\{6,\}\"|data-v=\"$V\"|; s|?v=[0-9]\{6,\}|?v=$V|g" index.html trinksprueche.html`

## Lokal ansehen

Doppelklick auf `index.html`. Dafür wird kein Server benötigt. Die Trinksprüche erscheinen allerdings nur in der Online-Version.

## Hinweis

Die Seite ist mit `noindex` markiert, Suchmaschinen nehmen sie also nicht auf.

## Trinksprüche

Die Trinksprüche stehen auf einer eigenen Unterseite (`trinksprueche.html`),
erreichbar über den Menüpunkt „Trinksprüche 🥂“. Gäste sehen die Sprüche nur.
Gespeichert sind sie in `trinksprueche.json`.

### Auf der Website bearbeiten (nur für dich)

1. Die Seite mit `#bearbeiten` am Ende aufrufen:
   `https://swerner22.github.io/getraenkekarte-e22744/trinksprueche.html#bearbeiten`
   Tipp: als Lesezeichen speichern. (Alte Lesezeichen ohne `trinksprueche.html` werden automatisch umgeleitet.)
2. Beim ersten Mal deinen GitHub-Schlüssel eingeben (siehe unten). Er bleibt nur in diesem Browser gespeichert.
3. Sprüche hinzufügen, bearbeiten, löschen oder mit ▲ ▼ in der Reihenfolge verschieben. Jede Änderung wird sofort auf GitHub gespeichert und ist für Gäste nach etwa einer Minute sichtbar.

### GitHub-Schlüssel einmalig erstellen

1. https://github.com/settings/personal-access-tokens/new öffnen
2. **Token name:** z. B. `Trinksprüche`
3. **Expiration:** frei wählbar (z. B. 1 Jahr)
4. **Repository access:** *Only select repositories* → `getraenkekarte-e22744`
5. **Permissions → Repository permissions → Contents:** *Read and write*
6. **Generate token** klicken, den Schlüssel (`github_pat_…`) kopieren und auf der Website eingeben.

Der Schlüssel darf ausschließlich die Dateien dieses einen Repositorys ändern.
Gib ihn nicht weiter. Auf fremden Geräten nach dem Bearbeiten „Abmelden“ wählen.
