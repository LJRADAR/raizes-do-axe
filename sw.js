// Guarda o guia no aparelho para abrir sem internet. Não guarda nada do diário, da agenda nem dos salvos.
// Com rede, a página vem sempre da rede. A cópia só é usada quando a rede falha ou demora.
const NOME='raizes-do-axe',ESPERA=4000
const base=new URL('./',self.location).href
const MIDIA=['barlow-condensed-800.woff2','dm-sans-400.woff2','dm-sans-700.woff2','capa.webp','icone-192.png'].map(n=>base+'midia/'+n)

async function codigo(texto){
 const bytes=new TextEncoder().encode(texto.replace(/\r\n/g,'\n'))
 return [...new Uint8Array(await crypto.subtle.digest('SHA-256',bytes))].map(b=>b.toString(16).padStart(2,'0')).join('').slice(0,8)
}
// A página só entra na cópia quando todos os arquivos da mesma versão já entraram.
async function guardar(resposta){
 const html=await resposta.clone().text(),cache=await caches.open(NOME)
 const arquivos=[...html.matchAll(/<script src="([\w-]+\.js\?v=([0-9a-f]{8}))"/g)].map(m=>({url:base+m[1],versao:m[2]}))
 if(!arquivos.length)throw new Error('Página sem os arquivos do guia')
 await Promise.all(arquivos.map(async({url,versao})=>{
 if(await cache.match(url))return
 const r=await fetch(url)
 if(!r.ok||await codigo(await r.clone().text())!==versao)throw new Error('Versão diferente: '+url)
 await cache.put(url,r)
 }))
 await cache.put(base,resposta)
 const atuais=new Set(arquivos.map(a=>a.url))
 for(const pedido of await cache.keys())if(/\.js\?v=/.test(pedido.url)&&!atuais.has(pedido.url))await cache.delete(pedido)
}
async function guardarMidia(url){
 const r=await fetch(url)
 if(r.ok)await (await caches.open(NOME)).put(url,r.clone())
 return r
}
async function instalar(){
 const pagina=await fetch(base)
 if(!pagina.ok)throw new Error('Página indisponível')
 await guardar(pagina)
 await Promise.allSettled(MIDIA.map(guardarMidia))
}
async function abrirPagina(evento){
 const rede=fetch(evento.request)
 evento.waitUntil(rede.then(r=>r.ok?guardar(r.clone()):null).catch(()=>{}))
 const demora=new Promise(fim=>setTimeout(fim,ESPERA))
 const r=await Promise.race([rede.catch(()=>null),demora])
 if(r&&r.status<500)return r
 return await (await caches.open(NOME)).match(base)||r||rede
}
async function abrirArquivo(evento){
 const guardado=await (await caches.open(NOME)).match(evento.request.url)
 if(!evento.request.url.startsWith(base+'midia/'))return guardado||fetch(evento.request)
 const rede=guardarMidia(evento.request.url)
 if(!guardado)return rede
 evento.waitUntil(rede.catch(()=>{}))
 return guardado
}
self.addEventListener('install',e=>e.waitUntil(instalar().then(()=>self.skipWaiting())))
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()))
self.addEventListener('fetch',e=>{
 const {request}=e,url=request.url.split(/[?#]/)[0]
 if(request.method!=='GET')return
 if(request.mode==='navigate'){if(url===base||url===base+'index.html')e.respondWith(abrirPagina(e));return}
 if(url.startsWith(base+'midia/')||(url.startsWith(base)&&/\.js\?v=/.test(request.url)))e.respondWith(abrirArquivo(e))
})
