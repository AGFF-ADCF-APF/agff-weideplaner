// Referenztests der Rechner (tests/). Laufen bei jedem Pull Request auf GitHub (.github/workflows/tests.yml)
// und auf dem Heimserver mit werkzeuge/test.sh, beides im selben Playwright-Image.
const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
  testDir: 'tests',
  // Referenzwerte ohne Plattform-Endung, eine Datei je Fall: tests/referenz/<name>.json
  snapshotPathTemplate: '{testDir}/referenz/{arg}{ext}',
  // Auf GitHub nie Referenzen schreiben: fehlt eine, ist der Test rot.
  updateSnapshots: process.env.CI ? 'none' : 'missing',
  forbidOnly: !!process.env.CI,
  retries: 0,
  reporter: process.env.CI ? [['github'], ['list']] : 'list',
  use: {
    browserName: 'chromium',
    // Zahlen- und Datumsformat wie bei den Leuten in der Schweiz (toLocaleString «de-CH»)
    locale: 'de-CH',
    timezoneId: 'Europe/Zurich',
    viewport: { width: 1280, height: 900 },
  },
});
