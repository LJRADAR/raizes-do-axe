// Cópia de segurança dos salvos, da agenda e do diário.
// "db" tem três listas: [salvos, agenda, diário].
const Copia=(()=>{
const TIPO='raizes-do-axe',VERSAO=1,LIMITE=10_000_000
const chave=x=>JSON.stringify([x.date,x.time,x.note])

function montar(db){
return JSON.stringify({tipo:TIPO,versao:VERSAO,criadaEm:new Date().toISOString(),salvos:db[0],agenda:db[1],diario:db[2]},null,1)
}
function dataReal(d){
if(typeof d!=='string'||!/^\d{4}-\d\d-\d\d$/.test(d))return false
const t=new Date(d+'T00:00:00Z')
return !isNaN(t)&&t.toISOString().slice(0,10)===d
}
function registro(x,comHora){
if(!x||typeof x!=='object'||!dataReal(x.date)||typeof x.note!=='string'||!x.note.trim())return null
if(comHora&&!/^([01]\d|2[0-3]):[0-5]\d/.test(x.time))return null
return {date:x.date,time:comHora?x.time.slice(0,5):'',note:x.note}
}
function ler(texto,nomes){
let c;try{c=JSON.parse(texto.replace(/^\ufeff/,''))}catch{}
if(c?.tipo!==TIPO||!Number.isInteger(c.versao))throw Error('Este arquivo não é uma cópia do Raízes do Axé, ou está incompleto.')
if(c.versao>VERSAO)throw Error('Esta cópia veio de uma versão mais nova do guia. Atualize a página e tente de novo.')
const listas=[c.salvos,c.agenda,c.diario].map(l=>Array.isArray(l)?l:[])
const db=[listas[0].filter(n=>nomes.includes(n)),listas[1].map(x=>registro(x,true)).filter(Boolean),listas[2].map(x=>registro(x,false)).filter(Boolean)]
return {db,ignorados:listas.reduce((s,l,i)=>s+l.length-db[i].length,0)}
}
function juntar(atual,copia){
const salvos=[...new Set(copia[0])].filter(n=>!atual[0].includes(n))
const faltam=[1,2].map(i=>{
const tem=new Map();for(const x of atual[i])tem.set(chave(x),(tem.get(chave(x))||0)+1)
return copia[i].filter(x=>{const n=tem.get(chave(x))||0;if(n)tem.set(chave(x),n-1);return !n})
})
const novos=[salvos,...faltam]
return {db:atual.map((l,i)=>l.concat(novos[i])),novos:novos.map(l=>l.length)}
}
function resumo([salvos,agenda,diario]){
const partes=[[diario,'anotação','anotações'],[agenda,'compromisso','compromissos'],[salvos,'verbete salvo','verbetes salvos']].filter(p=>p[0]).map(([n,um,varios])=>n+' '+(n===1?um:varios))
return partes.length>1?partes.slice(0,-1).join(', ')+' e '+partes.at(-1):partes[0]||''
}
// Entrega o arquivo: no celular abre "Compartilhar"; no computador, baixa.
async function entregar(texto){
const agora=new Date(),dia=new Date(agora-agora.getTimezoneOffset()*60000).toISOString().slice(0,10)
const arquivo=new File([texto],'raizes-do-axe-copia-'+dia+'.txt',{type:'text/plain'})
if(matchMedia('(pointer:coarse)').matches&&navigator.canShare?.({files:[arquivo]})){
try{await navigator.share({files:[arquivo]});return 'Cópia entregue ao aplicativo que você escolheu. Confira se o arquivo está lá.'}
catch(e){if(e.name==='AbortError')return 'Nenhuma cópia foi salva.'}
}
const a=document.createElement('a');a.href=URL.createObjectURL(arquivo);a.download=arquivo.name
document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),60000)
return 'Cópia baixada: '+arquivo.name+'. Confira na pasta de downloads.'
}
// Monta os botões. "guardar" grava o novo db e devolve false se não couber.
function painel(lugar,{lerDb,nomes,guardar}){
lugar.innerHTML='<h3>Cópia de segurança</h3><p>Salve num arquivo o diário, a agenda e os verbetes salvos. Use a cópia para trocar de celular ou de atalho.</p><p>O arquivo não tem senha. Quem abrir poderá ler tudo.</p><button type=button>Salvar cópia</button><button type=button>Recuperar cópia</button><input type=file accept=".txt,.json,text/plain,application/json" aria-label="Arquivo da cópia" hidden><p role=status></p>'
const [salvar,recuperar]=lugar.querySelectorAll('button'),campo=lugar.querySelector('input'),aviso=lugar.querySelector('[role=status]')
const vazio=()=>!lerDb().some(l=>l.length)
salvar.onclick=async()=>{
if(vazio()){aviso.textContent='Ainda não há nada para salvar.';return}
salvar.disabled=true
try{aviso.textContent=await entregar(montar(lerDb()))}catch{aviso.textContent='Não consegui criar a cópia. Tente de novo.'}
salvar.disabled=false
}
recuperar.onclick=()=>campo.click()
campo.onchange=async()=>{
const arquivo=campo.files[0];if(!arquivo)return
try{
if(arquivo.size>LIMITE)throw Error('Este arquivo é grande demais para ser uma cópia do guia.')
const {db,ignorados}=ler(await arquivo.text(),nomes),r=juntar(lerDb(),db),texto=resumo(r.novos)
const pulados=ignorados?' '+(ignorados===1?'1 item com problema foi deixado de fora.':ignorados+' itens com problema foram deixados de fora.'):''
if(!texto)aviso.textContent='Tudo o que está nesta cópia já está aqui.'+pulados
else if(!confirm('A cópia tem '+texto+' que não estão aqui. Adicionar? Nada do que já existe será apagado.'))aviso.textContent='Nada foi alterado.'
else if(!guardar(r.db,'Recuperado: '+texto+'.'+pulados))aviso.textContent='Não há espaço neste navegador. Nada foi alterado.'
}catch(e){aviso.textContent=e.message||'Não consegui ler o arquivo.'}
campo.value=''
}
}
return {montar,ler,juntar,resumo,painel}
})()
if(typeof module!=='undefined')module.exports=Copia
