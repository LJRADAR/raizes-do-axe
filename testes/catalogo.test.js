// Rodar: node --test testes/catalogo.test.js
const test=require('node:test'),assert=require('node:assert'),fs=require('node:fs'),path=require('node:path')
const Catalogo=require('../catalogo.js'),Tradicoes=require('../tradicoes.js')
const pagina=fs.readFileSync(path.join(__dirname,'../index.html'),'utf8')
const {registros,relacoes,midias,filtrar}=Catalogo
const fontes={...Tradicoes.fontes,...Catalogo.fontes}
const ids=new Set(registros.map(r=>r.id)),nomes=lista=>lista.map(r=>r.nome)

test('os ids não se repetem',()=>assert.equal(ids.size,registros.length))
test('toda tradição do catálogo tem página, e toda página de tradição está no catálogo',()=>{
 const paginas=Tradicoes.paginas.filter(p=>p.id.startsWith('tradicao-')).map(p=>p.id)
 assert.deepEqual(registros.filter(r=>r.tipo==='tradicao').map(r=>r.id).sort(),paginas.sort())
 for(const r of registros.filter(r=>r.tipo==='tradicao'))assert.equal(r.nome,Tradicoes.paginas.find(p=>p.id===r.id).dado)
})
test('toda nação e toda vertente abrem uma página e, quando indicada, uma ficha que existe',()=>{
 for(const r of registros.filter(r=>r.tipo!=='tradicao')){
  const p=Tradicoes.paginas.find(p=>p.id===(r.pagina||'nacoes'))
  assert.ok(p,r.nome);assert.ok(r.parte?p.partes.some(x=>x[0]===r.parte):r.pagina===r.id,r.nome)
 }
})
test('as vertentes pedidas no plano estão no catálogo, ligadas à Umbanda ou à Quimbanda',()=>{
 const de=t=>relacoes.filter(r=>r.tipo==='vertente-de'&&r.para===t).map(r=>registros.find(x=>x.id===r.de).nome)
 assert.deepEqual(de('tradicao-umbanda'),['Umbanda Tradicional','Umbanda Branca','Umbanda Popular','Umbanda Esotérica','Umbanda Iniciática','Umbanda Sagrada','Umbanda Traçada','Almas e Angola','Umbandaime'])
 assert.deepEqual(de('tradicao-quimbanda'),['Quimbanda Nagô','Quimbanda Malei','Quimbanda de Almas','Quimbanda Angola','Quimbanda Luciferiana'])
 assert.equal(filtrar({tipo:'vertente'}).length,14)
 assert.deepEqual(nomes(filtrar({tipo:'nacao'})),['Ketu','Jeje','Angola','Congo','Ijexá'])
})
test('voduns, inquices, mestres e encantados têm página e tradição onde são cultuados',()=>{
 const lista=filtrar({tipo:'panteao'})
 assert.deepEqual(nomes(lista),['Voduns','Inquices','Mestres e mestras da Jurema','Encantados'])
 for(const r of lista)assert.ok(relacoes.some(x=>x.tipo==='cultuado-em'&&x.de===r.id),r.nome)
 assert.deepEqual(nomes(filtrar({tipo:'panteao',regiao:'norte'})),['Encantados'])
})
test('linha sem estudo acadêmico avisa que a fonte é de praticantes',()=>{
 const p=Tradicoes.paginas.find(p=>p.id==='linhas-da-quimbanda').partes.find(x=>x[0]==='Malei, Almas e Angola')
 assert.ok(p[1].every(k=>fontes[k][1].startsWith('Texto de praticantes')))
})
test('região e origem têm rótulo conhecido e fonte cadastrada',()=>{
 for(const r of registros){
  for(const campo of ['regioes','matrizes']){
   assert.equal(Object.keys(r[campo]).length>0,r.tipo!=='vertente',r.nome+' · '+campo)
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
 assert.deepEqual(nomes(filtrar({tipo:'tradicao',regiao:'sudeste'})),['Candomblé','Umbanda','Tambor de Mina','Quimbanda','Candomblé de Caboclo','Omolocô','Cabula'])
 assert.deepEqual(nomes(filtrar({tipo:'tradicao',regiao:'norte'})),['Babassuê','Pajelança'])
 assert.deepEqual(nomes(filtrar({tipo:'tradicao',regiao:'sul',matriz:'jeje'})),['Candomblé','Batuque'])
 assert.deepEqual(nomes(filtrar({tipo:'nacao',matriz:'banto'})),['Angola','Congo'])
 assert.deepEqual(nomes(filtrar({tipo:'nacao',regiao:'sul'})),['Jeje','Ijexá'])
})
test('rascunho nunca sai do filtro',()=>{
 assert.deepEqual(filtrar({tipo:'tradicao'},[{...registros[0],situacao:'rascunho'}]),[])
})
test('os 23 pontos da Umbanda continuam, e os 51 das outras tradições têm canal e tradição',()=>{
 assert.equal(midias.length,74);assert.equal(new Set(midias.map(m=>m.youtube)).size,74)
 assert.equal(midias.filter(m=>m.tradicao==='tradicao-umbanda').length,23)
 const total=g=>midias.filter(m=>m.grupo===g).length
 assert.deepEqual([total('Orixás'),total('Orixás no Candomblé'),total('Linhas e entidades'),total('Gira'),total('Cantos e toques'),total('Para ver e entender')],[11,17,10,2,18,16])
 const da=t=>midias.filter(m=>m.tradicao===t).length
 assert.deepEqual([da('tradicao-candomble-de-caboclo'),da('tradicao-cabula'),da('tradicao-babassue')],[3,2,1])
 assert.deepEqual([da('nacao-jeje'),da('voduns'),da('inquices'),da('nacao-angola')],[2,3,2,4])
 assert.match(midias.find(m=>m.tradicao==='tradicao-babassue').titulo,/^Criação .*inspirada/)
 for(const m of midias){assert.match(m.youtube,/^[\w-]{11}$/);assert.ok(m.tema&&m.titulo&&m.canal&&ids.has(m.tradicao),m.titulo)}
})
test('cada um dos 17 orixás tem um vídeo de Candomblé, sem trocar o de Umbanda',()=>{
 const novos=midias.filter(m=>m.grupo==='Orixás no Candomblé'),temas=novos.map(m=>m.tema)
 assert.equal(new Set(temas).size,17)
 for(const m of novos)assert.ok(['nacao-ketu','tradicao-candomble'].includes(m.tradicao),m.titulo)
 for(const o of require('../perfis.js').orixas)assert.ok(temas.includes(o.nome),o.nome)
 for(const m of midias.filter(m=>m.grupo==='Orixás'))assert.ok(temas.includes(m.tema)&&m.tradicao==='tradicao-umbanda',m.tema)
})
test('o nome da tradição de um vídeo diz quando é nação',()=>{
 assert.deepEqual(['tradicao-umbanda','nacao-ketu','tradicao-candomble','voduns'].map(Catalogo.nomeDaTradicao),['Umbanda','Nação Ketu','Candomblé','Voduns'])
})
test('a página carrega o catálogo antes do código principal',()=>{
 assert.match(pagina,/src="tradicoes\.js[^"]*"><\/script><script src="catalogo\.js[^"]*"><\/script><script>\r?\n/)
})
test('a nota da conferência avisa quando uma fonte não respondeu',()=>{
 const {notaDaConferencia}=require('../catalogo.js')
 assert.match(notaDaConferencia(['https://exemplo.org/a']),/^Links das fontes conferidos em \d{1,2} de [a-zç]+ de \d{4}\.$/)
 assert.match(notaDaConferencia(['https://exemplo.org/a','https://riut.utfpr.edu.br/x.pdf']),/Um deles não respondeu nesse dia\.$/)
})
