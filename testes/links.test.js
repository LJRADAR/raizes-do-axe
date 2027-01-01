// Rodar: node --test testes/links.test.js. Não usa a internet.
const test=require('node:test'),assert=require('node:assert/strict')
const {enderecos,doGuia,avaliar,conferir,conferirTodos,relatorio}=require('./links.js')

test('cada documento entra uma vez só, sem a página e sem o que não é fonte',()=>{
 assert.deepEqual(enderecos(['https://b.org/x.pdf#page=3','<a href="https://b.org/x.pdf#page=7">','https://a.org/?p=1&amp;q=2','https://wa.me/1','sem link','(https://b.org/x.pdf)']),['https://a.org/?p=1&q=2','https://b.org/x.pdf'])
})
test('as fontes dos textos e do index entram na lista',()=>{
 const lista=doGuia()
 assert.ok(lista.length>100)
 for(const site of ['reginaldoprandi.fflch.usp.br','www.correio24horas.com.br','ich.unesco.org','mae.ufpr.br'])assert.ok(lista.some(u=>new URL(u).host===site),site)
})
test('recusa ao robô vira dúvida, e site fora do ar vira falha',()=>{
 assert.equal(avaliar({status:200}).grupo,'abriu')
 for(const status of [403,429,468])assert.equal(avaliar({status}).grupo,'duvida')
 assert.equal(avaliar({erro:'UNABLE_TO_VERIFY_LEAF_SIGNATURE'}).grupo,'duvida')
 for(const caso of [{status:404},{status:500},{erro:'ENOTFOUND'},{erro:'TimeoutError'}])assert.equal(avaliar(caso).grupo,'falhou')
})
test('só é falha quando o link falha duas vezes',async()=>{
 let vezes=0
 const volta=async()=>({status:++vezes===1?500:200})
 assert.equal((await conferir('https://a.org/',volta,0)).grupo,'abriu')
 const caiu=async()=>{throw Object.assign(new TypeError('fetch failed'),{cause:{code:'ENOTFOUND'}})}
 assert.deepEqual(await conferir('https://a.org/',caiu,0),{url:'https://a.org/',grupo:'falhou',motivo:'site não encontrado'})
})
test('o relatório separa o que não abriu do que precisa ser conferido à mão',async()=>{
 const respostas={'https://a.org/1':200,'https://a.org/2':404,'https://b.org/':403}
 const texto=relatorio(await conferirTodos(Object.keys(respostas),async u=>({status:respostas[u]}),0))
 assert.match(texto,/1 de 3 abriram/)
 assert.match(texto,/## Não abriram \(1\)\n\n- https:\/\/a\.org\/2/)
 assert.match(texto,/## Conferir à mão \(1\)\n\n- https:\/\/b\.org\//)
})
