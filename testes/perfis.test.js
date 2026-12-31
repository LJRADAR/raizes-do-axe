// Rodar: node --test testes/perfis.test.js
const test=require('node:test'),assert=require('node:assert'),fs=require('node:fs'),path=require('node:path')
const {fontes,orixas,pombagiras,linhas}=require('../perfis.js')
const pagina=fs.readFileSync(path.join(__dirname,'../index.html'),'utf8')
const entidades=[...pombagiras,...linhas],todos=[...orixas,...entidades]

test('são 5 orixás, 6 Pombagiras e Exu Mirim, sem repetir o que já existe',()=>{
 assert.deepEqual([orixas.length,pombagiras.length,linhas.length],[5,6,1])
 assert.equal(new Set(todos.map(p=>p.id)).size,todos.length)
 for(const p of todos)assert.ok(!pagina.includes("['"+p.nome+"','"+p.id+"'"),p.nome)
})
test('todo perfil tem 3 ou 4 capítulos, e todo capítulo tem fonte e texto',()=>{
 for(const p of todos){
  assert.ok([3,4].includes(p.partes.length),p.nome)
  for(const [titulo,chave,...textos] of p.partes){
   assert.ok(titulo&&fontes[chave],p.nome+' · '+titulo)
   assert.ok(textos.length>=2&&textos.every(t=>t.length>40),p.nome+' · '+titulo)
  }
 }
})
test('fontes são https, têm nome e são todas usadas',()=>{
 const usadas=new Set([...todos.flatMap(p=>p.partes.map(x=>x[1])),...orixas.flatMap(o=>o.capa)])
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
 for(const p of todos)assert.ok(!/[<>]/.test(JSON.stringify({...p,arte:''})),p.nome)
})
