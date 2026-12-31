// Rodar: node --test testes/copia.test.js
const test=require('node:test'),assert=require('node:assert')
const {montar,ler,juntar,resumo}=require('../copia.js')
const nomes=['Oxum','Umbanda']
const db=()=>[['Oxum'],[{date:'2026-12-31',time:'19:00',note:'Gira aberta'}],[{date:'2026-12-30',time:'',note:'Linha 1\nLinha 2 "ção" <b>'}]]

test('salvar e recuperar em outro aparelho devolve tudo igual',()=>{
 const lido=ler(montar(db()),nomes)
 assert.deepEqual(lido,{db:db(),ignorados:0})
 assert.deepEqual(juntar([[],[],[]],lido.db),{db:db(),novos:[1,1,1]})
})
test('recuperar duas vezes não repete registros',()=>{
 const r=juntar(db(),ler(montar(db()),nomes).db)
 assert.deepEqual(r,{db:db(),novos:[0,0,0]})
})
test('recuperar nunca apaga nem troca o que já existe',()=>{
 const atual=[['Umbanda'],[],[{date:'2026-12-30',time:'',note:'Outra anotação'}]],antes=structuredClone(atual)
 const r=juntar(atual,db())
 assert.deepEqual(atual,antes)
 assert.deepEqual(r.db[0],['Umbanda','Oxum'])
 assert.equal(r.db[2].length,2);assert.equal(r.db[2][0].note,'Outra anotação')
})
test('duas anotações iguais dentro da cópia são preservadas',()=>{
 const x={date:'2026-12-30',time:'',note:'Igual'}
 assert.deepEqual(juntar([[],[],[]],[[],[],[x,x]]).novos,[0,0,2])
 assert.deepEqual(juntar([[],[],[x]],[[],[],[x,x]]).novos,[0,0,1])
})
test('aceita arquivo com marca BOM no começo',()=>assert.equal(ler('\ufeff'+montar(db()),nomes).db[2].length,1))
test('recusa arquivo que não é cópia do guia',()=>{
 for(const t of ['','foto','null','[]','{}','{"tipo":"outro","versao":1}',montar(db()).slice(0,-20)])assert.throws(()=>ler(t,nomes),/não é uma cópia/)
})
test('avisa quando a cópia é de uma versão mais nova',()=>{
 const c=JSON.parse(montar(db()));c.versao=2
 assert.throws(()=>ler(JSON.stringify(c),nomes),/versão mais nova/)
})
test('pula registros estragados e aproveita os bons',()=>{
 const c=JSON.parse(montar(db()))
 c.diario.push(null,{date:'ontem',note:'x'},{date:'2026-02-31',time:'',note:'x'},{date:'2026-01-01',time:'',note:'  '},{date:'2026-01-01',time:'',note:5})
 c.agenda.push({date:'2026-01-01',time:'25:00',note:'x'});c.salvos.push('Inexistente',7)
 const r=ler(JSON.stringify(c),nomes)
 assert.deepEqual(r.db,db());assert.equal(r.ignorados,8)
})
test('descarta campos estranhos dos registros',()=>{
 const c=JSON.parse(montar(db()));c.diario[0].extra='x'
 assert.deepEqual(Object.keys(ler(JSON.stringify(c),nomes).db[2][0]),['date','time','note'])
})
test('resumo usa singular e plural',()=>{
 assert.equal(resumo([1,2,1]),'1 anotação, 2 compromissos e 1 verbete salvo')
 assert.equal(resumo([0,0,3]),'3 anotações');assert.equal(resumo([2,1,0]),'1 compromisso e 2 verbetes salvos')
})
