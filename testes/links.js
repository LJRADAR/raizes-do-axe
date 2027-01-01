// Abre cada fonte do guia e lista as que não responderam. Não muda nenhum arquivo.
// Rodar: node testes/links.js
const fs=require('node:fs'),path=require('node:path'),net=require('node:net')
const raiz=path.join(__dirname,'..')
const DADOS=['tradicoes','estudo','perfis','linhas','catalogo']
// Não são fontes: o próprio guia, o WhatsApp do Disque 100, os vídeos e um endereço técnico.
const FORA=new Set(['ljradar.github.io','wa.me','www.youtube.com','www.youtube-nocookie.com','www.w3.org'])
const LIMITE=20000,PAUSA=8000,JUNTOS=12
const AGENTE='Mozilla/5.0 (compatible; conferencia-de-links)'
// 468 é a resposta do repositório da UFBA a programas.
const RECUSAS=new Set([401,403,405,406,429,468])
const CERTIFICADO=new Set(['UNABLE_TO_VERIFY_LEAF_SIGNATURE','UNABLE_TO_GET_ISSUER_CERT_LOCALLY','UNABLE_TO_GET_ISSUER_CERT'])
// O GitHub acessa de fora do Brasil, e alguns sites daqui não atendem. Pode abrir no navegador.
const SEM_CONTATO=new Set(['UND_ERR_CONNECT_TIMEOUT','ETIMEDOUT','TimeoutError'])

function textos(valor){
 if(typeof valor==='string')return [valor]
 return valor&&typeof valor==='object'?Object.values(valor).flatMap(textos):[]
}
// Um endereço só por documento: "#page=3" e "#page=7" abrem o mesmo arquivo.
function enderecos(lista){
 const achados=lista.flatMap(t=>t.match(/https?:\/\/[^\s"'`<>\\]+/g)||[]).map(u=>u.replaceAll('&amp;','&').split('#')[0]).map(u=>u.includes('(')?u:u.replace(/\)+$/,''))
 return [...new Set(achados)].filter(u=>!FORA.has(new URL(u).host)).sort()
}
const doGuia=()=>enderecos([...DADOS.flatMap(nome=>textos(require('../'+nome+'.js'))),fs.readFileSync(path.join(raiz,'index.html'),'utf8')])

// Devolve {grupo:'abriu'|'duvida'|'falhou',motivo}
function avaliar({status,erro}){
 if(status>=200&&status<300)return {grupo:'abriu',motivo:''}
 if(RECUSAS.has(status))return {grupo:'duvida',motivo:'o site recusou o robô ('+status+')'}
 if(CERTIFICADO.has(erro))return {grupo:'duvida',motivo:'certificado incompleto; no navegador pode abrir'}
 if(SEM_CONTATO.has(erro))return {grupo:'duvida',motivo:'não atendeu a tempo; pode barrar acessos de fora do Brasil'}
 return {grupo:'falhou',motivo:status?'resposta '+status:erro==='ENOTFOUND'||erro==='EAI_AGAIN'?'site não encontrado':'sem conexão ('+erro+')'}
}
async function abrir(url,buscar){
 try{
  const r=await buscar(url,{headers:{'user-agent':AGENTE},signal:AbortSignal.timeout(LIMITE)})
  await r.body?.cancel()
  return {status:r.status}
 }catch(e){return {erro:e.cause?.code||e.name}}
}
async function conferir(url,buscar=fetch,pausa=PAUSA){
 const resposta=await abrir(url,buscar),primeira=avaliar(resposta)
 if(primeira.grupo==='abriu'||RECUSAS.has(resposta.status))return {url,...primeira}
 await new Promise(ok=>setTimeout(ok,pausa))
 return {url,...avaliar(await abrir(url,buscar))}
}
// Até JUNTOS sites ao mesmo tempo; no mesmo site, um endereço por vez.
async function conferirTodos(lista,buscar,pausa){
 const sites=[...new Set(lista.map(u=>new URL(u).host))]
 const feitos=[]
 const fila=async()=>{
  for(let site=sites.shift();site;site=sites.shift())
   for(const u of lista.filter(x=>new URL(x).host===site))feitos.push(await conferir(u,buscar,pausa))
 }
 await Promise.all(Array.from({length:JUNTOS},fila))
 return feitos.sort((a,b)=>a.url<b.url?-1:1)
}
// Quando a maior parte não abre, o problema é da conferência ou da rede, não das fontes.
const suspeita=resultados=>resultados.filter(r=>r.grupo==='abriu').length<resultados.length/2
function relatorio(resultados){
 const parte=(titulo,grupo)=>{
  const itens=resultados.filter(r=>r.grupo===grupo)
  return itens.length?['','## '+titulo+' ('+itens.length+')','',...itens.map(r=>'- '+r.url+' — '+r.motivo)]:[]
 }
 const abriram=resultados.filter(r=>r.grupo==='abriu').length
 return ['# Links das fontes','',abriram+' de '+resultados.length+' abriram.',...(suspeita(resultados)?['','**Falhas demais. O problema deve ser da conferência ou da rede, e não das fontes. Rodar de novo.**']:[]),...parte('Não abriram','falhou'),...parte('Conferir à mão','duvida'),''].join('\n')
}
async function principal(){
 // O padrão do Node é 250 ms por tentativa, pouco para sites distantes.
 net.setDefaultAutoSelectFamilyAttemptTimeout(5000)
 const resultados=await conferirTodos(doGuia()),texto=relatorio(resultados)
 console.log(texto)
 if(process.env.GITHUB_STEP_SUMMARY)fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY,texto)
 // A falha faz o GitHub avisar por e-mail.
 if(resultados.some(r=>r.grupo==='falhou'))process.exitCode=1
}
if(require.main===module)principal()
module.exports={enderecos,doGuia,avaliar,conferir,conferirTodos,relatorio}
