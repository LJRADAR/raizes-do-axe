// Rodar: node --test testes/estudo.test.js
const test=require('node:test'),assert=require('node:assert'),fs=require('node:fs'),path=require('node:path')
const {glossario,perguntas,racismo,visita,termos,separarTermos,rodada}=require('../estudo.js'),Perfis=require('../perfis.js'),Tradicoes=require('../tradicoes.js')
const pagina=fs.readFileSync(path.join(__dirname,'../index.html'),'utf8')
const ids=new Set([...Tradicoes.paginas.map(p=>p.id),...Perfis.orixas.map(o=>'orixa-'+o.id),...[...Perfis.pombagiras,...Perfis.linhas].map(e=>'entidade-'+e.id)])
const existe=h=>h==='#racismo-religioso'||ids.has(h.slice(1))||pagina.includes("'"+h.replace(/^#(orixa|entidade)-/,'')+"'")

test('glossário tem palavras únicas, com texto e fonte',()=>{
 assert.equal(new Set(glossario.map(g=>g[0])).size,glossario.length)
 for(const [palavra,texto,url,nome] of glossario){
  assert.ok(texto.length>30&&nome,palavra)
  assert.ok(url==='#racismo-religioso'||new URL(url).protocol==='https:',palavra)
 }
})
test('nenhuma palavra do glossário se repete entre o estudo.js e a página',()=>{
 const linha=pagina.split('\n').find(l=>l.startsWith('...Object.entries({')&&l.includes("'Glossário'"))
 assert.ok(linha)
 for(const [palavra] of glossario)assert.ok(!linha.includes("'"+palavra+"':"),palavra)
})
test('perfil de Marabô e fontes usam o nome completo do autor e a tradição da casa',()=>{
 assert.match(pagina,/entityTradition=\{'exu-marabo':'Quimbanda'\}/)
 const textos=pagina+JSON.stringify(Tradicoes.fontes)
 assert.ok(!/Martins Toledo(?! Guidotti)|João Victor Guidotti/.test(textos))
})
test('perguntas têm três opções diferentes, explicação e página existente',()=>{
 assert.equal(new Set(perguntas.map(p=>p[0])).size,perguntas.length)
 for(const [q,a,b,c,explica,ler] of perguntas){
  assert.equal(new Set([a,b,c]).size,3,q);assert.ok(explica.length>20,q)
  assert.ok(!ler||existe(ler),ler)
 }
})
test('a rodada não repete perguntas e sempre inclui a resposta certa',()=>{
 for(let k=0;k<200;k++){
  const r=rodada(5)
  assert.equal(new Set(r.map(x=>x.pergunta)).size,5)
  for(const x of r){assert.equal(x.opcoes.length,3);assert.ok(x.opcoes.includes(x.certa))}
 }
})
test('a resposta certa não fica sempre na mesma posição',()=>{
 const lugares=new Set();for(let k=0;k<100;k++)for(const x of rodada(5))lugares.add(x.opcoes.indexOf(x.certa))
 assert.equal(lugares.size,3)
})
test('a página de denúncia tem 190, 100, WhatsApp oficial e só fontes https',()=>{
 assert.deepEqual(racismo.acoes.map(a=>a[1]),['tel:190','tel:100','https://wa.me/5561996110100'])
 for(const [titulo,textos,fontes] of racismo.partes){
  assert.ok(textos.length&&fontes.length,titulo)
  for(const [,url] of fontes)assert.equal(new URL(url).protocol,'https:')
 }
})
test('a primeira visita tem cinco leituras, com fonte e endereços que existem',()=>{
 assert.equal(visita.partes.length,5)
 for(const [titulo,textos,leia,fontes] of visita.partes){
  assert.ok(textos.length&&fontes.length,titulo)
  for(const [,destino] of leia)assert.ok(typeof destino==='number'?[0,3,4].includes(destino):existe(destino),String(destino))
  for(const f of fontes)assert.equal(new URL(Array.isArray(f)?f[1]:Tradicoes.fontes[f][0]).protocol,'https:')
 }
})
test('o topo do guia leva à página de denúncia',()=>{
 assert.match(pagina,/<header>.*<a [^>]*href="#racismo-religioso"[^>]*>Denunciar<\/a>.*<\/header>/)
})
test('toda palavra explicada no texto existe no glossário',()=>{
 const palavras=new Set([...glossario.map(g=>g[0]),'Gira','Nação','Orixá','Terreiro'])
 for(const [palavra,...formas] of termos){assert.ok(palavras.has(palavra),palavra);assert.ok(formas.length,palavra)}
})
test('marca só a primeira vez, a palavra inteira, e não muda o texto',()=>{
 const marcadas=(t,vistas)=>separarTermos(t,vistas).filter(p=>p.palavra).map(p=>p.forma)
 const texto='O axé do terreiro. Nos terreiros, axé é força; os orixás dançam.'
 assert.deepEqual(marcadas(texto),['axé','terreiro','orixás'])
 assert.deepEqual(marcadas(texto,['Axé','Orixá']),['terreiro'])
 assert.equal(separarTermos(texto).map(p=>p.forma||p).join(''),texto)
 for(const nao of ['Ilê Axé Opô Afonjá','Tranca Gira de Embaré','o corpo se inclina e gira','girar','babalorixá-mor','A doutrina do mestre'])assert.deepEqual(marcadas(nao),[],nao)
})
