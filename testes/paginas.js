// Cria um endereço próprio para cada leitura (pasta ler/), para os buscadores acharem o texto.
// O texto sai do próprio guia, aberto num Chrome sem janela. Depois de mudar o guia, rodar:
// node testes/versao.js && node testes/paginas.js
const fs=require('node:fs'),path=require('node:path'),os=require('node:os'),http=require('node:http'),{spawn}=require('node:child_process'),{createHash}=require('node:crypto')
const raiz=path.join(__dirname,'..'),destino=path.join(raiz,'ler')
const SITE='https://ljradar.github.io/raizes-do-axe/',LIMITE_RESUMO=155,ESPERA_MAXIMA=20000
const TIPOS={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8'}
const GRUPOS=['Orixás','Entidades','Tradições','Comece por aqui','Direitos']
// O código muda quando o guia muda. O teste usa isso para avisar que falta rodar este arquivo.
const codigo=()=>createHash('sha256').update(fs.readFileSync(path.join(raiz,'index.html'),'utf8').replace(/\r\n/g,'\n')).digest('hex').slice(0,8)
const limpar=t=>t.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')
function resumir(texto){
 if(texto.length<=LIMITE_RESUMO)return texto
 return texto.slice(0,LIMITE_RESUMO).replace(/[\s,;:.]+\S*$/,'')+'…'
}

// Roda dentro da página aberta. Devolve blocos de texto, sem os botões e sem os links de vídeo.
function lerPagina(){
 const livro=document.querySelector('#book'),leitura=livro.open&&livro.querySelector('.reading')
 if(!leitura)return null
 const blocos=[],fora='button:not(.term),.termBox,.comment,.share,#actions,#listen,.jump,.falSources+.jump,input,[role=status],svg,[role=img]'
 const trechos=el=>[...el.childNodes].flatMap(no=>{
  if(no.nodeType===3)return [{texto:no.textContent}]
  if(no.nodeType!==1||no.matches(fora))return []
  return no.matches('a')?[{texto:no.textContent,url:no.getAttribute('href')}]:trechos(no)
 }).filter(t=>t.texto)
 const nomes={H2:'h1',H3:'h2',H4:'h3',P:'p',LI:'li',SMALL:'p',STRONG:'p',B:'p',A:'p',SPAN:'p'}
 const andar=el=>{for(const filho of el.children){
  if(filho.matches(fora)||filho.matches('a[href*="youtube.com"]'))continue
  if(!nomes[filho.tagName]){andar(filho);continue}
  const partes=trechos(filho)
  const rotulo=filho.children.length?[...filho.childNodes].map(no=>no.textContent.trim()).filter(Boolean).join(' · '):filho.textContent
  const todo=filho.tagName==='A'?[{texto:rotulo,url:filho.getAttribute('href')}]:partes
  if(todo.some(t=>t.texto.trim()))blocos.push({tipo:nomes[filho.tagName],nota:filho.matches('.note'),trechos:todo})
 }}
 andar(leitura)
 return {grupo:livro.querySelector('.bar small').textContent.split(' · ')[0],nome:livro.querySelector('#profile').textContent,
  blocos:blocos.filter((b,i)=>!(b.tipo==='h2'&&(!blocos[i+1]||blocos[i+1].tipo==='h2'||blocos[i+1].tipo==='h1')))}
}

function endereco(url,ids){
 if(!url.startsWith('#'))return url
 return ids.includes(url.slice(1))?'../'+url.slice(1)+'/':'../../'+url
}
function montarCorpo(blocos,ids){
 const linhas=blocos.map(b=>{
  const dentro=b.trechos.map(t=>t.url?'<a href="'+limpar(endereco(t.url,ids))+'"'+(t.url.startsWith('http')?' rel="noopener noreferrer"':'')+'>'+limpar(t.texto)+'</a>':limpar(t.texto)).join('')
  return '<'+b.tipo+(b.nota?' class="nota"':'')+'>'+dentro.trim()+'</'+b.tipo+'>'
 })
 return linhas.join('\n').replace(/(?:<li>.*<\/li>\n?)+/g,lista=>'<ul>\n'+lista.trimEnd()+'\n</ul>\n')
}
const cabeca=({titulo,resumo,url,volta})=>`<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${limpar(titulo)}</title>
<meta name="description" content="${limpar(resumo)}">
<link rel="canonical" href="${url}">
<meta property="og:title" content="${limpar(titulo)}">
<meta property="og:description" content="${limpar(resumo)}">
<meta property="og:type" content="article">
<meta property="og:locale" content="pt_BR">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${SITE}midia/icone-512.png">
<link rel="icon" href="${volta}midia/icone-192.png">
<link rel="stylesheet" href="${volta}ler/estilo.css">
</head>
`
function paginaDaLeitura({id,nome,blocos},ids){
 const abre=blocos.find(b=>b.tipo==='p'&&!b.nota&&b.trechos.map(t=>t.texto).join('').length>60)
 const resumo=resumir((abre||blocos[0]).trechos.map(t=>t.texto).join(''))
 return cabeca({titulo:nome+' · Raízes do Axé',resumo,url:SITE+'ler/'+id+'/',volta:'../../'})+`<body>
<nav><a href="../../">Raízes do Axé</a> <a href="../">Todas as leituras</a></nav>
<main>
${montarCorpo(blocos,ids)}
<p><a class="abrir" href="../../#${id}">Abrir esta página no guia</a></p>
</main>
</body>
</html>
`
}
function paginaDaLista(paginas){
 const grupoDe=p=>GRUPOS.includes(p.grupo)?p.grupo:p.id.startsWith('entidade-')?'Entidades':'Tradições'
 const grupos=GRUPOS.map(g=>[g,paginas.filter(p=>grupoDe(p)===g)]).filter(([,lista])=>lista.length)
 return cabeca({titulo:'Todas as leituras · Raízes do Axé',resumo:'Orixás, entidades e tradições de matriz africana no Brasil: a lista completa das leituras do guia Raízes do Axé, com as fontes.',url:SITE+'ler/',volta:'../'})+`<!-- guia ${codigo()} -->
<body>
<nav><a href="../">Raízes do Axé</a></nav>
<main>
<h1>Todas as leituras</h1>
<p>Cada leitura do guia tem uma página só dela, com as fontes. No guia há também quiz, glossário e agenda.</p>
${grupos.map(([g,lista])=>'<h2>'+g+'</h2>\n<ul>\n'+lista.map(p=>'<li><a href="'+p.id+'/">'+limpar(p.nome)+'</a></li>').join('\n')+'\n</ul>').join('\n')}
</main>
</body>
</html>
`
}
const mapa=ids=>'<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+['','ler/',...ids.map(id=>'ler/'+id+'/')].map(p=>'<url><loc>'+SITE+p+'</loc></url>').join('\n')+'\n</urlset>\n'

function servir(){
 const servidor=http.createServer((pedido,resposta)=>{
  const nome=path.normalize(decodeURIComponent(new URL(pedido.url,'http://local').pathname)).replace(/^[\\/]+/,'')||'index.html',arquivo=path.join(raiz,nome)
  if(!arquivo.startsWith(raiz+path.sep)||!fs.existsSync(arquivo)||!fs.statSync(arquivo).isFile()){resposta.writeHead(404).end();return}
  resposta.writeHead(200,{'content-type':TIPOS[path.extname(arquivo)]||'application/octet-stream'}).end(fs.readFileSync(arquivo))
 })
 return new Promise(pronto=>servidor.listen(0,'127.0.0.1',()=>pronto(servidor)))
}
function acharChrome(){
 const lugares=[process.env.CHROME,'C:/Program Files/Google/Chrome/Application/chrome.exe','/Applications/Google Chrome.app/Contents/MacOS/Google Chrome','/usr/bin/google-chrome']
 const achado=lugares.find(l=>l&&fs.existsSync(l))
 if(!achado)throw new Error('Chrome não encontrado. Diga onde ele está em CHROME.')
 return achado
}
const esperar=ms=>new Promise(r=>setTimeout(r,ms))
async function abrirChrome(perfil){
 const chrome=spawn(acharChrome(),['--headless=new','--remote-debugging-port=0','--no-first-run','--user-data-dir='+perfil,'about:blank'],{stdio:'ignore'})
 const aviso=path.join(perfil,'DevToolsActivePort'),fim=Date.now()+ESPERA_MAXIMA
 while(!fs.existsSync(aviso)||!fs.readFileSync(aviso,'utf8').includes('\n')){
  if(Date.now()>fim){chrome.kill();throw new Error('O Chrome não abriu a tempo.')}
  await esperar(150)
 }
 const porta=fs.readFileSync(aviso,'utf8').split('\n')[0]
 const abas=await (await fetch('http://127.0.0.1:'+porta+'/json')).json(),canal=new WebSocket(abas.find(a=>a.type==='page').webSocketDebuggerUrl)
 await new Promise((ok,erro)=>{canal.onopen=ok;canal.onerror=erro})
 const espera=new Map();let numero=0
 canal.onmessage=m=>{const d=JSON.parse(m.data);espera.get(d.id)?.(d);espera.delete(d.id)}
 const mandar=(method,params={})=>new Promise(r=>{const id=++numero;espera.set(id,r);canal.send(JSON.stringify({id,method,params}))})
 const avaliar=async expression=>{
  const {result}=await mandar('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true})
  if(result.exceptionDetails)throw new Error(result.exceptionDetails.exception?.description||result.exceptionDetails.text)
  return result.result.value
 }
 return {mandar,avaliar,fechar:()=>new Promise(r=>{chrome.once('exit',r);mandar('Browser.close')})}
}
async function lerGuia(){
 const servidor=await servir(),perfil=fs.mkdtempSync(path.join(os.tmpdir(),'raizes-'))
 let chrome
 try{
  chrome=await abrirChrome(perfil)
  await chrome.mandar('Page.navigate',{url:'http://127.0.0.1:'+servidor.address().port+'/'})
  const fim=Date.now()+ESPERA_MAXIMA
  while(!await chrome.avaliar('document.readyState==="complete"&&typeof entities!=="undefined"').catch(()=>false)){
   if(Date.now()>fim)throw new Error('O guia não abriu a tempo.')
   await esperar(150)
  }
  const ids=await chrome.avaliar("[...orixas.map(o=>'orixa-'+o[1]),...new Set([...entityOrder,...entities.keys()].map(i=>'entidade-'+entities[i][1])),...Tradicoes.paginas.map(p=>p.id),'primeira-visita','racismo-religioso']")
  const paginas=[]
  for(const id of ids){
   const lida=await chrome.avaliar("(async()=>{history.replaceState(null,'','#"+id+"');route();return ("+lerPagina+")()})()")
   if(!lida)throw new Error('Página sem leitura: '+id)
   paginas.push({id,...lida})
  }
  return paginas
 }finally{
  if(chrome)await chrome.fechar()
  servidor.close()
  // O Windows pode segurar a pasta temporária por um instante. Sobrar uma pasta não estraga o resultado.
  await fs.promises.rm(perfil,{recursive:true,force:true,maxRetries:10,retryDelay:200}).catch(e=>console.warn('Pasta temporária não apagada: '+e.message))
 }
}
async function gerar(){
 const paginas=await lerGuia(),ids=paginas.map(p=>p.id)
 for(const pasta of fs.readdirSync(destino,{withFileTypes:true}))if(pasta.isDirectory())fs.rmSync(path.join(destino,pasta.name),{recursive:true})
 for(const p of paginas){
  fs.mkdirSync(path.join(destino,p.id),{recursive:true})
  fs.writeFileSync(path.join(destino,p.id,'index.html'),paginaDaLeitura(p,ids))
 }
 fs.writeFileSync(path.join(destino,'index.html'),paginaDaLista(paginas))
 fs.writeFileSync(path.join(raiz,'sitemap.xml'),mapa(ids))
 console.log(ids.length+' páginas')
}
if(require.main===module)gerar().catch(erro=>{console.error(erro);process.exitCode=1})
module.exports={codigo,resumir,endereco,montarCorpo,SITE}
