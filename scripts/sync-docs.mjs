import {readFile,writeFile} from 'node:fs/promises';
import {ITEMS,TARGET} from '../catalog.js';
const table=ITEMS.map((i,n)=>`| ${n+1} | [${i.title}](https://brajesh31-dev.github.io/velvet-stage-controls/demo.html?control=${i.slug}) | ${i.description.replaceAll('|','\\|')} |`).join('\n');
const readme=await readFile('README.md','utf8');
const updated=readme.replace(/## (?:Pilot )?[Cc]atalog[\s\S]*?(?=\n## Use)/,`## Catalog\n${ITEMS.length} of ${TARGET} planned controls. This number describes the source catalog, not release status.\n\n| No. | Control | Function |\n|---:|---|---|\n${table}\n`);
await writeFile('README.md',updated);
const command=ITEMS.map(i=>`| ${i.title} | \`npm install @brajesh31-dev/${i.slug}\` | \`<${i.tag}>\` |`).join('\n');
await writeFile('docs/COMMANDS.md',`# Individual install commands\n\nThese are package names for the planned GitHub Packages release, not proof that registry entries are published. For direct source use, download the JS file from the gallery. Set the scoped GitHub Packages registry in your own npm configuration; do not commit credentials.\n\n\\\`\\\`\\\`ini\n@brajesh31-dev:registry=https://npm.pkg.github.com\n\\\`\\\`\\\`\n\nUmbrella: \`npm install @brajesh31-dev/velvet-stage-controls\`.\n\n| Control | Short installation command | Custom element |\n|---|---|---|\n${command}\n`.replaceAll('\\`','`'));
