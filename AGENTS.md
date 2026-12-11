# Regeln für KI-Werkzeuge (Jules, Gemini CLI, Antigravity, Claude Code und andere)

Dieses Repo enthält den **AGFF-Weideplaner** und weitere Rechner zur Weideplanung der AGFF (Arbeitsgemeinschaft zur Förderung des
Futterbaues). Live: https://app.graswachstum.ch/weideplaner/. Wer hier mit einem KI-Werkzeug arbeitet, hält sich an diese Regeln.
Für Menschen steht der Ablauf in `CONTRIBUTING.md`.

## Aufbau

- Jeder Rechner ist **eine einzige HTML-Datei** mit eigenem CSS und JavaScript. Kein Build, kein Framework, kein Paketmanager, kein Backend.
  Alles läuft im Browser.
- `AGFF_Weideplaner_v3.html` ist die aktuelle Fassung und die Startseite. `v1` ist die Referenz nah am Excel-Original, `v2` der Vorgänger.
- `index.html` ist die Übersicht, dazu `Futterkosten_Schaetzer.html` und `Weideinfrastruktur_Rechner.html`.
- Ausgeliefert werden nur HTML-Dateien, Bilder (`.png`, `.svg`, `.ico`), `.htaccess` und `agff-apps.js` im Wurzelordner.
- `tests/` enthält Referenztests (Playwright). `package.json` gilt nur für diese Tests; die Rechner brauchen keine Pakete.

## Fachliche Regeln

- Die **Formellogik des Excel-Originals nicht verändern**; v1 bleibt die Referenz. Wer eine Rechnung ändert, sagt im Pull Request genau,
  welche und warum, mit Quelle.
- **Keine Zahlen, Richtwerte oder Regeln erfinden.** Unbelegtes als Annahme kennzeichnen und die Quelle nennen.
- Ändert sich eine Rechnung nicht absichtlich, müssen die Ergebnisse mit den Standardeingaben vorher und nachher gleich sein.

## Tests

- Bei jedem Pull Request laufen auf GitHub die **Referenztests** (`tests/`, Prüfung «Referenztests»). Sie rechnen die Formeln des
  Excel-Originals nach und vergleichen alle Ergebnisse mit gespeicherten Referenzwerten (`tests/referenz/*.json`). Ein Pull Request
  mit roten Tests wird nicht übernommen. Lokal muss niemand sie laufen lassen.
- Ist die Prüfung rot: die Meldung auf GitHub lesen (sie nennt Rechner, Phase, Spalte und Eingaben) und den Fehler beheben, nicht den Test.
- **Neue oder geänderte Rechenfunktion:** einen Testfall in `tests/*.spec.js` ergänzen, der die Formel nachrechnet, und im Pull Request
  sagen, welche Werte er prüft und woher sie stammen.
- `tests/referenz/`, `tests/hilfen.js`, `playwright.config.js`, `package.json`, `package-lock.json` und `.github/` nicht ändern. Ändert
  sich eine Rechnung absichtlich, erneuert die AGFF die Referenzwerte; im Pull Request darauf hinweisen.

## Technische Regeln

- **Version erhöhen** bei jeder Änderung an einer HTML-Datei. Sie steht im Fuss an genau einer Stelle: `v x.y.z<!--commit-->`.
  z = Korrektur, y = neue Funktion, x = Generation (nur nach Absprache). Das Datum im Fuss (`standDatum`) auf den Tag der Änderung setzen.
  `<!--commit-->` stehen lassen und nie selbst einen Commit eintragen; das macht der Deploy.
- **Nicht ändern:**
  - `agff-apps.js` (wird zentral erzeugt);
  - die localStorage-Schlüssel `weideplanerV3_*` und `weideplanerV2_inputs`, sonst gehen gespeicherte Eingaben der Leute verloren;
  - Dateinamen und die Adresse `/weideplaner/` (QR-Code), `.htaccess`, `werkzeuge/`, `nginx.conf`, `docker-compose.yml`, `LICENSE`;
  - `CLAUDE.md`, `AGENTS.md`, `GEMINI.md` und `CONTRIBUTING.md` nur nach Absprache.
- **Keine neuen externen Abhängigkeiten.** Keine Bibliotheken, Skripte oder Schriften von fremden Adressen dazunehmen. Erlaubt sind die
  schon vorhandenen: Open-Meteo (Höhe, Niederschlag, Ortssuche), Google Fonts, Links auf graswachstum.ch und agff.ch.
- Neue Dateien nur im Wurzelordner und nur als `.html`, `.png`, `.svg` oder `.ico`, dazu Testfälle als `tests/*.spec.js`; anderes nur
  nach Absprache.
- Kein `eval`, kein `innerHTML` mit Eingaben der Benutzer ohne Maskierung, keine Tracker, keine Cookies.

## Arbeitsweise (möglichst wenige Rückfragen)

Jeder Befehl auf der Kommandozeile braucht die Erlaubnis der Person. Darum:

- Dateien mit den Werkzeugen zum Lesen, Suchen und Bearbeiten öffnen und ändern, nicht mit `cat`, `sed`, `grep` oder Skripten.
- **Keine eigenen Hilfsskripte** (Python, Node, Shell), keine eigenen Bildschirmfotos, keine Bildbearbeitung, keine Pakete installieren.
- Für die Vorschau höchstens einen lokalen Server im Repo-Ordner starten (z. B. `python3 -m http.server 8000`), einmal je Sitzung, und die
  Adresse nennen. Ansehen und prüfen im Browser tut die Person selbst (siehe «Prüfen vor dem Pull Request»).
- Sonst die Kommandozeile nur für `git` und `gh` beim Abschluss einer Aufgabe (siehe unten).
- Ist etwas nur mit einem anderen Befehl zu klären, zuerst kurz fragen und sagen, wozu.

## Sprache

Benutzertexte, Kommentare und Doku auf **Deutsch in Schweizer Schreibweise**: «ss» statt «ß», Anführungszeichen «so». Fachbegriffe
wie in der Futterbau-Praxis der Schweiz (TS, Weidetage, GVE, Rp./kg Milch).

## Daten und Geheimnisse

Das Repo ist öffentlich. Keine Personen-, Betriebs- oder Zugangsdaten in Code, Beispielen, Issues, Pull Requests oder Aufträgen an die KI.
Beispielwerte sind erfunden und als Beispiel erkennbar.

## Prüfen vor dem Pull Request

Diese Prüfung macht die Person im Browser. Das KI-Werkzeug sagt ihr, was sie anschauen soll, und prüft selbst nur den Code.

- Datei im Browser öffnen; die Konsole zeigt keine Fehler.
- Auf schmaler Breite (360 px, Handy) und breit ansehen; nichts überlappt, alles bleibt bedienbar.
- Bei Rechnungen: Ergebnisse mit den Standardeingaben vorher und nachher vergleichen (siehe oben).
- Version und Datum im Fuss erhöht.
- Nach dem Pull Request: die Prüfung «Referenztests» auf GitHub ist grün.

## Pull Request

- Klein und zu **einem** Thema, mit Verweis auf das Issue («Schliesst #12»).
- Beschreibung auf Deutsch nach der Vorlage `.github/pull_request_template.md`: was, warum, wie geprüft, welches KI-Werkzeug geholfen hat.
- Nie direkt auf `main`; die AGFF prüft und übernimmt. Auf die Live-Website kommt eine Änderung erst nach Freigabe durch die AGFF.

## Abschluss einer Aufgabe (Commit, Push, Pull Request)

Erst wenn die Person ausdrücklich bestätigt hat, dass sie die Änderung im Browser geprüft hat und sie einreichen will
(z. B. «passt, einreichen»). Vorher nichts committen oder pushen.

Gearbeitet wird in einem Fork: `origin` ist der eigene Fork, `upstream` ist `AGFF-ADCF-APF/agff-weideplaner`.

1. Zweig `issue-<nr>-<stichwort>`, falls noch nicht vorhanden: `git switch -c issue-<nr>-<stichwort>`.
2. Nur die geänderten Dateien der Aufgabe hinzufügen (nie `git add -A` oder `git add .`), dann
   `git commit -m "<Titel des Issues> (#<nr>)"`.
3. Push **nur in den eigenen Fork**: `git push -u origin issue-<nr>-<stichwort>`. Nie nach `upstream`, nie auf `main`, nie `--force`.
4. Pull Request an das Original:
   `gh pr create -R AGFF-ADCF-APF/agff-weideplaner --base main --head <github-konto>:issue-<nr>-<stichwort> --title "<Titel>" --body-file <datei>`
   mit einer Beschreibung nach `.github/pull_request_template.md` (ausgefüllt, auf Deutsch).
5. Die Adresse des Pull Requests ausgeben. Nichts zusammenführen; das macht die AGFF.

Bricht ein Schritt ab (z. B. kein `gh` angemeldet, Push abgelehnt), anhalten und der Person den Fehler zeigen, nicht ausweichen.
