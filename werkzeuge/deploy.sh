#!/bin/bash
# Deploy des Weideplaners nach KAS -> https://app.graswachstum.ch/weideplaner/
#
# Ziel ist <Konto>/apps/weideplaner/public; die oeffentliche Adresse haengt
# ueber den Symlink app.graswachstum.ch/weideplaner -> ../apps/weideplaner/public daran
# (gleiches Muster wie herbar). Veroeffentlicht werden nur die Web-Dateien: HTML und
# Symbole. README, Docker- und nginx-Konfiguration der lokalen Testumgebung bleiben hier.
#
# Ablauf: Kopie der Web-Dateien mit eingesetztem Commit -> Sicherung des Server-Ordners ->
# alte Sicherungen aufraeumen (neueste behalten, von den aelteren je Kalenderwoche eine) ->
# rsync der Kopie -> Abgleich (Pruefsummen, ohne Aenderung).
#
# Stand der Software: jede Seite traegt im Fuss «v x.y.z<!--commit-->». Der Deploy ersetzt
# <!--commit--> in der hochgeladenen Kopie durch « #abc1234» (mit «+», wenn Web-Dateien nicht
# committete Aenderungen haben); im Repo steht nie ein Commit.
#
# SSH-Ziel (Benutzer@Server des Hosting-Kontos) steht nicht im Repo (oeffentlich), sondern in
# werkzeuge/deploy-ziel.lokal (eine Zeile ssh-<konto>@<server>, in .gitignore) oder in der
# Umgebungsvariable WEIDEPLANER_SSH_ZIEL. <Konto> = /www/htdocs/<Kontoname>.
#
# Aufruf: werkzeuge/deploy.sh [--trocken]
set -euo pipefail
# SSH-Agent: auf dem Laptop im GNOME-Schluesselbund, auf dem Heimserver der normale
# Agent der Sitzung. Einen bereits gesetzten Agenten nie ueberschreiben.
if [ ! -S "${SSH_AUTH_SOCK:-}" ] && [ -S "/run/user/$(id -u)/keyring/ssh" ]; then
  export SSH_AUTH_SOCK="/run/user/$(id -u)/keyring/ssh"
fi
cd "$(dirname "$0")/.."
ZIEL=${WEIDEPLANER_SSH_ZIEL:-$(head -n1 werkzeuge/deploy-ziel.lokal 2>/dev/null || true)}
[[ "$ZIEL" =~ ^ssh-([a-z0-9]+)@[a-z0-9.-]+$ ]] \
  || { echo "SSH-Ziel fehlt: werkzeuge/deploy-ziel.lokal (ssh-<konto>@<server>) oder WEIDEPLANER_SSH_ZIEL"; exit 1; }
W=/www/htdocs/${BASH_REMATCH[1]}
ORDNER=$W/apps/weideplaner/public
SICHERUNGEN=$W/apps/weideplaner-sicherungen

# Positivliste: nur diese Dateien gehoeren ins Web. --delete raeumt den Server-Ordner
# entsprechend auf; ausgeschlossene Dateien dort werden dabei nicht angetastet.
# .htaccess macht v3 zur Startseite des Ordners (DirectoryIndex).
NUR=(--include='/.htaccess' --include='/agff-apps.js' --include='*.html' --include='*.png' --include='*.ico' --include='*.svg' --exclude='*')
# Rechte gehoeren in jeden Aufruf: sonst meldet der Abgleich fuer jede Datei einen
# Rechteunterschied (lokal 664, auf dem Server 644).
RECHTE=(--chmod=D755,F644)

# Kopie der Web-Dateien (Zeiten bleiben: der Fuss zeigt das Aenderungsdatum der Datei) und
# Commit einsetzen. Hochgeladen wird der Arbeitsordner, darum «+» bei Aenderungen daran.
BAU=$(mktemp -d)
trap 'rm -rf "$BAU"' EXIT
rsync -a "${NUR[@]}" ./ "$BAU/"
COMMIT=$(git rev-parse --short=7 HEAD)
if [ -n "$(git status --porcelain -- ':(glob).htaccess' ':(glob)agff-apps.js' ':(glob)*.html' ':(glob)*.png' ':(glob)*.ico' ':(glob)*.svg')" ]; then
  COMMIT="$COMMIT+"
fi
for f in "$BAU"/*.html; do
  sed -i "s|<!--commit-->| #$COMMIT|" "$f"
  touch -r "./$(basename "$f")" "$f"
done
echo "Stand: #$COMMIT"

if [ "${1:-}" = "--trocken" ]; then
  echo "Was sich aendern wuerde (nichts wird geschrieben):"
  rsync -an -c --itemize-changes --delete "${RECHTE[@]}" "${NUR[@]}" "$BAU/" "$ZIEL:$ORDNER/"
  exit 0
fi

STEMPEL=$(date +%Y%m%d-%H%M%S)
ssh "$ZIEL" "mkdir -p $SICHERUNGEN && cd $(dirname $ORDNER) && tar czf $SICHERUNGEN/weideplaner-$STEMPEL.tgz public && ls -la $SICHERUNGEN/weideplaner-$STEMPEL.tgz"

# Aufraeumen nach der Regel des Benutzers: neueste Sicherung behalten, von den aelteren
# je Kalenderwoche nur die juengste.
ssh "$ZIEL" "ls -1 $SICHERUNGEN/weideplaner-20[0-9][0-9][0-9][0-9][0-9][0-9]-*.tgz 2>/dev/null | sort -r" \
  | while read -r f; do
      tag=$(basename "$f" | sed -E 's/^weideplaner-([0-9]{8})-.*/\1/')
      echo "$f $(date -d "$tag" +%G-W%V)"
    done \
  | awk 'NR == 1 { next } { if (gesehen[$2]++) print $1 }' \
  | while read -r f; do echo "loeschen $(basename "$f")"; ssh "$ZIEL" "rm -- '$f'"; done

# -c: Pruefsummen statt Groesse+Zeit. Der eingesetzte Commit aendert weder Groesse noch
# Dateizeit (die bleibt fuer das Stand-Datum), sonst wuerde rsync die Seite ueberspringen.
rsync -a -c --delete "${RECHTE[@]}" "${NUR[@]}" "$BAU/" "$ZIEL:$ORDNER/"
echo "Abgleich (leer = gleich):"
rsync -an -c --itemize-changes --delete "${RECHTE[@]}" "${NUR[@]}" "$BAU/" "$ZIEL:$ORDNER/" | grep -v '^\.d' || true
echo "Fertig: https://app.graswachstum.ch/weideplaner/"
