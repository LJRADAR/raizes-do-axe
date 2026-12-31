// Rodar: node --test testes/tradicoes.test.js
const test=require('node:test'),assert=require('node:assert'),fs=require('node:fs'),path=require('node:path')
const {fontes,paginas}=require('../tradicoes.js'),Perfis=require('../perfis.js'),{glossario}=require('../estudo.js')
const pagina=fs.readFileSync(path.join(__dirname,'../index.html'),'utf8')

test('são 14 tradições, a página das nações três de vertentes e quatro de divindades, cada uma ligada à lista do guia',()=>{
 assert.equal(paginas.length,22)
 assert.equal(new Set(paginas.map(p=>p.id)).size,22)
 for(const p of paginas)assert.ok(p.resumo?.length>60||pagina.includes("['"+p.dado+"','")||pagina.includes("'"+p.dado+"':'"),p.dado)
})
test('tradição nova não repete nome que já está na lista do guia',()=>{
 for(const p of paginas.filter(p=>p.resumo)){
  assert.ok(!glossario.some(g=>g[0]===p.dado),p.dado)
  assert.ok(!pagina.includes("['"+p.dado+"','")&&!pagina.includes("'"+p.dado+"':'"),p.dado)
 }
})
test('toda parte tem fonte e pelo menos dois parágrafos',()=>{
 for(const p of paginas){
  assert.ok(p.abre.length>60&&p.partes.length>=3,p.nome)
  for(const [titulo,refs,...textos] of p.partes){
   assert.ok(refs.length&&refs.every(r=>fontes[r]),p.nome+' · '+titulo)
   assert.ok(textos.length>=2&&textos.every(t=>t.length>40),p.nome+' · '+titulo)
  }
 }
})
test('fontes são https, têm nome e são todas usadas',()=>{
 const usadas=new Set(paginas.flatMap(p=>p.partes.flatMap(x=>x[1])))
 for(const [chave,[url,nome]] of Object.entries(fontes)){
  assert.equal(new URL(url).protocol,'https:');assert.ok(nome);assert.ok(usadas.has(chave),chave)
 }
})
test('os links de leitura levam a páginas que existem',()=>{
 const ids=new Set([...paginas.map(p=>p.id),'racismo-religioso',...Perfis.orixas.map(o=>'orixa-'+o.id)])
 for(const [,h] of paginas.flatMap(p=>p.leia))assert.ok(ids.has(h.slice(1))||pagina.includes("'"+h.replace(/^#(orixa|entidade)-/,'')+"'"),h)
})
test('o texto não contém marcação que quebre a página',()=>{
 assert.ok(!/[<>]/.test(JSON.stringify(paginas)))
})
