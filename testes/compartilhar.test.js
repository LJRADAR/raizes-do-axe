// Rodar: node --test testes/compartilhar.test.js
const test=require('node:test'),assert=require('node:assert')
const {dados,enviar}=require('../compartilhar.js')
const lugar={origin:'https://exemplo.org',pathname:'/guia/',search:'?v=12',hash:'#tradicao-tereco'}
const item=dados('Terecô',lugar)
const falha=name=>async()=>{throw Object.assign(new Error(name),{name})}
const copia=()=>{const lista=[];return {lista,writeText:async x=>{lista.push(x)}}}

test('o endereço leva à página aberta, sem o trecho de versão',()=>{
 assert.deepEqual(item,{title:'Terecô · Raízes do Axé',text:'Terecô · Raízes do Axé',url:'https://exemplo.org/guia/#tradicao-tereco'})
})
test('com o menu do aparelho, envia o item e não copia',async()=>{
 const recebidos=[],clipboard=copia()
 assert.equal(await enviar(item,{share:async x=>{recebidos.push(x)},clipboard}),'enviado')
 assert.deepEqual(recebidos,[item]);assert.deepEqual(clipboard.lista,[])
})
test('fechar o menu não copia nada',async()=>{
 const clipboard=copia()
 assert.equal(await enviar(item,{share:falha('AbortError'),clipboard}),'cancelado')
 assert.deepEqual(clipboard.lista,[])
})
test('sem menu, ou com o menu bloqueado, copia o endereço',async()=>{
 for(const share of [undefined,falha('NotAllowedError')]){
  const clipboard=copia()
  assert.equal(await enviar(item,{share,clipboard}),'copiado')
  assert.deepEqual(clipboard.lista,[item.url])
 }
})
test('sem menu e sem cópia, pede para mostrar o endereço',async()=>{
 assert.equal(await enviar(item,{}),'manual')
 assert.equal(await enviar(item,{clipboard:{writeText:falha('NotAllowedError')}}),'manual')
})
test('a prévia do link usa uma imagem que existe no guia',()=>{
 const fs=require('node:fs'),path=require('node:path'),raiz=path.join(__dirname,'..')
 const imagem=fs.readFileSync(path.join(raiz,'index.html'),'utf8').match(/og:image" content="https:\/\/ljradar\.github\.io\/raizes-do-axe\/([^"]+)"/)[1]
 assert.ok(fs.existsSync(path.join(raiz,imagem)),imagem)
})
