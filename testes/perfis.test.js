// Rodar: node --test testes/perfis.test.js
const test=require('node:test'),assert=require('node:assert'),fs=require('node:fs'),path=require('node:path')
const {fontes,orixas,pombagiras,linhas,malandros}=require('../perfis.js')
const pagina=fs.readFileSync(path.join(__dirname,'../index.html'),'utf8')
const entidades=[...pombagiras,...linhas],todos=[...orixas,...entidades],comPartes=[...todos,{nome:'Malandros',...malandros}]

test('são 5 orixás, 6 Pombagiras, Exu Mirim, Zé Pilintra, Maria Navalha, Zé Pretinho e Malunguinho, sem repetir o que já existe',()=>{
 assert.deepEqual([orixas.length,pombagiras.length,linhas.length],[5,6,5])
 assert.equal(new Set(todos.map(p=>p.id)).size,todos.length)
 for(const p of todos)assert.ok(!pagina.includes("['"+p.nome+"','"+p.id+"'"),p.nome)
})
test('todo perfil tem de 3 a 5 capítulos, e todo capítulo tem fonte e texto',()=>{
 for(const p of comPartes){
  assert.ok([3,4,5].includes(p.partes.length),p.nome)
  for(const [titulo,chave,...textos] of p.partes){
   assert.ok(titulo&&[chave].flat().every(c=>fontes[c]),p.nome+' · '+titulo)
   assert.ok(textos.length>=2&&textos.every(t=>t.length>40),p.nome+' · '+titulo)
  }
 }
})
test('fontes são https, têm nome e são todas usadas',()=>{
 const usadas=new Set([...comPartes.flatMap(p=>p.partes.flatMap(x=>x[1])),...orixas.flatMap(o=>o.capa)])
 for(const [chave,[url,nome]] of Object.entries(fontes)){
  assert.equal(new URL(url).protocol,'https:');assert.ok(nome);assert.ok(usadas.has(chave),chave)
 }
})
test('os perfis relacionados existem',()=>{
 const ids=new Set(entidades.map(p=>p.id))
 for(const p of entidades)assert.ok(ids.has(p.leia)||pagina.includes("'"+p.leia+"'"),p.leia)
 for(const o of orixas)assert.ok(o.leia>=0&&o.leia<12)
})
test('o texto não contém marcação que quebre a página',()=>{
 for(const p of comPartes)assert.ok(!/[<>]/.test(JSON.stringify({...p,arte:''})),p.nome)
})
test('as páginas indicadas em veja existem',()=>{
 const {paginas}=require('../tradicoes.js'),ids=new Set([...paginas.map(p=>'#'+p.id),...entidades.map(p=>'#entidade-'+p.id),'#entidade-pombagiras'])
 for(const p of [...entidades,malandros])for(const [nome,destino] of p.veja||[])assert.ok(nome&&ids.has(destino),destino)
})
test('a página só com fontes novas mostra o dia em que elas foram abertas',()=>{
 const {notaDaConferencia}=require('../catalogo.js'),novos=linhas.filter(p=>['ze-pilintra','maria-navalha','ze-pretinho','malunguinho'].includes(p.id))
 assert.equal(novos.length,4)
 for(const p of novos){
  const links=p.partes.flatMap(x=>x[1]).map(c=>fontes[c][0])
  assert.match(notaDaConferencia(links),/1 de janeiro de 2027/,p.nome)
  assert.match(notaDaConferencia([...links,'https://teses.usp.br/a.pdf']),/31 de dezembro de 2026/,p.nome)
 }
})
