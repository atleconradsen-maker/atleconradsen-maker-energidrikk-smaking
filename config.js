// Panelsiden: samme kode som den åpne ENERGY LAB-siden, men egne data.
// ID-en til Google-regnearket «Energidrikk Smaking – tester» (delt som «Alle med lenken kan se»).
(function (root) {
  const cfg = { SHEET_ID: '1UGdkX5QQOBn9tS6UIjl4gP5LLvNqNf1fkAS0GWVVFBk', SHEET_NAME: 'Untitled',
    // Apps Script-nettappen (apps-script/Kode.gs) som lagrer nye tester fra legg-inn.html.
    SCRIPT_URL: 'https://script.google.com/macros/s/AKfycbzz3R5GfBdEAmzyDi0IxP1_TwMJAz6p98GaPNKLSsD7Rr9QBh00Srej4QIsIO-aPuA6uw/exec',
    PRIVATE: true,             // ingen likes og deling, merket «Panelet»
    NOTE_BY: 'Atle Conradsen'  // fellesskommentaren i arket vises på denne testeren
  };
  if (typeof module !== 'undefined' && module.exports) { module.exports = cfg; return; }
  root.EDConfig = cfg;
  // Den åpne siden ligger på samme adresse (atleconradsen-maker.github.io), så den deler nettleserlager med denne.
  // Gi panelets lagrede ting (navn, badges, mellomlager) egne nøkler så de to sidene ikke blander seg.
  try {
    const S = Storage.prototype, g = S.getItem, s = S.setItem, r = S.removeItem, k = x => /^ed-/.test(String(x)) ? 'edpanel-' + String(x).slice(3) : x;
    S.getItem = function (x) { return g.call(this, k(x)); };
    S.setItem = function (x, v) { return s.call(this, k(x), v); };
    S.removeItem = function (x) { return r.call(this, k(x)); };
  } catch (e) {}
})(typeof self !== 'undefined' ? self : this);
