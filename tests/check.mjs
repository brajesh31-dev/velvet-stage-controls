import assert from 'node:assert/strict';
import {readFile,readdir} from 'node:fs/promises';
import {execFileSync} from 'node:child_process';
import {ITEMS,TARGET} from '../catalog.js';
const manifest=JSON.parse(await readFile('package.json','utf8'));
assert.equal(TARGET,71);assert.ok(ITEMS.length<=TARGET);
assert.deepEqual(ITEMS.map(i=>i.slug).sort(),(await readdir('controls')).map(x=>x.replace(/\.js$/,'')).sort());assert.equal(Object.keys(manifest.exports).length,ITEMS.length);assert.equal(manifest.dependencies,undefined);
for(const item of ITEMS){const f='controls/'+item.slug+'.js',s=await readFile(f,'utf8');assert.equal(manifest.exports['./'+item.slug],'./'+f);assert.ok(s.includes('customElements.define('));assert.ok(s.includes('<style>'));assert.ok(!/\bimport\b\s*(?:\(|[\w{*])/.test(s),'external module '+f);assert.ok(!/\b(?:https?:\/\/|url\(\s*['"]?\/)/.test(s),'external URL '+f);execFileSync(process.execPath,['--check',f])}
console.log(ITEMS.length+' independent stage modules, no runtime imports or external assets.');
