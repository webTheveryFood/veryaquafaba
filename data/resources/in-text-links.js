// In-text links toward the pages Google had not indexed yet (inspection of 16 December 2026): each one sits on words
// the source page already says, in a sentence about the destination's subject, never in a heading or an existing link.
// Sources are indexed pages under Resources in the same language; the original pages are not touched. A phrase that is
// no longer on the page is skipped (scripts/check-in-text-links.mjs lists the ones that did not land).
const EN = {
  perCan: '/resources/reference/aquafaba-per-can/',
  chickpeaWater: '/resources/reference/what-is-in-chickpea-water/',
  callsFor: '/resources/reference/recipe-calls-for-aquafaba/',
  crisp: '/resources/reference/keeping-aquafaba-meringues-crisp/',
};
const FR = {
  wholeEgg: '/fr/ressources/outils/convertisseur-oeuf-entier/',
  opened: '/fr/ressources/reference/conservation-apres-ouverture/',
  perCan: '/fr/ressources/reference/quantite-aquafaba-boite-pois-chiches/',
};
const DE = {
  wholeEgg: '/de/ressourcen/werkzeuge/ganzes-ei-umrechner/',
  keeps: '/de/ressourcen/wissen/wie-lange-haltbar/',
  sheet: '/de/ressourcen/profis/technisches-datenblatt/',
};
const NL = {
  chickpeaWater: '/nl/bronnen/kennis/is-aquafaba-kikkererwtenvocht/',
};

export const IN_TEXT = {
  '/resources/applications/cocktails/cocktail-foamer/': [['a can of chickpeas', EN.perCan]],
  '/resources/applications/cocktails/quillaia-foamers/': [['a tin of chickpeas', EN.perCan]],
  '/resources/reference/meringue-without-cream-of-tartar/': [['chickpea cooking water', EN.chickpeaWater]],
  '/resources/aquafaba-powder/what-is-aquafaba-powder/': [['cooking water of chickpeas', EN.chickpeaWater]],
  '/resources/egg-substitutes/vegan-january/': [['calls for aquafaba', EN.callsFor]],
  '/resources/applications/christmas-pavlova/': [['an airtight container', EN.crisp]],
  '/resources/applications/holiday-desserts/': [['an airtight tin', EN.crisp]],

  '/fr/ressources/substitut-oeuf/': [['les œufs entiers', FR.wholeEgg]],
  '/fr/ressources/applications/cocktails/ingredients-foamer/': [['une fois ouvert', FR.opened]],
  '/fr/ressources/applications/mayonnaise/': [['une fois ouvert', FR.opened]],
  '/fr/ressources/applications/cocktails/foamer-cocktail/': [['une boîte de pois chiches', FR.perCan]],
  '/fr/ressources/reference/composition-du-jus-de-pois-chiches/': [['une boîte de pois chiches', FR.perCan]],
  '/fr/ressources/reference/composition-very-aquafaba/': [['légère note torréfiée', '/fr/ressources/reference/gout-de-laquafaba/']],
  '/fr/ressources/substitut-oeuf/noel-sans-oeufs/': [['monter en neige', '/fr/ressources/substitut-oeuf/substitut-doeuf-a-monter/']],
  '/fr/ressources/reference/cuisson-meringues-aquafaba/': [["un aquafaba prêt à l'emploi", '/fr/ressources/reference/aquafaba-maison-ou-pret/']],
  '/fr/ressources/ou-acheter/france/': [['monte, lie et émulsionne', '/fr/ressources/reference/mousser-lier-emulsionner/']],
  '/fr/ressources/reference/reconstitution-poudre/': [["substitut végétal au blanc d'œuf", '/fr/ressources/substitut-oeuf/blanc-doeuf-vegetal-a-acheter/']],
  '/fr/ressources/reference/avant-utilisation-aquafaba/': [["apport d'eau supplémentaire", '/fr/ressources/reference/equilibre-de-l-eau/']],

  '/de/ressourcen/ei-ersatz/': [['ganze Eier', DE.wholeEgg]],
  '/de/ressourcen/ei-ersatz/vollei/': [['Ein ganzes Ei', DE.wholeEgg], ['der Wasseranteil', '/de/ressourcen/wissen/wasseranteil-rezeptur/']],
  '/de/ressourcen/anwendungen/mayonnaise/': [['nach dem Öffnen', DE.keeps]],
  '/de/ressourcen/anwendungen/cocktails/foamer-zutaten/': [['nach dem Öffnen', DE.keeps]],
  '/de/ressourcen/wissen/very-aquafaba-zusammensetzung/': [['einfrieren', '/de/ressourcen/wissen/aquafaba-einfrieren/'], ['ein Einkäufer', '/de/ressourcen/profis/einkauf-fragen/']],
  '/de/ressourcen/wo-kaufen/aquafaba-im-supermarkt/': [['das abgegossene Wasser aus der Dose', '/de/ressourcen/wissen/selbst-gemacht-oder-fertig/']],
  '/de/ressourcen/anwendungen/mayonnaise/prozess-und-kontrolle/': [['vegane Mayonnaise', '/de/ressourcen/anwendungen/mayonnaise-mit-aquafaba-selber-machen/']],
  '/de/ressourcen/wissen/aquafaba-menge-pro-dose/': [['die Mengen umrechnen', '/de/ressourcen/werkzeuge/rezept-umrechner/']],
  '/de/ressourcen/wissen/vor-der-verwendung/': [['Brownies', '/de/ressourcen/ei-ersatz/brownies-ohne-eier/']],
  '/de/ressourcen/anwendungen/schokoladenmousse/': [['unterheben', '/de/ressourcen/wissen/schokolade-unter-aquafaba-heben/']],
  '/de/ressourcen/anwendungen/weihnachtsdesserts-mit-aquafaba/': [['außen knusprig', '/de/ressourcen/wissen/aquafaba-baisers-knusprig-halten/']],
  '/de/ressourcen/wissen/pulver-anruehren/': [['das technische Datenblatt', DE.sheet]],
  '/de/ressourcen/profis/gemeinschaftsverpflegung/': [['Eine Zentralküche', '/de/ressourcen/profis/zentralkueche-wochenplan/']],
  '/de/ressourcen/fluessiges-aquafaba/': [['auf Aquafaba umstellen', '/de/ressourcen/profis/zutatenwechsel/']],
  '/de/ressourcen/fluessiges-aquafaba/10l-bag-in-box/': [['einer Großküche', '/de/ressourcen/profis/einkauf-grosskueche/']],
  '/de/ressourcen/anwendungen/cocktails/cocktail-foamer/': [['eine dichte weiße Schaumkrone', '/de/ressourcen/profis/stabile-schaumkrone/']],
  '/de/ressourcen/anwendungen/cocktails/aquafaba-fuer-cocktails-kaufen/': [['seinen Platz hinter der Bar', '/de/ressourcen/profis/lagerung-an-der-bar/']],
  '/de/ressourcen/anwendungen/cocktails/getraenkehersteller/': [['Sour-Mix', '/de/ressourcen/profis/sour-basis-in-der-flasche/']],
  '/de/ressourcen/profis/lebensmittelindustrie/': [['freigegebenen Spezifikation', '/de/ressourcen/profis/spezifikation-anfragen/']],
  '/de/ressourcen/aquafaba-pulver/was-ist-aquafaba-pulver/': [['einen Backversuch', '/de/ressourcen/profis/backversuch/']],
  '/de/ressourcen/wo-kaufen/singapur/': [['die Hotelbar', '/de/ressourcen/profis/hotelbars/']],

  '/nl/bronnen/ei-vervanger/': [['hele eieren', '/nl/bronnen/hulpmiddelen/heel-ei-omrekenen/'], ['kookvocht van kikkererwten', NL.chickpeaWater]],
  '/nl/bronnen/ei-vervanger/feesttaart-zonder-ei/': [['het kookvocht van kikkererwten', NL.chickpeaWater]],
  '/nl/bronnen/kennis/': [['tot 3 maanden invriezen', '/nl/bronnen/kennis/aquafaba-invriezen/']],
  '/nl/bronnen/kennis/poeder-aanmaken/': [['Aquafabapoeder', '/nl/bronnen/aquafabapoeder/wat-is-aquafabapoeder/']],
  '/nl/bronnen/kennis/hoeveel-aquafaba-in-een-blik/': [['vocht uit blik', '/nl/bronnen/kennis/zelfgemaakt-of-kant-en-klaar/']],
  '/nl/bronnen/kennis/samenstelling-very-aquafaba/': [['inkoper', '/nl/bronnen/professionals/vragen-van-inkopers/']],
  '/nl/bronnen/kennis/welke-aquafaba-kopen/': [['de technische fiche', '/nl/bronnen/professionals/technische-fiche/'], ['een specificatie', '/nl/bronnen/professionals/specificatie-aanvragen/']],
  '/nl/bronnen/toepassingen/mayonaise/': [['vegan mayonaise', '/nl/bronnen/toepassingen/zelf-mayonaise-maken-met-aquafaba/']],
  '/nl/bronnen/toepassingen/chocolademousse/': [['het spatelen', '/nl/bronnen/kennis/chocolade-door-aquafaba-spatelen/']],
  '/nl/bronnen/toepassingen/chocolademousse/hoeveelheden-berekenen/': [['opgeklopte aquafaba', '/nl/bronnen/toepassingen/opgeklopte-aquafaba-voor-desserts/']],
  '/nl/bronnen/ei-vervanger/cakemix-zonder-ei/': [['het beslag binden', '/nl/bronnen/kennis/schuimen-binden-emulgeren/']],
  '/nl/bronnen/toepassingen/cocktails/white-lady/': [['bij evenementen', '/nl/bronnen/hulpmiddelen/cocktails-evenement/']],
  '/nl/bronnen/professionals/sauzen-dressings/': [['het opschalen', '/nl/bronnen/professionals/bereidingen-opschalen/']],
  '/nl/bronnen/professionals/foodservice/': [['Een centrale keuken', '/nl/bronnen/professionals/centrale-keuken-weekplanning/']],
  '/nl/bronnen/vloeibare-aquafaba/10l-bag-in-box/': [['grootkeukens', '/nl/bronnen/professionals/inkoop-grootkeuken/']],
  '/nl/bronnen/toepassingen/cocktails/drankproducenten/': [['sourmix', '/nl/bronnen/professionals/sourbasis-in-de-fles/']],
  '/nl/bronnen/toepassingen/cocktails/alcoholvrije-foamer/': [['alcoholvrije sours', '/nl/bronnen/professionals/alcoholvrije-sours/']],
  '/nl/bronnen/toepassingen/cocktails/cocktails-maken-met-aquafaba/': [['longdrinks', '/nl/bronnen/toepassingen/cocktails/longdrinks/'], ['een drukke service', '/nl/bronnen/professionals/drukke-bar/']],
  '/nl/bronnen/toepassingen/cocktails/': [['stabiele, zijdezachte schuimkraag', '/nl/bronnen/professionals/blijvende-schuimkraag/']],
  '/nl/bronnen/toepassingen/cocktails/aquafaba-voor-cocktails-kopen/': [['een vaste plek achter de bar', '/nl/bronnen/professionals/bewaren-achter-de-bar/']],
  '/nl/bronnen/professionals/voedingsindustrie/': [['een offerte', '/nl/bronnen/professionals/leveringsofferte/']],
  '/nl/bronnen/hulpmiddelen/poeder-berekenen/': [['in de banketbakkerij', '/nl/bronnen/hulpmiddelen/planner-banketbakkerij/']],
};

// The phrase as a pattern: any apostrophe, any space (the copy has typographic apostrophes and no-break spaces).
const pattern = (phrase) => new RegExp(`(^|[^\\p{L}\\p{N}-])(${phrase
  .replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/'/g, "['’]").replace(/ /g, '\\s+')})(?![\\p{L}\\p{N}-])`, 'u');

const esc = (t) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

// Wraps the first match outside a tag, a link, a heading and a table header; returns null when it did not land.
function wrap(html, re, href) {
  let inLink = 0; let inHead = false; let placed = false;
  const out = html.split(/(<[^>]+>)/).map((part) => {
    if (placed) return part;
    if (part.startsWith('<')) {
      if (/^<a\b/i.test(part)) inLink++; else if (/^<\/a>/i.test(part)) inLink--;
      else if (/^<(h[1-6]|th)\b/i.test(part)) inHead = true; else if (/^<\/(h[1-6]|th)>/i.test(part)) inHead = false;
      return part;
    }
    if (inLink || inHead || !re.test(part)) return part;
    placed = true;
    return part.replace(re, (m, pre, words) => `${pre}<a href="${href}">${words}</a>`);
  }).join('');
  return placed ? out : null;
}

export function addInTextLinks(pages) {
  for (const [route, links] of Object.entries(IN_TEXT)) {
    const page = pages[route];
    if (!page) continue;
    const slots = [];
    // A plain-text lead becomes hero.textHtml once a link lands in it (the templates render that one when it is there).
    const leadText = typeof page.hero?.text === 'string' && !page.hero.html ? page.hero.textHtml || esc(page.hero.text) : null;
    const lead = leadText ? { html: leadText } : null;
    if (lead) slots.push([lead, 'html']);
    if (typeof page.hero?.html === 'string') slots.push([page.hero, 'html']);
    for (const s of page.sections || []) {
      if (typeof s.html === 'string') slots.push([s, 'html']);
      for (const i of s.items || []) if (typeof i.aHtml === 'string') slots.push([i, 'aHtml']);
    }
    for (const [phrase, href] of links) {
      if (!pages[href] || slots.some(([o, k]) => o[k].includes(`href="${href}"`))) continue;
      const re = pattern(phrase);
      for (const [o, k] of slots) {
        const html = wrap(o[k], re, href);
        if (html) { o[k] = html; break; }
      }
    }
    if (lead && lead.html !== leadText) page.hero.textHtml = lead.html;
  }
}
