/** Actual clean local tarball install; explicit offline mode, no lifecycle scripts or registry lookup. */
import {readFile,writeFile,mkdtemp,rm,readdir} from 'node:fs/promises';
import {join,resolve} from 'node:path';
import {tmpdir} from 'node:os';
import {execFileSync} from 'node:child_process';
import assert from 'node:assert/strict';
import {ITEMS} from '../catalog.js';
const root=resolve('.'),out=resolve(process.argv[2]||'local-archives'),install=await mkdtemp(join(tmpdir(),'stage-install-verification-'));
try{
 const version=JSON.parse(await readFile('package.json','utf8')).version;
 const names=(await readdir(out)).filter(f=>f.endsWith('.tgz')).sort();
 assert.equal(names.length,ITEMS.length+1);
 assert.deepEqual(names,[...ITEMS.map(x=>'brajesh31-dev-'+x.slug+'-'+version+'.tgz'),'brajesh31-dev-velvet-stage-controls-'+version+'.tgz'].sort());
 await writeFile(join(install,'package.json'),'{"name":"stage-install-verification","version":"1.0.0","private":true}\n');
 await writeFile(join(install,'.npmrc'),'registry=https://npm.pkg.github.com\noffline=true\nignore-scripts=true\naudit=false\nfund=false\n');
 execFileSync('npm',['install','--offline','--ignore-scripts','--no-audit','--no-fund','--registry=https://npm.pkg.github.com','--cache',join(install,'.npm-cache'),...names.map(f=>join(out,f))],{cwd:install,stdio:'inherit'});
 const scope=join(install,'node_modules','@brajesh31-dev');
 for(const x of ITEMS){let p=join(scope,x.slug),source=await readFile(join(root,'controls',x.slug+'.js'));assert.deepEqual(await readFile(join(p,x.slug+'.js')),source);assert.deepEqual(await readFile(join(scope,'velvet-stage-controls','controls',x.slug+'.js')),source);let pkg=JSON.parse(await readFile(join(p,'package.json'),'utf8'));assert.equal(pkg.name,'@brajesh31-dev/'+x.slug);assert.equal(pkg.version,version);assert.equal(pkg.dependencies,undefined);assert.equal(pkg.exports['.'],'./'+x.slug+'.js');}
 const umbrella=JSON.parse(await readFile(join(scope,'velvet-stage-controls','package.json'),'utf8'));assert.equal(umbrella.name,'@brajesh31-dev/velvet-stage-controls');assert.equal(umbrella.version,version);assert.equal(umbrella.dependencies,undefined);assert.equal(Object.keys(umbrella.exports).length,ITEMS.length);
 console.log(ITEMS.length+' individual archives and umbrella actually installed offline, every source byte matched; zero runtime dependencies.');
}finally{await rm(install,{recursive:true,force:true})}
