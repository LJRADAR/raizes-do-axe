// Rodar: node --test testes/catalogo.test.js
const test=require('node:test'),assert=require('node:assert'),fs=require('node:fs'),path=require('node:path')
const Catalogo=require('../catalogo.js'),Tradicoes=require('../tradicoes.js')
const pagina=fs.readFileSync(path.join(__dirname,'../index.html'),'utf8')
const {registros,relacoes,midias,filtrar}=Catalogo
const fontes={...Tradicoes.fontes,...Catalogo.fontes}
const ids=new Set(registros.map(r=>r.id)),nomes=lista=>lista.map(r=>r.nome)

test('os ids não se repetem',()=>assert.equal(ids.size,registros.length))
test('toda tradição do catálogo tem página, e toda página de tradição está no catálogo',()=>{
 const paginas=Tradicoes.paginas.filter(p=>p.id!=='nacoes').map(p=>p.id)
 assert.deepEqual(registros.filter(r=>r.tipo==='tradicao').map(r=>r.id).sort(),paginas.sort())
 for(const r of registros.filter(r=>r.tipo==='tradicao'))assert.equal(r.nome,Tradicoes.paginas.find(p=>p.id===r.id).dado)
})
test('toda nação aponta para uma parte que existe na página das nações',()=>{
 const partes=Tradicoes.paginas.find(p=>p.id==='nacoes').partes.map(p=>p[0])
 for(const r of registros.filter(r=>r.tipo==='nacao'))assert.ok(partes.includes(r.parte),r.nome)
})
test('região e origem têm rótulo conhecido e fonte cadastrada',()=>{
 for(const r of registros){
  for(const campo of ['regioes','matrizes']){
   assert.ok(Object.keys(r[campo]).length,r.nome+' · '+campo)
   for(const [valor,refs] of Object.entries(r[campo])){
    assert.ok(Catalogo[campo][valor],r.nome+' · '+valor)
    assert.ok(refs.length&&refs.every(k=>fontes[k]),r.nome+' · '+valor)
   }
  }
 }
})
test('situação e datas são coerentes: revisado exige quem revisou',()=>{
 for(const r of registros){
  assert.ok(['rascunho','conferido','revisado'].includes(r.situacao),r.nome)
  if(r.situacao!=='rascunho')assert.match(r.conferidoEm,/^\d{4}-\d{2}-\d{2}$/,r.nome)
  assert.equal(r.situacao==='revisado',Boolean(r.revisao),r.nome)
 }
})
test('o repositório é público: nenhum rascunho entra no arquivo',()=>assert.ok(registros.every(r=>r.situacao!=='rascunho')))
test('toda relação liga registros que existem e tem fonte',()=>{
 for(const r of relacoes){
  assert.ok(ids.has(r.de)&&ids.has(r.para)&&r.de!==r.para,r.de);assert.ok(Catalogo.tiposDeRelacao[r.tipo],r.tipo)
  assert.ok(r.fontes.length&&r.fontes.every(k=>fontes[k]),r.de)
 }
})
test('as fontes próprias do catálogo são https e usadas',()=>{
 const uso=JSON.stringify([registros,relacoes])
 for(const [chave,[url,nome]] of Object.entries(Catalogo.fontes)){assert.equal(new URL(url).protocol,'https:');assert.ok(nome&&uso.includes('"'+chave+'"'),chave);assert.ok(!Tradicoes.fontes[chave],chave)}
})
test('sem filtro aparecem as 14 tradições na ordem do guia',()=>{
 assert.deepEqual(nomes(filtrar({tipo:'tradicao'})),['Candomblé','Umbanda','Tambor de Mina','Batuque','Xangô do Nordeste','Quimbanda','Terecô','Babassuê','Pajelança','Jurema Sagrada','Catimbó','Candomblé de Caboclo','Omolocô','Cabula'])
})
test('os filtros combinam região, origem e tipo',()=>{
 assert.deepEqual(nomes(filtrar({tipo:'tradicao',regiao:'sudeste'})),['Umbanda','Quimbanda','Candomblé de Caboclo','Omolocô','Cabula'])
 assert.deepEqual(nomes(filtrar({tipo:'tradicao',regiao:'norte'})),['Babassuê','Pajelança'])
 assert.deepEqual(nomes(filtrar({tipo:'tradicao',regiao:'sul',matriz:'jeje'})),['Candomblé','Batuque'])
 assert.deepEqual(nomes(filtrar({tipo:'nacao',matriz:'banto'})),['Angola','Congo'])
 assert.deepEqual(filtrar({tipo:'nacao',regiao:'sul'}),[])
})
test('rascunho nunca sai do filtro',()=>{
 assert.deepEqual(filtrar({tipo:'tradicao'},[{...registros[0],situacao:'rascunho'}]),[])
})
test('os 23 pontos continuam no catálogo, sem vídeo repetido e ligados a uma tradição',()=>{
 assert.equal(midias.length,23);assert.equal(new Set(midias.map(m=>m.youtube)).size,23)
 const total=g=>midias.filter(m=>m.grupo===g).length
 assert.deepEqual([total('Orixás'),total('Linhas e entidades'),total('Gira')],[11,10,2])
 for(const m of midias){assert.match(m.youtube,/^[\w-]{11}$/);assert.ok(m.tema&&m.titulo&&ids.has(m.tradicao),m.titulo)}
})
test('a página carrega o catálogo antes do código principal',()=>{
 assert.match(pagina,/src="tradicoes\.js"><\/script><script src="catalogo\.js"><\/script><script>\r?\n/)
})
