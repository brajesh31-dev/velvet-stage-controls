/**
 * Completely offline tar archives: no package-manager executable or registry.
 * Uses the standard npm package/ prefix; exact file content verification follows.
 * The assembled files are archive candidates, not proof of npm installation.
 */
import {readFile,writeFile,mkdtemp,mkdir,cp,rm,readdir} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join,resolve} from 'node:path';
import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
import {ITEMS} from '../catalog.js';
const root=resolve('.'),out=resolve(process.argv[2]||'local-archives'),base=await mkdtemp(join(tmpdir(),'stage-local-'));
await mkdir(out,{recursive:true});
const manifest=JSON.parse(await readFile('package.json','utf8'));
try{
 const packages=[];
 for(const item of ITEMS){
  const dir=join(base,item.slug,'package');await mkdir(dir,{recursive:true});
  await cp(join(root,'controls',item.slug+'.js'),join(dir,item.slug+'.js'));await cp('LICENSE',join(dir,'LICENSE'));
  let pkg={name:'@brajesh31-dev/'+item.slug,version:manifest.version,type:'module',description:item.description,license:'MIT',exports:{'.':'./'+item.slug+'.js'},files:[item.slug+'.js','LICENSE'],repository:{type:'git',url:'git+https://github.com/brajesh31-dev/velvet-stage-controls.git'},publishConfig:{registry:'https://npm.pkg.github.com'}};
  await writeFile(join(dir,'package.json'),JSON.stringify(pkg,null,2)+'\n');
  packages.push({folder:join(base,item.slug),name:'brajesh31-dev-'+item.slug+'-'+manifest.version+'.tgz'});
 }
 const dir=join(base,'umbrella','package');await mkdir(dir,{recursive:true});for(const f of manifest.files)await cp(f,join(dir,f),{recursive:true});
 const umbrella={...manifest,publishConfig:{registry:'https://npm.pkg.github.com'}};delete umbrella.private;delete umbrella.scripts;delete umbrella.devDependencies;
 await writeFile(join(dir,'package.json'),JSON.stringify(umbrella,null,2)+'\n');
 packages.push({folder:join(base,'umbrella'),name:'brajesh31-dev-velvet-stage-controls-'+manifest.version+'.tgz'});
 for(const p of packages)execFileSync('tar',['--sort=name','--mtime=@0','--owner=0','--group=0','--numeric-owner','-czf',join(out,p.name),'-C',p.folder,'package']);
 const all=packages.map(p=>p.name).sort();assert.equal(all.length,ITEMS.length+1);
 const hashes=await Promise.all(all.map(async n=>createHash('sha256').update(await readFile(join(out,n))).digest('hex')+'  '+n));
 await writeFile(join(out,'SHA256SUMS'),hashes.join('\n')+'\n');
 const um=join(out,packages.at(-1).name);
 for(const item of ITEMS){const expected=await readFile(join(root,'controls',item.slug+'.js'));for(const [archive,path] of [[join(out,'brajesh31-dev-'+item.slug+'-'+manifest.version+'.tgz'),'package/'+item.slug+'.js'],[um,'package/controls/'+item.slug+'.js']])assert.deepEqual(execFileSync('tar',['-xOf',archive,path]),expected);}
 console.log(ITEMS.length+' individual + umbrella archives verified byte-for-byte, no network or registry use. Installation verification remains separate.');
}finally{await rm(base,{recursive:true,force:true})}
