// Build a standalone HTML from the modular files.
const fs=require('node:fs'),path=require('node:path');
const root=__dirname;
const read=n=>fs.readFileSync(path.join(root,n),'utf8');
const assets=Object.fromEntries(fs.readdirSync(path.join(root,'assets')).filter(f=>f.endsWith('.webp')).map(f=>[f.slice(0,-5),'data:image/webp;base64,'+fs.readFileSync(path.join(root,'assets',f)).toString('base64')]));
const html=read('index.html').replace('<link rel="stylesheet" href="styles.css">','<style>\n'+read('styles.css')+'\n</style>').replace('<script src="data.js"></script>',()=>'<script>\nconst INLINE_ASSETS='+JSON.stringify(assets)+';\n'+read('data.js')+'\n</script>').replace('<script src="app.js"></script>',()=>'<script>\n'+read('app.js')+'\n</script>');
fs.writeFileSync(process.argv[2]||path.join(root,'Nest Match v3.html'),html);
