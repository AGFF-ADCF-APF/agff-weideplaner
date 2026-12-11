// Referenztests Futterkosten-Schätzer und Weideinfrastruktur-Rechner: Formeln nachgerechnet und
// Referenzwerte (tests/referenz/*.json), siehe tests/weideplaner.spec.js.
const { test, expect } = require('@playwright/test');
const { oeffnen, werte, alsJson } = require('./hilfen');

test.describe('Futterkosten-Schätzer', () => {
  const ERGEBNISSE = ['#stallResult', '#stallBreakdown', '#weideResult', '#weideBreakdown'];

  test('Formeln und Referenzwerte mit Standardeingaben', async ({ page }) => {
    await oeffnen(page, 'Futterkosten_Schaetzer.html');
    const r = await page.evaluate(() => {
      calculate();
      const v = (id) => parseFloat(document.getElementById(id).value) || 0;
      return {
        ein: {
          pacht: v('pachtzins'), ertragWiese: v('ertragWiese') * 100, ertragWeide: v('ertragWeide') * 100,
          ernte: v('erntekosten'), schnitte: v('anzahlSchnitte'), pFaktor: parzellenFaktor(v('parzelle')),
          verlust: v('lagerverlust'), dWiese: v('duengungWiese'), dWeide: v('duengungWeide'),
          pWiese: v('wiesenpflege'), pWeide: v('weidepflege'),
        },
        an: window.__lastResult,
      };
    });
    const e = r.ein;
    const rp = (chf, kg) => (kg > 0 ? (chf / kg) * 100 : 0);
    const roh = rp(e.pacht, e.ertragWiese) + rp(e.ernte * e.schnitte * e.pFaktor, e.ertragWiese)
              + rp(e.dWiese, e.ertragWiese) + rp(e.pWiese, e.ertragWiese);
    const stall = roh * (e.verlust < 100 ? 1 / (1 - e.verlust / 100) : 1);
    const weide = rp(e.pacht, e.ertragWeide) + rp(e.dWeide, e.ertragWeide) + rp(e.pWeide, e.ertragWeide);
    expect(r.an).toEqual({ stall: stall.toFixed(1), weide: weide.toFixed(1) });
    expect(alsJson(await werte(page, ERGEBNISSE))).toMatchSnapshot('futterkosten-standard.json');
  });
});

test.describe('Weideinfrastruktur-Rechner', () => {
  const ERGEBNISSE = ['[id^="result-"]', '[id^="breakdown-"]', '[id^="measure-inv-"]'];

  test('Formeln und Referenzwerte mit Standardeingaben', async ({ page }) => {
    await oeffnen(page, 'Weideinfrastruktur_Rechner.html');
    const r = await page.evaluate(() => {
      calculateAll();
      const zins = parseFloat(document.getElementById('globalZins').value) || 0;
      const milch = (parseFloat(document.getElementById('globalKuehe').value) || 0)
                  * (parseFloat(document.getElementById('globalMilch').value) || 0);
      return {
        zins, milch,
        zeilen: initialData.map((z, i) => ({
          inv: z.inv, jahre: z.jahre, unterhalt: z.unterhalt,
          an: (document.getElementById('result-' + i) || {}).innerText || '',
        })),
      };
    });
    expect(r.zeilen.length).toBeGreaterThan(0);
    for (const [i, z] of r.zeilen.entries()) {
      if (z.inv <= 0) continue;
      const total = z.inv / (z.jahre || 1) + (z.inv / 2) * (r.zins / 100) + z.inv * (z.unterhalt / 100);
      const soll = (r.milch > 0 ? (total / r.milch) * 100 : 0).toFixed(2);
      expect(z.an.replace(/\s+/g, ' ').trim(), `Massnahme ${i + 1}`).toMatch(new RegExp('^' + soll.replace('.', '\\.') + '\\b'));
    }
    expect(alsJson(await werte(page, ERGEBNISSE))).toMatchSnapshot('infrastruktur-standard.json');
  });
});
