# Persönliche Weihnachtsgeschenke – GitHub Pages

Eine statische Weihnachtsseite mit animiertem Geschenk, Schneefall und individuellen MP3-Downloads. Keine Installation, kein Server, keine Frameworks. Es sind absichtlich keine Audiodateien enthalten.

## Wichtig: Sichtbarkeit und Datenschutz

Jeder Link zeigt nur das zugehörige Geschenk, keine Empfängerliste. Die zufälligen Codes sind nicht einfach zu erraten. Das ist aber **kein Zugriffsschutz**: Bei einem öffentlichen GitHub-Repository können alle die Dateien, Namen, Nachrichten und MP3s im Repository einsehen. Auch die veröffentlichten Dateien sind öffentlich erreichbar. Wer einen Link erhält, kann ihn weitergeben. Keine vertraulichen Inhalte verwenden. Für echte Zugriffskontrolle ist ein anderer Dienst mit Authentifizierung nötig. Nur MP3s hochladen, deren Weitergabe erlaubt ist.

## 1. Repository erstellen und Seite veröffentlichen

1. ZIP entpacken. Auf github.com anmelden und ein öffentliches Repository `weihnachtsgeschenk` erstellen, am besten mit einer README initialisieren (die lokale README kann später ersetzt werden).
2. Den Inhalt des entpackten Projektordners hochladen (nicht den äußeren Ordner). `index.html`, `style.css`, `script.js`, `assets/` und `gifts/` gehören ins Hauptverzeichnis. Die Datei `geschenk-generator.html` ist nur für dich; sie muss nicht hochgeladen werden. Die README ist optional. Bei GitHub im Browser lassen sich leere Ordner nicht hochladen; die Ordner werden spätestens mit den Geschenkdateien angelegt.
3. Unter Settings → Pages → Build and deployment → Source „Deploy from a branch“ wählen. Branch `main`, Ordner `/ (root)` und Save. Falls `main` noch nicht existiert, zuerst Dateien committen.
4. Nach dem Deployment steht unter Settings → Pages die Adresse, z. B. `https://DEIN-NUTZERNAME.github.io/weihnachtsgeschenk/`.

## 2. Ein persönliches Geschenk erstellen

1. Lokal die Datei `geschenk-generator.html` per Doppelklick in einem aktuellen Browser öffnen. Sie funktioniert ohne Installation und lädt nichts automatisch hoch.
2. Die veröffentlichte Seitenadresse eingeben, den Namen und die persönliche Nachricht eintragen, eigene MP3 auswählen. „Geschenk vorbereiten“ anklicken.
3. Über die beiden Download-Schaltflächen die JSON-Datei und die umbenannte MP3 speichern. Die Dateinamen bestehen aus demselben zufälligen Code. Die Original-MP3 bleibt unverändert.
4. In GitHub die JSON-Datei in den Ordner `gifts/` und die MP3 in `assets/` hochladen und committen. Falls die Ordner noch nicht existieren, über „Add file → Create new file“ einen Ordner anlegen oder beim Upload die Dateien aus lokalen Ordnern `gifts` und `assets` mitziehen. Alternativ GitHub Desktop verwenden. Vorhandene Geschenke nicht überschreiben oder löschen.
5. Den generierten Link kopieren. Erst nach dem Pages-Deployment testen und dann per WhatsApp oder E-Mail verschicken. Der Link enthält `?gift=` und einen zufälligen Code. Ohne gültigen Code erscheint ein Hinweis statt eines Geschenks.
6. Für jede weitere Person den Generator erneut ausfüllen und die zwei neuen Dateien hochladen. Jeder Aufruf erzeugt einen neuen Code. Mehrere Personen können gleichzeitig unabhängig voneinander herunterladen. Für Änderungen an einem bestehenden Geschenk die zugehörige JSON-Datei im Repository bearbeiten (Felder `name` und `message`) oder die MP3 unter demselben Code ersetzen.

## Struktur

- `index.html`: Weihnachtsseite und Grafik
- `style.css`: Gestaltung und Animationen
- `script.js`: Geschenk laden, Öffnung und Schneefall
- `gifts/<code>.json`: persönliche Nachricht und Name
- `assets/<code>.mp3`: zugehörige MP3
- `geschenk-generator.html`: lokales Werkzeug zum Vorbereiten der Dateien und Links

Die Seite benötigt einen gültigen Geschenklink. Die Dateien werden erst durch den Generator und deinen Upload ergänzt. Keine MP3 ist im ZIP enthalten. GitHub Pages liefert Dateien statisch aus; Browser können bei MP3-Links je nach Einstellungen auch einen Audioplayer öffnen. Dann über das Browser-Menü „Audio speichern unter“ verwenden. Die Seite verwendet den HTML-Download-Hinweis. Auf manchen Mobilgeräten ist anschließend „In Dateien sichern“ nötig. GitHub hat Größen- und Bandbreitengrenzen; sehr große Audiodateien oder viele Downloads können diese erreichen. Im normalen Familienkreis ist das meist unproblematisch.

Die Animation respektiert die Systemeinstellung für reduzierte Bewegung. Für die veröffentlichte Seite ist JavaScript erforderlich. Ein lokales Öffnen von index.html funktioniert wegen der Browserregeln für JSON nicht zuverlässig; auf GitHub Pages testen.
