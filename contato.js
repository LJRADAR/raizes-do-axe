// Comentários dos leitores pelo WhatsApp.
// numero: só dígitos, com 55 e DDD. Vazio = o convite e o botão ficam escondidos.
const Contato=(()=>{
const numero=''
const site='https://ljradar.github.io/raizes-do-axe/'
function link(texto,destino=numero){
 return /^55\d{10,11}$/.test(destino)?'https://wa.me/'+destino+'?text='+encodeURIComponent(texto):''
}
function daPagina(nome,hash,destino=numero){
 return link('Comentário sobre a página "'+nome+'" do Raízes do Axé\n'+site+hash+'\n\n',destino)
}
return {numero,link,daPagina}
})()
if(typeof module!=='undefined')module.exports=Contato
