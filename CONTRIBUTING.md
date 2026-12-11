# Mitwirken am AGFF-Weideplaner

Schön, dass Sie mithelfen. Sie können mit oder ohne KI-Werkzeug mitwirken; die AGFF prüft jede Änderung, bevor sie auf
https://app.graswachstum.ch/weideplaner/ kommt.

## Ablauf

1. **GitHub-Konto** anlegen (falls noch nicht vorhanden) und dieses Repo **forken** (Knopf «Fork» oben rechts).
2. **Aufgabe wählen:** ein offenes Issue, am besten mit dem Label «mitwirken». Eine eigene Idee bitte zuerst als Issue beschreiben,
   damit wir uns abstimmen können.
3. **Ändern**, zum Beispiel so:
   - **Jules** (https://jules.google): mit dem Google-Konto anmelden, GitHub verbinden, Ihren Fork wählen und die Aufgabe beschreiben.
     Jules arbeitet sie ab und öffnet einen Pull Request in Ihrem Fork. Kein eigener Rechner nötig.
   - **Gemini CLI** (z. B. im Editor Zed), **Antigravity** oder eine andere Entwicklungsumgebung auf dem eigenen Rechner: Fork klonen,
     Datei ändern, im Browser öffnen und prüfen.
   - oder von Hand im Editor; jede Datei läuft ohne Installation im Browser.
4. **Pull Request** an `AGFF-ADCF-APF/agff-weideplaner`, Zweig `main`, mit Verweis auf das Issue («Schliesst #12»). Die Vorlage
   fragt nach: was, warum, wie geprüft, welches Werkzeug geholfen hat. Ein KI-Agent wie Gemini CLI kann Commit, Push und Pull Request
   selbst erledigen (Abschnitt «Abschluss einer Aufgabe» in `AGENTS.md`), aber erst, wenn Sie ihm sagen, dass Sie die Änderung im
   Browser geprüft haben.

**Tipp für Leute mit Schreibrecht im Original** (z. B. Admins der AGFF): Im eigenen Fork einmal
`git remote set-url --push upstream DISABLE` ausführen. Dann kann weder man selbst noch ein Agent versehentlich ins Original pushen;
holen (`git pull upstream main`) geht weiter.

Die Regeln für KI-Werkzeuge stehen in `AGENTS.md`; Jules und Gemini CLI lesen sie selbst. Anderen Werkzeugen (z. B. Antigravity)
zu Beginn sagen, dass sie `AGENTS.md` befolgen sollen. Für Menschen gilt dasselbe, vor allem:
Formellogik des Excel-Originals nicht ändern, keine Zahlen erfinden, Version und Datum im Fuss erhöhen, keine neuen fremden Skripte.

Bei jedem Pull Request prüft GitHub die Rechnungen automatisch (Prüfung «Referenztests»). Ist sie rot, steht in der Meldung, welcher
Rechner und welcher Wert abweicht. Wer eine Rechenfunktion neu schreibt oder ändert, ergänzt einen Testfall in `tests/` (`AGENTS.md`, «Tests»).

## Was danach passiert

Die AGFF sieht den Pull Request an, prüft ihn (auch auf versehentlich eingefügte Daten oder Schlüssel) und antwortet dort: übernommen,
Rückfrage oder abgelehnt mit Begründung. Übernommene Änderungen kommen nach einer Freigabe durch die AGFF auf die Website.

## Daten und KI

- Das Repo ist öffentlich, und Ihr GitHub-Name steht bei Ihren Beiträgen. Wer das nicht möchte, nutzt ein Konto ohne Klarnamen.
- Keine Personen- oder Betriebsdaten in Issues, Pull Requests oder Aufträgen an eine KI. Beispielwerte erfinden und als Beispiel kennzeichnen.
- KI-Werkzeuge senden, was Sie eingeben, an ihren Anbieter. Bei Gratis- und Abo-Konten kann Google Eingaben zur Verbesserung seiner
  Produkte nutzen; die Bedingungen stehen beim jeweiligen Werkzeug.

## Lizenz

Der Code steht unter der EUPL-1.2 (Datei `LICENSE`), © AGFF. Mit einem Pull Request stellen Sie Ihren Beitrag unter dieselbe Lizenz
und bestätigen, dass Sie ihn so beitragen dürfen. Inhalte (Merkblätter, Tabellen, Bilder) fallen nicht darunter; bitte keine fremden
Inhalte ohne Erlaubnis einfügen.

## Kontakt

Fragen im Issue oder an info@agff.ch.
