// Rodar: node --test testes/contato.test.js
const test=require('node:test'),assert=require('node:assert'),fs=require('node:fs'),path=require('node:path')
const Contato=require('../contato.js')
const pagina=fs.readFileSync(path.join(__dirname,'../index.html'),'utf8')
const FICTICIO='5500000000000'

test('sem número, não há link',()=>{
 assert.equal(Contato.link('oi',''),'')
 for(const ruim of ['11999999999','+5500000000000','55 00 00000-0000','javascript:1'])assert.equal(Contato.link('oi',ruim),'',ruim)
})
test('o número publicado está vazio ou completo',()=>assert.match(Contato.numero,/^(55\d{10,11})?$/))
test('o comentário leva o nome e o endereço da página',()=>{
 const url=new URL(Contato.daPagina('Voduns','#voduns',FICTICIO))
 assert.equal(url.origin+url.pathname,'https://wa.me/'+FICTICIO)
 assert.match(url.searchParams.get('text'),/"Voduns"/)
 assert.match(url.searchParams.get('text'),/raizes-do-axe\/#voduns\n/)
})
test('acentos, & e # não quebram a mensagem',()=>assert.equal(new URL(Contato.link('Orixás & #1?',FICTICIO)).searchParams.get('text'),'Orixás & #1?'))
test('a página carrega o contato antes do código principal',()=>assert.match(pagina,/src="contato\.js\?v=[0-9a-f]{8}"><\/script>.*<script>\r?\n/))
test('o aviso de Sugestões fica no formulário, e não na faixa sem internet',()=>{
 assert.match(pagina,/status=\$\('main form \[role=status\]'\)/)
 assert.doesNotMatch(pagina,/\$\('\[role=status\]'\)/)
})
test('o formulário leva o nome da página',()=>{
 const url=new URL(Contato.formulario('Oxum & Nanã #1'))
 assert.equal(url.origin,'https://docs.google.com')
 assert.match(url.pathname,/^\/forms\/d\/e\/[\w-]+\/viewform$/)
 assert.equal(url.searchParams.get('entry.1717051174'),'Oxum & Nanã #1')
 assert.equal(new URL(Contato.formulario()).search,'')
})
test('sem número, só o formulário aparece no convite',()=>assert.match(pagina,/\.form'\)\.href=Contato\.formulario\(title\.textContent\)\r?\n if\(url\)\{/))
test('o aviso sobre IA está no rodapé e no fim de cada página',()=>{
 assert.match(pagina,/id="como-e-feito"><h2 tabindex="-1">Como este guia é feito/)
 assert.match(pagina,/ainda não revisado por pessoas das tradições\. <a href="#como-e-feito">Saiba mais/)
 assert.match(pagina,/function route\(\)\{openPage\(\);.*checkedNote\(\);aiNote\(\)/)
 assert.match(pagina,/\$\('#formAviso'\)\.href=Contato\.formulario\(\)/)
})
