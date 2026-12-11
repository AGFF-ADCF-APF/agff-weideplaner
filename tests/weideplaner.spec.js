// Referenztests AGFF-Weideplaner v1, v2, v3.
//
// 1. Formelprüfung: liest die Eingaben jeder Phase aus der Seite, rechnet die Formeln des Excel-Originals
//    (Spalten B–Q, wie in v1) hier unabhängig nach und vergleicht mit der Anzeige.
// 2. Referenzwerte: alle angezeigten Ergebnisse mit den Standardeingaben und in einigen Szenarien,
//    gespeichert in tests/referenz/*.json. Ändert sich eine Rechnung unabsichtlich, wird der Test rot.
//    Ändert sie sich absichtlich, erneuert die AGFF die Referenzwerte (README «Tests»).
const { test, expect } = require('@playwright/test');
const { oeffnen, werte, alsJson } = require('./hilfen');

const ERGEBNISSE = [
  '.F_res', '.G_res', '.Hu_res', '.K_res', '.L_res', '.M_res', '.N_res', '.P_res', '.Q_res', '.Ik_res', '.Jk_res',
  '#avgM', '#avgI', '#avgJ', '#koppelRefBody', '#costSummaryGrid', '#compareBody',
];

const VERSIONEN = [
  { name: 'v1', datei: 'AGFF_Weideplaner_v1.html', duerre: false },
  { name: 'v2', datei: 'AGFF_Weideplaner_v2.html', duerre: true },
  { name: 'v3', datei: 'AGFF_Weideplaner_v3.html', duerre: true },
];

// Eingaben und Anzeige je Phase aus der Seite
async function phasen(page) {
  return page.evaluate(() => {
    const n = typeof PHASE_COUNT !== 'undefined' ? PHASE_COUNT : 4;
    const v = (id) => { const el = document.getElementById(id); return el ? (parseFloat(el.value) || 0) : 0; };
    const t = (cls, i) => { const el = document.querySelectorAll('.' + cls)[i]; return el ? el.innerText.trim() : null; };
    const aus = [];
    for (let i = 0; i < n; i++) {
      aus.push({
        ein: { B: v('B' + i), C: v('C' + i), D: v('D' + i), E: v('E' + i), I: v('Iu' + i), J: v('Ju' + i), O: v('Ou' + i) },
        an: { F: t('F_res', i), G: t('G_res', i), Hu: t('Hu_res', i), K: t('K_res', i), L: t('L_res', i), M: t('M_res', i),
              N: t('N_res', i), P: t('P_res', i), Q: t('Q_res', i), Ik: t('Ik_res', i), Jk: t('Jk_res', i) },
      });
    }
    return aus;
  });
}

// Formeln des Excel-Originals (v1), unabhängig von der Seite nachgerechnet
function umtriebSoll({ B, C, D, E, I, J, O }) {
  const F = (E * D) / 100;
  const G = F > 0 ? B / F : 0;
  const Hu = G > 0 ? C / G : 0;
  const K = G * F * I + J;
  const L = K - J;
  const M = L > 0 ? (1 / L) * C * F : 0;
  const N = C > 0 ? (M / C) * 100 : 0;
  const P = M * O;
  const Q = O > 0 ? I / O : 0;
  return { F: F.toFixed(2), G: G.toFixed(2), Hu: Hu.toFixed(2), K: K.toFixed(2), L: L.toFixed(2), M: M.toFixed(3),
           N: N.toFixed(2), P: P.toFixed(2), Q: String(Math.ceil(Q)) };
}

function kurzrasenSoll({ B, C, D, E }) {
  const F = (E * D) / 100;
  const G = F > 0 ? B / F : 0;
  const Ik = B > 0 ? (F * C) / B : 0;
  const Jk = C > 0 ? (Ik / C) * 100 : 0;
  return { F: F.toFixed(2), G: G.toFixed(2), Ik: Ik.toFixed(3), Jk: Jk.toFixed(2) };
}

async function formelnPruefen(page, system) {
  const liste = await phasen(page);
  expect(liste.length).toBeGreaterThan(0);
  liste.forEach((p, i) => {
    const soll = system === 'umtrieb' ? umtriebSoll(p.ein) : kurzrasenSoll(p.ein);
    for (const [k, w] of Object.entries(soll)) {
      expect(p.an[k], `Phase ${i + 1}, Spalte ${k} (Eingaben ${JSON.stringify(p.ein)})`).toBe(w);
    }
  });
}

// Andere Eingaben als die Standardwerte: Tierzahl und Weideanteil in jeder Phase
async function eingabenAendern(page) {
  await page.evaluate(() => {
    const n = typeof PHASE_COUNT !== 'undefined' ? PHASE_COUNT : 4;
    for (let i = 0; i < n; i++) {
      const c = document.getElementById('C' + i); if (c) c.value = String(23 + i * 4);
      const e = document.getElementById('E' + i); if (e && !e.readOnly && !e.disabled) e.value = String(70 + i * 5);
    }
    calculate();
  });
}

for (const v of VERSIONEN) {
  test.describe(`Weideplaner ${v.name}`, () => {
    test('Umtriebsweide: Formeln und Referenzwerte mit Standardeingaben', async ({ page }) => {
      await oeffnen(page, v.datei);
      await formelnPruefen(page, 'umtrieb');
      expect(alsJson(await werte(page, ERGEBNISSE))).toMatchSnapshot(`weideplaner-${v.name}-umtrieb.json`);
    });

    test('Umtriebsweide: Formeln mit geänderten Eingaben', async ({ page }) => {
      await oeffnen(page, v.datei);
      await eingabenAendern(page);
      await formelnPruefen(page, 'umtrieb');
      expect(alsJson(await werte(page, ERGEBNISSE))).toMatchSnapshot(`weideplaner-${v.name}-umtrieb-geaendert.json`);
    });

    test('Kurzrasenweide: Formeln und Referenzwerte', async ({ page }) => {
      await oeffnen(page, v.datei);
      await page.evaluate(() => { setSystem('kurzrasen'); calculate(); });
      await formelnPruefen(page, 'kurzrasen');
      expect(alsJson(await werte(page, ERGEBNISSE))).toMatchSnapshot(`weideplaner-${v.name}-kurzrasen.json`);
    });

    if (v.duerre) {
      test('Dürre-Szenario: Formeln und Referenzwerte', async ({ page }) => {
        await oeffnen(page, v.datei);
        await page.evaluate(() => { setSzenario('duerre'); calculate(); });
        await formelnPruefen(page, 'umtrieb');
        expect(alsJson(await werte(page, ERGEBNISSE))).toMatchSnapshot(`weideplaner-${v.name}-duerre.json`);
      });
    }
  });
}
