// Lists the in-text links of data/resources/in-text-links.js that did not land on the built site.
// Usage: node scripts/check-in-text-links.mjs http://localhost:3058
import { IN_TEXT } from '../data/resources/in-text-links.js';

const base = process.argv[2] || 'http://localhost:3058';
let ok = 0; const missing = [];
for (const [route, links] of Object.entries(IN_TEXT)) {
  const html = await (await fetch(base + route)).text();
  const main = html.slice(html.indexOf('<main'), html.lastIndexOf('</main>'));
  for (const [phrase, href] of links) {
    const n = main.split(`href="${href}"`).length - 1;
    if (n) ok++; else missing.push(`${route}  «${phrase}»  ${href}`);
  }
}
console.log(`${ok} placed, ${missing.length} missing`);
for (const m of missing) console.log('  ' + m);
process.exitCode = missing.length ? 1 : 0;
