// Rodar: node --test testes/linhas.test.js
const test=require('node:test'),assert=require('node:assert'),fs=require('node:fs'),path=require('node:path')
const {fontes,partes}=require('../linhas.js')
const pagina=fs.readFileSync(path.join(__dirname,'../index.html'),'utf8')
const capitulos=Object.entries(partes).flatMap(([id,lista])=>lista.map(c=>[id,...c]))

test('as oito linhas curtas ganham pelo menos 3 capítulos, e cada Exu de fonte única ganha 1',()=>{
 for(const id of ['pretos-velhos','caboclos','eres','pombagiras','boiadeiros','marinheiros','baianos','ciganos'])assert.ok(partes[id].length>=3,id)
 for(const id of ['exu-marabo','exu-caveira','exu-capa-preta','exu-meia-noite','exu-mangueira'])assert.equal(partes[id].length,1,id)
 assert.equal(Object.keys(partes).length,13)
})
test('toda página citada existe no guia, sem título repetido',()=>{
 for(const id of Object.keys(partes))assert.ok(pagina.includes("','"+id+"','"),id)
 for(const [id,titulo] of capitulos)assert.ok(!pagina.includes("['"+titulo+"',"),id+' · '+titulo)
 assert.equal(new Set(capitulos.map(c=>c[1])).size,capitulos.length)
})
test('todo capítulo tem fonte e dois parágrafos, e toda fonte é usada',()=>{
 const usadas=new Set()
 for(const [id,titulo,chaves,...textos] of capitulos){
  for(const c of [chaves].flat()){assert.ok(fontes[c],titulo+' · '+c);usadas.add(c)}
  assert.ok(textos.length===2&&textos.every(t=>t.length>60),id+' · '+titulo)
  assert.ok(!/[<>]/.test(titulo+textos.join('')),titulo)
 }
 for(const [chave,[url,nome]] of Object.entries(fontes)){
  assert.match(url,/^https:\/\/.+#page=\d+$/,chave);assert.ok(nome);assert.ok(usadas.has(chave),chave)
 }
})
