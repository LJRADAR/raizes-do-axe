// Rodar: node --test testes/busca.test.js
const test=require('node:test'),assert=require('node:assert'),fs=require('node:fs'),path=require('node:path')
const pagina=fs.readFileSync(path.join(__dirname,'../index.html'),'utf8')

test('só a busca por Exu ou Exus usa os três grupos',()=>{
 const regra=new RegExp(pagina.match(/const exuSearch=\/(.+)\/\r?\n/)[1])
 for(const sim of ['exu','exus'])assert.ok(regra.test(sim),sim)
 for(const nao of ['exu mirim','exu caveira','tranca ruas','ex',''])assert.ok(!regra.test(nao),nao)
})
test('os grupos vêm na ordem orixá, Umbanda e Quimbanda, e Tranca Ruas das Almas abre a Umbanda',()=>{
 const lugares=["['Exu, o orixá'","['Exus na Umbanda'","['Exus na Quimbanda'"].map(t=>pagina.indexOf(t))
 assert.ok(lugares[0]>0&&lugares[0]<lugares[1]&&lugares[1]<lugares[2])
 assert.match(pagina,/\['Exus na Umbanda','[^']+',\[guardIndex,falIndex,/)
})
