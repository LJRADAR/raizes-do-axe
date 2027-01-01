// Comentários dos leitores: formulário do Google e, se houver número, WhatsApp.
// numero: só dígitos, com 55 e DDD. Vazio = as opções do WhatsApp ficam escondidas.
const Contato=(()=>{
const numero=''
const endereco='https://docs.google.com/forms/d/e/1FAIpQLSd4EqfVbXe2nfFiDJP4OUDKb06K3rhqfxnz6y8FECpAodPcmg/viewform'
// Campo "Sobre qual página você quer comentar?" do formulário.
const campoPagina='entry.1717051174'
const site='https://ljradar.github.io/raizes-do-axe/'
function link(texto,destino=numero){
 return /^55\d{10,11}$/.test(destino)?'https://wa.me/'+destino+'?text='+encodeURIComponent(texto):''
}
function daPagina(nome,hash,destino=numero){
 return link('Comentário sobre a página "'+nome+'" do Raízes do Axé\n'+site+hash+'\n\n',destino)
}
function formulario(pagina=''){
 return pagina?endereco+'?usp=pp_url&'+campoPagina+'='+encodeURIComponent(pagina):endereco
}
return {numero,link,daPagina,formulario}
})()
if(typeof module!=='undefined')module.exports=Contato
