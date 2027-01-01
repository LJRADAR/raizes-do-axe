// Rodar: node --test testes/paginas.test.js
const test=require('node:test'),assert=require('node:assert'),fs=require('node:fs'),path=require('node:path')
const {codigo,resumir,endereco,montarCorpo,SITE}=require('./paginas.js'),Linhas=require('../linhas.js'),Tradicoes=require('../tradicoes.js')
const raiz=path.join(__dirname,'..'),ler=path.join(raiz,'ler')
const texto=arquivo=>fs.readFileSync(path.join(raiz,arquivo),'utf8')
const ids=fs.readdirSync(ler,{withFileTypes:true}).filter(p=>p.isDirectory()).map(p=>p.name)
const paginas=ids.map(id=>[id,texto('ler/'+id+'/index.html')]),lista=texto('ler/index.html')
const limpo=html=>html.replace(/<[^>]+>/g,'').replace(/&quot;/g,'"').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&amp;/g,'&')

test('as páginas saíram da versão atual do guia',()=>{
 assert.ok(lista.includes('<!-- guia '+codigo()+' -->'),'O guia mudou. Rode: node testes/paginas.js')
})
test('a lista e o mapa do site trazem todas as páginas, e só elas',()=>{
 assert.ok(ids.length>=75)
 assert.deepEqual([...lista.matchAll(/<li><a href="([^"]+)\/"/g)].map(m=>m[1]).sort(),[...ids].sort())
 const enderecos=[...texto('sitemap.xml').matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>m[1])
 assert.deepEqual(enderecos.sort(),[SITE,SITE+'ler/',...ids.map(id=>SITE+'ler/'+id+'/')].sort())
})
test('cada página tem título próprio, resumo, endereço, um só h1 e o aviso',()=>{
 const titulos=new Set()
 for(const [id,html] of paginas){
  titulos.add(html.match(/<title>(.+)<\/title>/)[1])
  assert.ok(html.match(/name="description" content="([^"]+)"/)[1].length>50,id)
  assert.ok(html.includes('rel="canonical" href="'+SITE+'ler/'+id+'/"'),id)
  assert.equal(html.match(/<h1>/g).length,1,id)
  assert.ok(html.includes('href="../../#'+id+'"'),id)
  assert.ok(html.includes('Texto feito com ajuda de IA'),id)
  assert.ok(!/<script|youtube\.com|undefined/.test(html),id)
 }
 assert.equal(titulos.size,ids.length)
})
test('os links entre as páginas levam a páginas que existem',()=>{
 for(const [id,html] of paginas)for(const [,alvo] of html.matchAll(/href="\.\.\/([\w-]+)\/"/g))assert.ok(ids.includes(alvo),id+' → '+alvo)
})
test('os textos do guia chegam inteiros às páginas',()=>{
 const html=Object.fromEntries(paginas.map(([id,h])=>[id,limpo(h)]))
 for(const [id,partes] of Object.entries(Linhas.partes))for(const [titulo,,...textos] of partes)for(const t of [titulo,...textos])assert.ok(html['entidade-'+id].includes(t),id+' · '+t.slice(0,50))
 for(const p of Tradicoes.paginas)for(const [titulo,,...textos] of p.partes)for(const t of [titulo,...textos])assert.ok(html[p.id].includes(t),p.id+' · '+t.slice(0,50))
})
test('resumo, endereço e corpo são montados sem quebrar o HTML',()=>{
 assert.equal(resumir('curto'),'curto')
 assert.ok(resumir('palavra '.repeat(40)).length<=156&&resumir('palavra '.repeat(40)).endsWith('palavra…'))
 assert.equal(endereco('#orixa-oxum',['orixa-oxum']),'../orixa-oxum/')
 assert.equal(endereco('#como-e-feito',[]),'../../#como-e-feito')
 assert.equal(endereco('https://a.b/c',[]),'https://a.b/c')
 const corpo=montarCorpo([{tipo:'li',trechos:[{texto:'a < b'}]},{tipo:'li',trechos:[{texto:'c',url:'https://x.y/?a=1&b=2'}]}],[])
 assert.match(corpo,/^<ul>\n<li>a &lt; b<\/li>\n<li><a href="https:\/\/x\.y\/\?a=1&amp;b=2" rel="noopener noreferrer">c<\/a><\/li>\n<\/ul>/)
})
test('a página de endereço errado leva ao guia e não entra nos buscadores',()=>{
 const html=texto('404.html')
 assert.match(html,/noindex/);assert.match(html,/href="\/raizes-do-axe\/"/)
})
