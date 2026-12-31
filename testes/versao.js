// Marca cada arquivo do guia com um código do conteúdo, para o navegador nunca misturar versões.
// Depois de mudar qualquer .js, rodar: node testes/versao.js
const fs=require('node:fs'),path=require('node:path'),{createHash}=require('node:crypto')
const raiz=path.join(__dirname,'..'),index=path.join(raiz,'index.html')
const ler=nome=>fs.readFileSync(path.join(raiz,nome),'utf8').replace(/\r\n/g,'\n')
const codigo=nome=>createHash('sha256').update(ler(nome)).digest('hex').slice(0,8)
const marcar=html=>html.replace(/<script src="([\w-]+\.js)(?:\?v=\w+)?"/g,(_,nome)=>'<script src="'+nome+'?v='+codigo(nome)+'"')
if(require.main===module)fs.writeFileSync(index,marcar(fs.readFileSync(index,'utf8')))
module.exports={marcar}
