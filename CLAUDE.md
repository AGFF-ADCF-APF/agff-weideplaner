# agff-weideplaner
**Zweck:** Weideplaner der AGFF und weitere Rechner zur Weideplanung, je eine eigenständige HTML-Datei ohne Build. Live
app.graswachstum.ch/weideplaner/ (Start = v3), eingebettet in graswachstum.ch/werkzeuge/weideplaner. Repo öffentlich. Kein
Grav-Projekt; Datenschutz, Deploy, Pushes und Commits nach `~/git/CLAUDE.md`. Einzelheiten und Entscheide: `docs/regeln.md`,
`README.md`. Regeln für alle KI-Werkzeuge und Mitwirkende: `AGENTS.md`, `CONTRIBUTING.md` (seit 10.12.2026 Versuch «Mitwirken mit
Gemini», Konzept `heimserver-werkzeuge/apps/KONZEPT-MITWIRKEN-GEMINI.md`; Pull Requests von aussen prüfen nach `docs/regeln.md`).

**Einstiegspunkte**
- `AGFF_Weideplaner_v3.html` aktuelle Fassung (Startadresse); `v1` Referenz nah am Excel, `v2` Vorgänger
- `index.html` Übersicht; `Futterkosten_Schaetzer.html`, `Weideinfrastruktur_Rechner.html`
- `werkzeuge/deploy.sh` (Positivliste der ausgelieferten Dateien), `nginx.conf`, `docker-compose.yml`

**Befehle**
- `docker compose up -d` → http://localhost:8089/ (Repo eingehängt, ohne Neustart aktuell)
- `werkzeuge/deploy.sh --trocken` jederzeit; `werkzeuge/deploy.sh` = LIVE, nur nach Martins Ja (sichert vorher)
- `werkzeuge/test.sh` Referenztests (Playwright im Docker-Image, wie auf GitHub); grün vor jedem Commit an einer HTML-Datei.
  `werkzeuge/test.sh --referenz-neu` nur nach absichtlicher Änderung einer Rechnung, Unterschied in `tests/referenz/` ansehen

**Abhängigkeiten:** kein Backend; Open-Meteo (Höhe, Niederschlag, Ortssuche) aus dem Browser; `agff-apps.js` erzeugt aus
`heimserver-werkzeuge/apps/leiste`.

**Fallstricke**
- Es gibt keine Dev-Umgebung: jeder Deploy ist live
- Pflichtprüfung «Referenztests» (`.github/workflows/tests.yml`) bei jedem Pull Request; `package.json` und `node_modules/` nur für die Tests, nie ausgeliefert
- Formellogik des Excel-Originals nicht ändern; keine Zahlen erfinden; Version (`v x.y.z<!--commit-->`, eine Stelle im Fuss je Datei) bei Änderungen erhöhen; den Commit setzt nur `deploy.sh` in die hochgeladene Kopie ein, nie ins Repo
- Adresse `/weideplaner/` stabil lassen (QR-Code); neue Dateitypen in die Positivliste von `deploy.sh`
- localStorage `weideplanerV3_*`, `weideplanerV2_inputs` nie umbenennen
- Öffentliches Repo: keine Zugangs-, Personen- oder Betriebsdaten; `agff-apps.js` nie von Hand ändern
