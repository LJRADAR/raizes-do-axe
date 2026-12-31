// Compartilhar uma página do guia: menu do aparelho, cópia do endereço ou endereço à mostra.
const Compartilhar=(()=>{
const guia='Raízes do Axé'
// O endereço leva só a página, sem o que vier depois de "?".
function dados(nome,lugar){
 const titulo=nome===guia?guia:nome+' · '+guia
 return {title:titulo,text:titulo,url:lugar.origin+lugar.pathname+lugar.hash}
}
// Devolve 'enviado', 'cancelado', 'copiado' ou 'manual'.
async function enviar(item,aparelho){
 if(aparelho.share){
  try{await aparelho.share(item);return 'enviado'}
  catch(erro){if(erro?.name==='AbortError')return 'cancelado'}
 }
 try{await aparelho.clipboard.writeText(item.url);return 'copiado'}
 catch{return 'manual'}
}
return {dados,enviar}
})()
if(typeof module!=='undefined')module.exports=Compartilhar
