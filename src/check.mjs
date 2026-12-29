// Run after build.mjs. Validate the same static files GitHub Pages publishes.
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { strict as assert } from 'node:assert';
import { fileURLToPath } from 'node:url';
import { projects } from './projects.mjs';
import { themes } from './themes.mjs';

const root = new URL('../', import.meta.url);
const get = name => readFileSync(new URL(name, root), 'utf8');
const files = readdirSync(fileURLToPath(root), {recursive:true})
  .map(path => path.replaceAll('\\','/')).filter(path => path.endsWith('.html') && !path.startsWith('.git/'));
const pages = new Map(files.map(path=>[path,get(path)]));
const origin = 'https://clistenys.github.io/';
let links = 0;
let tabs = 0;

for (const [path, html] of pages) {
  assert(!/lorem\s+ipsum/i.test(html), path);
  assert(/<html [^>]*lang="(en|pt-BR)"/.test(html), path);
  if (html.includes('data-theme=')) {
    const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map(m=>m[1]);
    assert.equal(new Set(ids).size,ids.length,path+' duplicate IDs');
    for (const [,id] of html.matchAll(/role="tab" [^>]*aria-controls="([^"]+)"/g)) {
      assert(ids.includes(id),path+' missing panel '+id);
      tabs++;
    }
    for (const [,file] of html.matchAll(/background-image:url\('([^']+)'\)/g)) {
      assert(existsSync(new URL(file,new URL(path,root))),path+' missing icon '+file);
    }
  }
  for (const [,url] of html.matchAll(/\b(?:href|src|poster)="([^"]+)"/g)) {
    const target = new URL(url, origin + path);
    if (!target.href.startsWith(origin)) continue;
    let name = decodeURIComponent(target.pathname.slice(1));
    if (!name || name.endsWith('/')) name += 'index.html';
    const local = new URL(name, root);
    assert(existsSync(local) && statSync(local).isFile(), `${path} -> ${name}`);
    if (target.hash) {
      assert(pages.get(name)?.includes(`id="${target.hash.slice(1)}"`), `${path} -> ${url}`);
    }
    links++;
  }
}
assert.equal(new Set(projects.map(p=>p.slug)).size,projects.length);
for (const [file, suffix] of [['index.html',''], ['en.html','en.html']]) {
  for (const {slug,title} of projects) {
    const route = slug+'/'+suffix;
    const page = pages.get(slug+'/'+file);
    assert(pages.get(file).includes(`href="./${route}"`),route);
    assert(page?.includes(`rel="canonical" href="${origin+route}"`),route);
    assert(page.includes(`<title>${title}`),route);
    assert.equal(page.match(/<h1\b/g)?.length,1,route);
    if (slug === 'sphirit') continue;
    assert(page.includes('data-theme="'+slug+'"') && themes[slug]?.length === 3,route);
    const counts = {'tecaverso-labs':12,reciclaverso:19,ayara:11,'checklist-veicular-vr':6};
    assert.equal(page.match(/role="tab"/g)?.length, counts[slug] || 3,route);
    if (slug==='tecaverso-labs') assert.equal(page.match(/type="range"/g)?.length,12);
    if (slug==='checklist-veicular-vr') assert.equal(page.match(/aria-current=/g)?.length,10);
  }
}
console.log(`${pages.size} HTML files, ${projects.length} bilingual projects, ${tabs} tabs, ${links} local references OK.`);
