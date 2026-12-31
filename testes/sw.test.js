// Rodar: node --test testes/sw.test.js
const test=require('node:test'),assert=require('node:assert'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),{createHash}=require('node:crypto')
const raiz=path.join(__dirname,'..'),codigo=fs.readFileSync(path.join(raiz,'sw.js'),'utf8'),base='https://exemplo.org/guia/'
const versao=t=>createHash('sha256').update(t).digest('hex').slice(0,8)
const site=(js,marca='')=>({[base]:marca+'<script src="a.js?v='+versao(js)+'"></script>',[base+'a.js?v='+versao(js)]:js})
function montar(arquivos){
 const guardados=new Map(),ouvintes={},rede={arquivos,ligada:true,trava:false,status:200}
 const cache={match:async u=>guardados.get(u)?.clone(),put:async(u,r)=>{guardados.set(u,r)},keys:async()=>[...guardados.keys()].map(url=>({url})),delete:async p=>guardados.delete(p.url)}
 const fetch=async p=>{
  const url=typeof p==='string'?p:p.url
  if(rede.trava)return new Promise(()=>{})
  if(!rede.ligada)throw new TypeError('sem rede')
  const chave=url.replace(/index\.html$|(?<=\/guia\/)[?#].*$/,''),texto=rede.arquivos[chave]
  return new Response(texto??'',{status:texto===undefined?404:rede.status})
 }
 const self={location:base+'sw.js',addEventListener:(n,f)=>{ouvintes[n]=f},skipWaiting:async()=>{},clients:{claim:async()=>{}}}
 vm.runInNewContext(codigo,{self,caches:{open:async()=>cache},fetch,crypto,URL,TextEncoder,Uint8Array,Response,setTimeout:f=>setTimeout(f,20)})
 const disparar=async(nome,request)=>{
  const esperas=[];let resposta
  ouvintes[nome]({request,waitUntil:p=>esperas.push(p),respondWith:p=>{resposta=p}})
  const r=resposta&&await resposta
  if(!rede.trava)await Promise.all(esperas)
  return r
 }
 const abrir=(url=base)=>disparar('fetch',{url,method:'GET',mode:'navigate'}),pedir=url=>disparar('fetch',{url,method:'GET',mode:'no-cors'})
 return {rede,guardados,abrir,pedir,disparar,instalar:()=>disparar('install')}
}

test('depois da primeira visita, abre sem rede em qualquer página',async()=>{
 const s=montar(site('um'));await s.instalar();s.rede.ligada=false
 for(const u of [base,base+'?v=3',base+'index.html'])assert.match(await (await s.abrir(u)).text(),/a\.js/)
 assert.equal(await (await s.pedir(base+'a.js?v='+versao('um'))).text(),'um')
})
test('com rede, mostra a versão nova na hora e apaga os arquivos velhos',async()=>{
 const s=montar(site('um'));await s.instalar();s.rede.arquivos=site('dois','NOVA')
 assert.match(await (await s.abrir()).text(),/NOVA/)
 assert.ok(!s.guardados.has(base+'a.js?v='+versao('um')))
 s.rede.ligada=false
 assert.match(await (await s.abrir()).text(),/NOVA/)
 assert.equal(await (await s.pedir(base+'a.js?v='+versao('dois'))).text(),'dois')
})
test('versão nova incompleta ou trocada não estraga a cópia antiga',async()=>{
 for(const arquivo of [undefined,'conteúdo de outra versão']){
  const s=montar(site('um'));await s.instalar()
  const novo=site('dois','NOVA'),url=base+'a.js?v='+versao('dois')
  if(arquivo===undefined)delete novo[url];else novo[url]=arquivo
  s.rede.arquivos=novo;await s.abrir();s.rede.ligada=false
  assert.ok(!/NOVA/.test(await (await s.abrir()).text()))
  assert.equal(await (await s.pedir(base+'a.js?v='+versao('um'))).text(),'um')
 }
})
test('rede travada ou servidor com erro usa a cópia',async()=>{
 const s=montar(site('um'));await s.instalar();s.rede.trava=true
 assert.match(await (await s.abrir()).text(),/a\.js/)
 s.rede.trava=false;s.rede.status=503
 assert.equal((await s.abrir()).status,200)
})
test('imagem vista fica guardada, e endereço de fora não passa por aqui',async()=>{
 const foto=base+'midia/foto.webp',s=montar({...site('um'),[foto]:'foto'});await s.instalar();await s.pedir(foto);s.rede.ligada=false
 assert.equal(await (await s.pedir(foto)).text(),'foto')
 assert.equal(await s.pedir('https://www.youtube.com/embed/x'),undefined)
 assert.equal(await s.abrir('https://exemplo.org/outro/'),undefined)
})
test('os arquivos de mídia guardados na primeira visita existem',()=>{
 for(const [,nome] of codigo.matchAll(/'([\w-]+\.(?:woff2|webp|png))'/g))assert.ok(fs.existsSync(path.join(raiz,'midia',nome)),nome)
})
test('a página liga o uso sem internet',()=>{
 assert.match(fs.readFileSync(path.join(raiz,'index.html'),'utf8'),/serviceWorker\.register\('sw\.js'\)/)
})
