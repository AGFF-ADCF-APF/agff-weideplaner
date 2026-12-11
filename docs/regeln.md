# agff-weideplaner – Regeln für Claude

Weideplaner der AGFF und weitere Rechner zur Weideplanung: eigenständige HTML-Dateien ohne Build-Schritt.
Live https://app.graswachstum.ch/weideplaner/ (all-inkl, seit 23.11.2026), eingebettet in graswachstum.ch/werkzeuge/weideplaner
(Grav-Seite mit iframe, Vorlage `werkzeug`; die Seite führt live, nicht in git). Alte Dateiadressen auf graswachstum.ch leiten per
`.htaccess` hierher um (agff-familie `ebe0b3b`).
Startadresse `/weideplaner/` ist der Weideplaner v3 (`.htaccess`, `DirectoryIndex`), die Übersicht bleibt `index.html`; die
Adresse stabil lassen (QR-Code auf graswachstum.ch/werkzeuge).
Kein Grav-Projekt; die Regeln aus `~/git/CLAUDE.md` zu Datenschutz, Deploy, Pushes und Commits gelten trotzdem.
Das Repo ist **öffentlich** (`.push-erlaubt`: oeffentlich *): keine Zugangsdaten, Personen- oder Betriebsdaten.

- **Arbeitsordner ist dieser hier** (`~/git/agff-weideplaner` auf dem Heimserver, seit 23.11.2026). Die frühere Kopie auf dem
  Laptop nicht mehr parallel weiterentwickeln, sonst laufen die Stände auseinander.
- **Sprache:** Benutzertexte, Kommentare und Doku auf Deutsch (Schweizer Schreibweise, «ss»).
- **Fachliches:** Formellogik des Excel-Originals nicht verändern (v1 bleibt die Referenz); keine Zahlen oder Regeln erfinden,
  Unbelegtes als Annahme kennzeichnen. Version und Änderungsdatum stehen in der Fusszeile jeder Seite.
- **Stand der Software** (Auftrag Martin 08.12.2026): Fuss «Stand: <Datum> · v x.y.z #abc1234». Die Version steht je Datei an
  genau einer Stelle (`v x.y.z<!--commit-->`); erste Zahl = Generation. `werkzeuge/deploy.sh` lädt eine Kopie hoch und ersetzt dort
  `<!--commit-->` durch den kurzen Commit, mit «+» bei nicht committeten Änderungen an Web-Dateien; lokal steht nur «v x.y.z».
- **Lokal:** `docker compose up -d` → http://localhost:8089/ (nginx, Repo schreibgeschützt eingehängt, ohne Neustart aktuell).
  Port nach `grav-gemeinsam/PROJEKTE.md`; Image per Digest festgenagelt; nie über Traefik freigeben.
- **Kein Daten-Backend:** alles läuft im Browser.
- **Deploy:** `werkzeuge/deploy.sh --trocken` (nur lesen) darf Claude jederzeit ausführen. Es gibt keine Dev-Umgebung:
  `werkzeuge/deploy.sh` ohne Option geht direkt auf live und nur nach ausdrücklichem Ja von Martin für genau diesen Deploy.
  Das Skript sichert den Server-Ordner vorher selbst (`apps/weideplaner-sicherungen`). Der SSH-Zugang läuft über den
  vorhandenen KAS-Schlüssel von `dev` (`~/.ssh/config`); keine neuen Schlüssel ohne Martins Ja.
- **Pushes:** bei einem Deploy nach dem Dauer-Auftrag (`heimserver-werkzeuge/gitpush.py`, Prüfung auf sensible Daten); sonst nur
  auf Auftrag.
- **Commits:** Autor Martin Zbinden; Attribution laut Sitzung.
- **Mitwirken von aussen** (Versuch seit 10.12.2026, Entscheid Martin; Konzept `heimserver-werkzeuge/apps/KONZEPT-MITWIRKEN-GEMINI.md`):
  Dritte arbeiten in einem Fork, auch mit Jules, Gemini CLI oder Antigravity, und reichen Pull Requests ein (`CONTRIBUTING.md`, Regeln für
  KI-Werkzeuge in `AGENTS.md`, `GEMINI.md` verweist darauf). `main` ist per Ruleset geschützt (nur per Pull Request, kein Force-Push,
  kein Löschen); Repo-Admins dürfen weiter direkt committen und pushen. `.github/CODEOWNERS` fragt bei jedem Pull Request Martin um eine
  Prüfung an (Mail und «Review requested»).
- **Pull Request von aussen prüfen** (nur auf Martins Auftrag): `heimserver-werkzeuge/apps/pr_pruefen.py ~/git/agff-weideplaner <nr>`
  holt ihn als `refs/pr/<nr>` (kein Checkout, nichts wird ausgeführt) und prüft wie `gitpush.py` sowie die Regeln aus `AGENTS.md`
  (geschützte und erlaubte Dateien, Version erhöht, keine neuen fremden Adressen, localStorage-Schlüssel, heikle Muster). Vorschau:
  `git worktree add /tmp/pr-<nr> refs/pr/<nr>` und die Datei im Browser öffnen (Code nur lesen und im Browser ansehen, nie auf dem
  Heimserver ausführen). Martin entscheidet über Merge; danach Deploy wie oben nur nach seinem Ja. Ref und Worktree danach entfernen.
- **Tests** (seit 11.12.2026, Auftrag Martin): Referenztests in `tests/` (Playwright, Formeln nachgerechnet und Referenzwerte), lokal
  `werkzeuge/test.sh`, auf GitHub `.github/workflows/tests.yml` als Pflichtprüfung «Referenztests» im Ruleset von `main`. Grund: KI-Werkzeuge
  schreiben und starten Tests nur, wenn eine Regel es verlangt; die Prüfung auf GitHub gilt unabhängig vom Werkzeug. Referenzwerte erneuert
  nur die AGFF. Werte aus dem Excel-Original als eigene Fälle stehen noch aus. `werkzeuge/test.sh` nie auf einem fremden Pull Request
  laufen lassen: die Tests führen dessen Code aus; fremde Pull Requests prüft nur GitHub (ohne Geheimnisse, nur Leserechte).
