import {readFile,writeFile,mkdir,readdir} from 'node:fs/promises';
import {resolve,join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {christmasTracks} from '../src/music-tracks.js';
const root=fileURLToPath(new URL('../',import.meta.url)),dist=join(root,'dist');
let html=await readFile(join(dist,'index.html'),'utf8');
const assetFile=(src)=>readFile(resolve(dist,src));
const scripts=[...html.matchAll(/<script\b[^>]*\bsrc="([^"]+)"[^>]*><\/script>/g)];
if(scripts.length!==1)throw Error('Expected a single JavaScript entry');
for(const [tag,path] of scripts){
  const code=(await assetFile(path)).toString('utf8').replace(/<\/script/gi,'<\\/script');
  html=html.replace(tag,()=>'<script type="module">'+code+'</script>');
}
for(const [tag,path] of html.matchAll(/<link\s+rel="stylesheet"[^>]*href="([^"]+)"[^>]*>/g)){
  const css=await assetFile(path);
  html=html.replace(tag,()=>'<style>'+css+'</style>');
}
const embedded=[];
for(const [id,file] of Object.entries({sdk:'vision_bundle.mjs',loader:'vision_wasm_nosimd_internal.js',wasm:'vision_wasm_nosimd_internal.wasm',simdLoader:'vision_wasm_internal.js',simdWasm:'vision_wasm_internal.wasm',model:'hand_landmarker.task'})){
  const data=await readFile(join(dist,'hands',file));
  embedded.push('<script type="application/octet-stream" id="hands-'+id+'">'+data.toString('base64')+'</script>');
}
for (const {id} of christmasTracks) {
  const data = await readFile(join(dist, 'music', id + '.wav'));
  embedded.push('<script type="application/octet-stream" id="music-'+id+'">'+data.toString('base64')+'</script>');
}
const bundledNotices=[];
for (const file of await readdir(join(dist,'licenses'))) bundledNotices.push(file+'\n'+await readFile(join(dist,'licenses',file),'utf8'));
embedded.push('<script type="text/plain" id="third-party-notices">'+bundledNotices.join('\n\n').replace(/<\/script/gi,'<\\/script')+'</script>');
html=html.replace('</body>',()=>embedded.join('\n')+'</body>');
await mkdir(join(root,'offline'),{recursive:true});
await writeFile(join(root,'offline/index.html'),html);
console.log('Offline HTML: '+(Buffer.byteLength(html)/1048576).toFixed(1)+' MiB');
