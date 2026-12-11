// Gemeinsame Hilfen der Referenztests.
const path = require('path');
const { pathToFileURL } = require('url');

// Fester Tag: Die Weideplaner rechnen mit Daten im laufenden Jahr (Phasen, Monate, Schaltjahr).
// Ohne festes Datum würden sich die Referenzwerte zum Jahreswechsel ändern.
const FESTER_TAG = new Date('2026-06-15T10:00:00+02:00');

// Seite frisch öffnen (leerer localStorage, da jeder Test einen neuen Browser-Kontext hat),
// ohne Zugriffe ins Netz (Open-Meteo, Schriften): die Rechnung darf nicht davon abhängen.
async function oeffnen(page, datei) {
  await page.clock.setFixedTime(FESTER_TAG);
  await page.route(/^https?:\/\//, (route) => route.abort());
  await page.goto(pathToFileURL(path.join(__dirname, '..', datei)).href);
  await page.waitForLoadState('load');
}

// Text aller Elemente je Selektor, Leerraum vereinheitlicht. Fehlt ein Selektor auf der Seite, fehlt er
// auch im Ergebnis (v1 hat z. B. keinen Szenario-Vergleich).
async function werte(page, selektoren) {
  return page.evaluate((sel) => {
    const aus = {};
    for (const s of sel) {
      const els = Array.from(document.querySelectorAll(s));
      if (els.length) aus[s] = els.map((e) => e.innerText.replace(/\s+/g, ' ').trim());
    }
    return aus;
  }, selektoren);
}

function alsJson(obj) {
  return JSON.stringify(obj, null, 2) + '\n';
}

module.exports = { oeffnen, werte, alsJson };
