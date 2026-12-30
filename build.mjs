import {build} from 'esbuild'
import fs from 'node:fs'
import {fileURLToPath} from 'node:url'
const root=fileURLToPath(new URL('.',import.meta.url))
process.chdir(root)
const output=await build({absWorkingDir:root,entryPoints:['main.js'],write:false,minify:true,bundle:true,target:'es2021',legalComments:'eof'})
const js=output.outputFiles[0].text.replace(/<\/script/gi,'<\\/script')
fs.mkdirSync('dist',{recursive:true})
fs.writeFileSync('dist/index.html',fs.readFileSync('art.html','utf8').replace('PHOTO_DATA',fs.readFileSync('still.jpg').toString('base64')).replace('<script src="app.js"></script>',()=>'<script>'+js+'</script>'))
