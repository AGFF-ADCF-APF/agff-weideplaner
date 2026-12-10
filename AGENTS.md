# Regeln für KI-Werkzeuge (Jules, Gemini CLI, Claude Code und andere)

Dieses Repo enthält den **AGFF-Weideplaner** und weitere Rechner zur Weideplanung der AGFF (Arbeitsgemeinschaft zur Förderung des
Futterbaues). Live: https://app.graswachstum.ch/weideplaner/. Wer hier mit einem KI-Werkzeug arbeitet, hält sich an diese Regeln.
Für Menschen steht der Ablauf in `CONTRIBUTING.md`.

## Aufbau

- Jeder Rechner ist **eine einzige HTML-Datei** mit eigenem CSS und JavaScript. Kein Build, kein Framework, kein Paketmanager, kein Backend.
  Alles läuft im Browser.
- `AGFF_Weideplaner_v3.html` ist die aktuelle Fassung und die Startseite. `v1` ist die Referenz nah am Excel-Original, `v2` der Vorgänger.
- `index.html` ist die Übersicht, dazu `Futterkosten_Schaetzer.html` und `Weideinfrastruktur_Rechner.html`.
- Ausgeliefert werden nur HTML-Dateien, Bilder (`.png`, `.svg`, `.ico`), `.htaccess` und `agff-apps.js` im Wurzelordner.

## Fachliche Regeln

- Die **Formellogik des Excel-Originals nicht verändern**; v1 bleibt die Referenz. Wer eine Rechnung ändert, sagt im Pull Request genau,
  welche und warum, mit Quelle.
- **Keine Zahlen, Richtwerte oder Regeln erfinden.** Unbelegtes als Annahme kennzeichnen und die Quelle nennen.
- Ändert sich eine Rechnung nicht absichtlich, müssen die Ergebnisse mit den Standardeingaben vorher und nachher gleich sein.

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
- Neue Dateien nur im Wurzelordner und nur als `.html`, `.png`, `.svg` oder `.ico`; anderes nur nach Absprache.
- Kein `eval`, kein `innerHTML` mit Eingaben der Benutzer ohne Maskierung, keine Tracker, keine Cookies.

## Sprache

Benutzertexte, Kommentare und Doku auf **Deutsch in Schweizer Schreibweise**: «ss» statt «ß», Anführungszeichen «so». Fachbegriffe
wie in der Futterbau-Praxis der Schweiz (TS, Weidetage, GVE, Rp./kg Milch).

## Daten und Geheimnisse

Das Repo ist öffentlich. Keine Personen-, Betriebs- oder Zugangsdaten in Code, Beispielen, Issues, Pull Requests oder Aufträgen an die KI.
Beispielwerte sind erfunden und als Beispiel erkennbar.

## Prüfen vor dem Pull Request

- Datei im Browser öffnen; die Konsole zeigt keine Fehler.
- Auf schmaler Breite (360 px, Handy) und breit ansehen; nichts überlappt, alles bleibt bedienbar.
- Bei Rechnungen: Ergebnisse mit den Standardeingaben vorher und nachher vergleichen (siehe oben).
- Version und Datum im Fuss erhöht.

## Pull Request

- Klein und zu **einem** Thema, mit Verweis auf das Issue («Schliesst #12»).
- Beschreibung auf Deutsch: was, warum, wie geprüft, welches KI-Werkzeug geholfen hat.
- Nie direkt auf `main`; die AGFF prüft und übernimmt. Auf die Live-Website kommt eine Änderung erst nach Freigabe durch die AGFF.
