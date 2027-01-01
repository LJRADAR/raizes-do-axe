// Rodar: node --test testes/versao.test.js
const test=require('node:test'),assert=require('node:assert'),fs=require('node:fs'),path=require('node:path')
const {marcar}=require('./versao.js')
const pagina=fs.readFileSync(path.join(__dirname,'../index.html'),'utf8')

test('cada arquivo leva o código da versão atual',()=>assert.ok(pagina===marcar(pagina),'Rode: node testes/versao.js'))
test('nenhum arquivo do guia fica sem código',()=>{
 const arquivos=[...pagina.matchAll(/<script src="([^"]+)"/g)].map(m=>m[1])
 assert.equal(arquivos.length,8)
 for(const a of arquivos)assert.match(a,/^[\w-]+\.js\?v=[0-9a-f]{8}$/)
})
test('nenhuma fonte usa endereço que saiu do ar',()=>{
 const tudo=['index.html','perfis.js','linhas.js','estudo.js','tradicoes.js','catalogo.js'].map(n=>fs.readFileSync(path.join(__dirname,'..',n),'utf8')).join('\n')
 for(const morto of ['portal.iphan.gov.br','www.centroafrobogota.com','ppgla.uea.edu.br','www.cienciaecultura.ufba.br','cmfolclore.ufma.br','www.gpmina.ufma.br','repositorio.ufpe.br/bitstream/123456789/56756','riut.utfpr.edu.br','cajapio.ufma.br/index.php/rpcsoc/article/download/65/'])
  assert.ok(!tudo.includes('"https://'+morto)&&!tudo.includes("'https://"+morto),morto)
})
