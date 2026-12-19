# Lauras Spiel – Die Noten-Tour

Ein kleines Spiel für Laura. Nia, Juna und Kiki holen sich die Musiknoten im Flugzeug, im Hotel und auf der Konzertbühne zurück.

## Spielen

Die Datei **[index.html](index.html)** herunterladen und im Browser öffnen. Sie enthält das komplette Spiel. Keine Installation oder Internetverbindung nötig.

- **Touch:** Links bewegen, rechts „Angriff“ gedrückt halten. Die Heldinnen zielen selbst. Wenn die Leiste voll ist, löst ein Tipp die Musikwelle aus.
- **Tastatur:** Pfeiltasten oder WASD zum Bewegen, Leertaste für Angriff, E für die Musikwelle und Esc für Pause.
- **Musik:** In der Pause für jedes Level eine eigene Audiodatei auswählen. Sie bleibt auf dem Gerät. Ohne Auswahl gibt es nur Soundeffekte.
- **Level und Zeit:** Alle drei Orte als Tour oder ein einzelnes Level spielen. Pro Level stehen 30 Sekunden oder 1, 2, 3, 5 oder 10 Minuten zur Wahl. Voreingestellt sind drei Minuten. Pausen und Dialoge zählen nicht mit.
- **Neue Runde:** „Noch mal“ wiederholt dieselbe Auswahl. „Neu wählen“ führt aus der Pause oder vom Abschlussbild zurück ins Startmenü und setzt die Noten zurück.
- **Ziel:** Möglichst viele Noten sammeln. Das Herz mit ∞ bedeutet unbegrenzte Leben. Es gibt keinen Mindestpunktestand und keine dauerhaften Spielstände.

## Entwicklung

Die Quelldateien liegen in `src/`, `scenery/` und `sound/`. Nach Änderungen mit Node.js 22 oder neuer die HTML-Datei neu erzeugen und testen:

```sh
node build.mjs
node tests/game.cjs
node tests/play.mjs
node tests/static.mjs
```

Die Browsertests verwenden Chrome. Bei abweichendem Installationspfad die Umgebungsvariable `CHROME` setzen.
