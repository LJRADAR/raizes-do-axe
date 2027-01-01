// Catálogo do guia: registros, relações e vídeos. O index.html lê este arquivo.
// Os textos ficam em tradicoes.js. Aqui fica o que permite filtrar e ligar uma página à outra.
// O id é permanente: ele é o final do endereço da página e não deve mudar.
// situacao: rascunho (não entra neste arquivo, porque o repositório é público),
// conferido (cada dado tem fonte lida) ou revisado (alguém da tradição também leu: preencher revisao).
const Catalogo=(()=>{
const regioes={norte:'Norte',nordeste:'Nordeste',sudeste:'Sudeste',sul:'Sul'}
const matrizes={ioruba:'Iorubá ou nagô',jeje:'Jeje (ewe-fon)',banto:'Banto (Angola e Congo)',africanas:'Africana, de vários povos',indigena:'Indígena',catolicismo:'Catolicismo popular',espiritismo:'Espiritismo'}
const tiposDeRelacao={'nacao-de':'Nação do','presente-em':'Também em','vertente-de':'Vertente da','cultuado-em':'Presentes em'}

// Fontes que só o catálogo usa. As outras chaves estão em tradicoes.js.
const fontes={
 caboclo8:['https://reginaldoprandi.fflch.usp.br/sites/reginaldoprandi.fflch.usp.br/files/inline-files/Candomble_de_caboclo_em_%20Sao_Paulo.pdf#page=8','USP · Reginaldo Prandi e outros, Candomblé de caboclo em São Paulo, p. 8'],
 terec17:['https://web.archive.org/web/20240720003519/https://www.gpmina.ufma.br/wp-content/uploads/2017/03/Encantaria-de-Barba-Soeira.pdf#page=17','UFMA · Mundicarmo Ferretti, a ligação do Terecô com a cultura banto, p. 17']
}

// regioes e matrizes: cada valor traz as chaves das fontes que o sustentam.
// A região é um lugar citado nos estudos, e não o limite de onde a tradição existe.
// Uma nação ou vertente abre uma página (pagina) e pode ir direto a uma ficha dela (parte).
// panteao: divindades e entidades de uma tradição, com página própria.
// Sem pagina, é a página das nações. Vertente não tem região nem origem: os estudos não sustentam isso para todas.
const vertente=(pagina,para,fontes,id,nome,parte=nome)=>({id,tipo:'vertente',nome,pagina,parte,para,fontes})
const vertentes=[
 vertente('umbandas','tradicao-umbanda',['vert10','weber2'],'umbanda-tradicional','Umbanda Tradicional'),
 vertente('umbandas','tradicao-umbanda',['vert7'],'umbanda-branca','Umbanda Branca'),
 vertente('umbandas','tradicao-umbanda',['vert8'],'umbanda-popular','Umbanda Popular'),
 vertente('umbandas','tradicao-umbanda',['esot3','plura9'],'umbanda-esoterica','Umbanda Esotérica'),
 vertente('umbandas','tradicao-umbanda',['pontes'],'umbanda-iniciatica','Umbanda Iniciática'),
 vertente('umbandas','tradicao-umbanda',['sagrada5'],'umbanda-sagrada','Umbanda Sagrada'),
 vertente('umbandas','tradicao-umbanda',['tracada31'],'umbanda-tracada','Umbanda Traçada'),
 vertente('umbandas','tradicao-umbanda',['weber4'],'umbanda-almas-e-angola','Almas e Angola'),
 vertente('umbandas','tradicao-umbanda',['daime1'],'umbandaime','Umbandaime'),
 vertente('linhas-da-quimbanda','tradicao-quimbanda',['numen14','qnago2'],'quimbanda-nago','Quimbanda Nagô'),
 vertente('linhas-da-quimbanda','tradicao-quimbanda',['qnago1'],'quimbanda-malei','Quimbanda Malei','Malei, Almas e Angola'),
 vertente('linhas-da-quimbanda','tradicao-quimbanda',['qnago1'],'quimbanda-de-almas','Quimbanda de Almas','Malei, Almas e Angola'),
 vertente('linhas-da-quimbanda','tradicao-quimbanda',['qnago1'],'quimbanda-angola','Quimbanda Angola','Malei, Almas e Angola'),
 vertente('linhas-da-quimbanda','tradicao-quimbanda',['numen12','qnago2'],'quimbanda-luciferiana','Quimbanda Luciferiana')
]

const conferidoEm='2026-12-31'
const registros=[
 {id:'tradicao-candomble',tipo:'tradicao',nome:'Candomblé',
  regioes:{nordeste:['mafro9','casabranca'],sudeste:['voduns2'],sul:['oro5']},
  matrizes:{ioruba:['mafro10','mafro12'],jeje:['mafro10','mafro12'],banto:['mafro10','mafro12']}},
 {id:'tradicao-umbanda',tipo:'tradicao',nome:'Umbanda',
  regioes:{sudeste:['isaia3'],sul:['oro4']},
  matrizes:{africanas:['oro4'],indigena:['oro4'],catolicismo:['oro4'],espiritismo:['oro4']}},
 {id:'tradicao-tambor-de-mina',tipo:'tradicao',nome:'Tambor de Mina',
  regioes:{nordeste:['voduns3','mdh'],sudeste:['voduns2']},matrizes:{jeje:['voduns3'],ioruba:['voduns4']}},
 {id:'tradicao-batuque',tipo:'tradicao',nome:'Batuque',
  regioes:{sul:['oro3']},matrizes:{ioruba:['oro5','prandi7'],jeje:['oro5']}},
 {id:'tradicao-xango-do-nordeste',tipo:'tradicao',nome:'Xangô do Nordeste',
  regioes:{nordeste:['adao6','quebra4']},matrizes:{ioruba:['adao6','prandi7']}},
 {id:'tradicao-quimbanda',tipo:'tradicao',nome:'Quimbanda',
  regioes:{sudeste:['regis1'],sul:['enigma2']},matrizes:{banto:['calia1']}},
 {id:'tradicao-tereco',tipo:'tradicao',nome:'Terecô',
  regioes:{nordeste:['terec18']},matrizes:{banto:['terec17'],indigena:['terec16'],catolicismo:['terec16']}},
 {id:'tradicao-babassue',tipo:'tradicao',nome:'Babassuê',
  regioes:{norte:['babas55']},matrizes:{ioruba:['babas57'],jeje:['babas57'],indigena:['babas57']}},
 {id:'tradicao-pajelanca',tipo:'tradicao',nome:'Pajelança',
  regioes:{norte:['maues'],nordeste:['cura4']},matrizes:{indigena:['maues'],africanas:['maues'],catolicismo:['maues']}},
 {id:'tradicao-jurema-sagrada',tipo:'tradicao',nome:'Jurema Sagrada',
  regioes:{nordeste:['jurema5','acais3']},matrizes:{indigena:['jurema1'],africanas:['jurema5'],catolicismo:['jurema5'],espiritismo:['jurema5']}},
 {id:'tradicao-catimbo',tipo:'tradicao',nome:'Catimbó',
  regioes:{nordeste:['catimbo3','recife3']},matrizes:{indigena:['catimbo4'],africanas:['catimbo3']}},
 {id:'tradicao-candomble-de-caboclo',tipo:'tradicao',nome:'Candomblé de Caboclo',
  regioes:{nordeste:['caboclo2'],sudeste:['caboclo3']},matrizes:{banto:['caboclo1'],indigena:['caboclo1'],catolicismo:['caboclo3']}},
 {id:'tradicao-omoloco',tipo:'tradicao',nome:'Omolocô',
  regioes:{sudeste:['omoloco12']},matrizes:{banto:['omoloco13']}},
 {id:'tradicao-cabula',tipo:'tradicao',nome:'Cabula',
  regioes:{sudeste:['cabula4']},matrizes:{banto:['cabula4']}},
 {id:'nacao-ketu',tipo:'nacao',nome:'Ketu',parte:'Ketu',divindades:'Orixás',
  regioes:{nordeste:['prandi6']},matrizes:{ioruba:['prandi6']}},
 {id:'nacao-jeje',tipo:'nacao',nome:'Jeje',parte:'Jeje',divindades:'Voduns',
  regioes:{nordeste:['prandi8'],sul:['oro5']},matrizes:{jeje:['prandi8']}},
 {id:'nacao-angola',tipo:'nacao',nome:'Angola',parte:'Angola e Congo',divindades:'Inquices',
  regioes:{nordeste:['caboclo8']},matrizes:{banto:['prandi7','caboclo8']}},
 {id:'nacao-congo',tipo:'nacao',nome:'Congo',parte:'Angola e Congo',divindades:'Inquices',
  regioes:{nordeste:['caboclo8']},matrizes:{banto:['mafro12','caboclo8']}},
 {id:'nacao-ijexa',tipo:'nacao',nome:'Ijexá',pagina:'nacao-ijexa',divindades:'Orixás',
  regioes:{nordeste:['atarde','amim17'],sul:['oro5']},matrizes:{ioruba:['atarde']}},
 {id:'voduns',tipo:'panteao',nome:'Voduns',pagina:'voduns',
  regioes:{nordeste:['voduns2'],sudeste:['voduns2']},matrizes:{jeje:['voduns2']}},
 {id:'inquices',tipo:'panteao',nome:'Inquices',pagina:'inquices',
  regioes:{sudeste:['botao40'],nordeste:['caboclo8']},matrizes:{banto:['botao40']}},
 {id:'mestres-da-jurema',tipo:'panteao',nome:'Mestres e mestras da Jurema',pagina:'mestres-da-jurema',
  regioes:{nordeste:['lima3','assun3']},matrizes:{indigena:['jurema1'],africanas:['jurema5']}},
 {id:'encantados',tipo:'panteao',nome:'Encantados',pagina:'encantados',
  regioes:{nordeste:['ahlert4'],norte:['maues']},matrizes:{indigena:['maues'],africanas:['maues']}},
 ...vertentes.map(({id,tipo,nome,pagina,parte})=>({id,tipo,nome,pagina,parte,regioes:{},matrizes:{}}))
].map(r=>({...r,situacao:'conferido',conferidoEm,revisao:null}))

const relacoes=[
 {de:'nacao-ketu',tipo:'nacao-de',para:'tradicao-candomble',fontes:['prandi6']},
 {de:'nacao-jeje',tipo:'nacao-de',para:'tradicao-candomble',fontes:['prandi8']},
 {de:'nacao-angola',tipo:'nacao-de',para:'tradicao-candomble',fontes:['prandi7','mafro12']},
 {de:'nacao-congo',tipo:'nacao-de',para:'tradicao-candomble',fontes:['mafro12','caboclo8']},
 {de:'nacao-jeje',tipo:'presente-em',para:'tradicao-tambor-de-mina',fontes:['voduns3']},
 {de:'nacao-jeje',tipo:'presente-em',para:'tradicao-batuque',fontes:['oro5']},
 {de:'nacao-ijexa',tipo:'nacao-de',para:'tradicao-candomble',fontes:['ijexa1','atarde']},
 {de:'nacao-ijexa',tipo:'presente-em',para:'tradicao-batuque',fontes:['oro5']},
 {de:'voduns',tipo:'cultuado-em',para:'tradicao-tambor-de-mina',fontes:['voduns2']},
 {de:'voduns',tipo:'cultuado-em',para:'tradicao-candomble',fontes:['mafro12']},
 {de:'inquices',tipo:'cultuado-em',para:'tradicao-candomble',fontes:['mafro12','botao40']},
 {de:'mestres-da-jurema',tipo:'cultuado-em',para:'tradicao-jurema-sagrada',fontes:['lima3']},
 {de:'mestres-da-jurema',tipo:'cultuado-em',para:'tradicao-catimbo',fontes:['assun3']},
 {de:'encantados',tipo:'cultuado-em',para:'tradicao-tambor-de-mina',fontes:['ahlert4','touro5']},
 {de:'encantados',tipo:'cultuado-em',para:'tradicao-tereco',fontes:['ahlert4']},
 {de:'encantados',tipo:'cultuado-em',para:'tradicao-pajelanca',fontes:['maues']},
 ...vertentes.map(({id,para,fontes})=>({de:id,tipo:'vertente-de',para,fontes}))
]

// Vídeos indicados: só links para o YouTube, sem cópia de áudio ou letra. Cada linha é [tema, título, id do vídeo].
const midias=[
 ['Orixás',[
  ['Oxum','Deusa do Ouro e do Amor','qUSRlVJmhnw','Sandro Luiz'],
  ['Iemanjá','Rainha do Mar','N-d-VmC3UIo','Batuque de Umbanda'],
  ['Xangô','Oito pontos de Xangô','6AzEXYQvCxo','Luan Pureza'],
  ['Iansã','Ela é Oyá','LGiqxlN9LDM','Sandro Luiz'],
  ['Ogum','Coletânea de Ogum','XAzEY7A8B_I','Academia de Umbanda'],
  ['Oxóssi','O Rei das Matas','Fm9cbGw39jk','Sandro Luiz'],
  ['Oxalá','Trinta pontos de Oxalá','kmZH3K75-6Q','Terreiro Caminho da Luz'],
  ['Nanã','Reza a Nanã e Cordeiro de Nanã','W5IPrAZAs-k','Essência de Umbanda'],
  ['Oxumarê','O arco-íris','3XLjDBLUE5w','Raízes de Umbanda - Sandro Mattos'],
  ['Obaluaiê','Obaluaê · Caboclo Treme Terra','9DBks01s24E','Essência de Umbanda'],
  ['Ossaim','Ossain e as ervas','2DloK1GyErA','Pontos de Umbanda']
 ]],
 ['Orixás no Candomblé',[
  ['Oxum','Oxum','5wWzF9gkz84','Grupo Ofá','nacao-ketu'],
  ['Iemanjá','Yemanjá','S6DTp94RYSo','Grupo Ofá','nacao-ketu'],
  ['Xangô','Xangô','jAhFDWQAMhs','Ilé Wọ̀pọ̀ Olójúkàn, terreiro de Belo Horizonte','nacao-ketu'],
  ['Iansã','Oyá','_4Do184eWiU','Ilé Wọ̀pọ̀ Olójúkàn, terreiro de Belo Horizonte','nacao-ketu'],
  ['Ogum','Ogum','OBp6PjKpljw','Ilé Wọ̀pọ̀ Olójúkàn, terreiro de Belo Horizonte','nacao-ketu'],
  ['Oxóssi','Oxóssi','Nd9MBT3Wv30','Ilé Wọ̀pọ̀ Olójúkàn, terreiro de Belo Horizonte','nacao-ketu'],
  ['Oxalá','O Fururu Loorere','rVBVZpqxey4','Grupo Ofá','nacao-ketu'],
  ['Exu','Exú','aLOJUQayzFg','Ilé Wọ̀pọ̀ Olójúkàn, terreiro de Belo Horizonte','nacao-ketu'],
  ['Nanã','Nanã','ypeAosQLud8','Grupo Ofá','nacao-ketu'],
  ['Oxumarê','Oxumarê','fGRdQa9XO4Y','Ilé Wọ̀pọ̀ Olójúkàn, terreiro de Belo Horizonte','nacao-ketu'],
  ['Obaluaiê','Obaluaiyê','hGeU7Scxe48','Ilé Wọ̀pọ̀ Olójúkàn, terreiro de Belo Horizonte','nacao-ketu'],
  ['Ossaim','Ossain','PL8HaRLsVbU','Ilé Wọ̀pọ̀ Olójúkàn, terreiro de Belo Horizonte','nacao-ketu'],
  ['Obá','Obá','f6EV576bsEg','Ilé Wọ̀pọ̀ Olójúkàn, terreiro de Belo Horizonte','nacao-ketu'],
  ['Logunedé','Logun Edé','VGJGUUVgfBY','Ilé Wọ̀pọ̀ Olójúkàn, terreiro de Belo Horizonte','nacao-ketu'],
  ['Ewá','Ewá Léyin','zbrlnPOQ4jY','Grupo Ofá','nacao-ketu'],
  ['Iroko','Irôko','_MOvj0e4tiE','Grupo Ofá','nacao-ketu'],
  ['Ibeji','Canto para Ibeji','zPE4kEnBMe8','Mestres Navegantes, com Mãe Lúcia','tradicao-candomble']
 ]],
 ['Linhas e entidades',[
  ['Exus','Exu, a luz do meu caminho','IMg4xihC_54','Sandro Luiz'],
  ['Pombagiras','Maria Padilha','wIG0n8okOdA','Radio Toques de Axé'],
  ['Pretos-Velhos','Pontos de Pretos-Velhos','Y6ZPVOhm9Wk','Mago negro -- Umbanda --'],
  ['Caboclos','Pontos de Caboclo com letra','QU0RkLsVUTA','Autor Ebomi'],
  ['Erês','Cosme e Damião, Erês e Ibejis','_iKaSktzUD4','Salve Ponto - Pontos raros da Umbanda'],
  ['Boiadeiros','Dezoito pontos de Boiadeiros','8y3wjY5vJaI','Radio Toques de Axé'],
  ['Marinheiros','Linha de Marinheiro','qUQUh8kLTUc','Radio Toques de Axé'],
  ['Baianos','Baianos na Umbanda Sagrada','5Gr24hKUVGk','Bàbá Diego - Ìjo Ogbéyèkú'],
  ['Ciganos','Povo Cigano','AB9UP88_fks','Arcano 19'],
  ['Malandros','Roda de Malandro','Dut86s8eJLM','Juliana D Passos']
 ]],
 ['Gira',[
  ['Abertura','Abertura da gira','vvjJhNyGvbU','Eu na Umbanda Cria de oxumarê'],
  ['Encerramento','Abertura e encerramento nas sete linhas','NiWSuXTnLck','Umbanda da Caridade']
 ]],
 ['Cantos e toques',[
  ['Tambor de Mina','Casa de Nagô, São Luís','U0DOzLEjxLI','Centro Cultural Vale Maranhão','tradicao-tambor-de-mina'],
  ['Tambor de Mina','Tambor de Mina, com Pai Euclides','8zmne_UfBjk','Centro Cultural Vale Maranhão','tradicao-tambor-de-mina'],
  ['Encantados','Família da Turquia e Caboclo João Guará','WPiRHXUWxbo','Ilê Ashé Ogum Sogbô','encantados'],
  ['Voduns','Cantiga para Gbecem','2OTv49QSTkU','Mestres Navegantes','voduns'],
  ['Voduns','Toques para o vodum Dã','YefrmdcS1xg','Couraça','voduns'],
  ['Nação Ketu','Cantando para Oxalá','Z4o41ov5C48','Acervo Origens','nacao-ketu'],
  ['Nação Ketu','Cantigas para Oxum','bf5H5ksCq74','Mestres Navegantes','nacao-ketu'],
  ['Nação Angola','Oficina Tocando Ngoma','8Doq6F2vh_U','Terreiro Tumba Junsara','nacao-angola'],
  ['Inquices','Cantigas de Nkosi','L_zWOtXQo9M','Italo Tata Kitaluaji','inquices'],
  ['Inquices','Cantigas de Kitembu','EmhdIoBshRg','Italo Tata Kitaluaji','inquices'],
  ['Xangô do Nordeste','Toada para Oxum','GLP8DM9IStI','Faixa de disco, canal automático','tradicao-xango-do-nordeste'],
  ['Batuque','Homenagem aos Orixás, no palco','46fhd58jU7c','Orquestra Villa-Lobos','tradicao-batuque'],
  ['Jurema Sagrada','Mestre Carlos','fHoCNYRMOn4','Ponto de jurema','tradicao-jurema-sagrada'],
  ['Jurema Sagrada','Malunguinho, em show','WBcotrD4a8E','Grupo Bongar','tradicao-jurema-sagrada'],
  ['Catimbó','Cobra Coral, em show','21vGnis__wU','Alessandra Leão','tradicao-catimbo'],
  ['Omolocô','Hino da Nação Omoloko','uC2gmDCAQPQ','Omoloko Ceará','tradicao-omoloco'],
  ['Almas e Angola','Hino de Almas e Angola','y5Jwitd59cA','Ogãs de Floripa','umbanda-almas-e-angola'],
  ['Babassuê','Criação em violão e guitarra, inspirada no Babassuê','2DFk83fJvjM','Junior Patreze','tradicao-babassue']
 ]],
 ['Para ver e entender',[
  ['Encantados','A Ilha de Dom Sebastião','bC0rRaHWTrA','Câmara dos Deputados','encantados'],
  ['Pajelança','Pena e Maracá: a Encantaria do Fundo','Cman1gaUTn4','Sauá Filmes','tradicao-pajelanca'],
  ['Terecô','Janaína, filha de Bita do Barão, explica o Terecô','cHsXy9V0gtQ','Canal GNT','tradicao-tereco'],
  ['Nação Angola','Bate Folha: identidade ancestral','hcFehT8Lh6c','Terreiro Bate Folha','nacao-angola'],
  ['Nação Angola','Raízes do Candomblé de Angola, documentário','I2yn3WYXSbA','TV Raízes da Cultura','nacao-angola'],
  ['Nação Angola','Aula aberta com Tata Katuvanjesi','obahxZVJEwQ','EAD Ubuntu','nacao-angola'],
  ['Nação Jeje','Conversa com Ogã Buda, na Roça do Ventura','5baiQVTrFLc','Orixalizando','nacao-jeje'],
  ['Nação Jeje','A história da Roça de Cima','H0tFoc5vRhs','Historiando Axé','nacao-jeje'],
  ['Voduns','Nunes Pereira e a Casa das Minas, trailer','rkEtStxI9dc','Historia do Cinema Brasileiro','voduns'],
  ['Nação Ijexá','Nação Ijexá, documentário','7a036vUVKhU','Núcleo de Estudos Afro-Baianos e Indígenas (UESC)','nacao-ijexa'],
  ['Quimbanda','Mãe Ieda do Ogum explica a Quimbanda','CtCM1nbQPRk','Cassia Martins','tradicao-quimbanda'],
  ['Candomblé de Caboclo','Sou Boiadeiro do Brasil, em Alagoinhas','RJxgyxI4VTc','Universidade da Gente','tradicao-candomble-de-caboclo'],
  ['Candomblé de Caboclo','Kaabok, no sertão de Jequié','cTfiNq2Z4Wc','Kaabok','tradicao-candomble-de-caboclo'],
  ['Candomblé de Caboclo','O Dono da Terra, livro de Jocélio Teles dos Santos','ZqJPMqGauek','A Tarde','tradicao-candomble-de-caboclo'],
  ['Cabula','Conversa com o Alufá Baralejinan','qIDm3e2FRbg','Lets, Esfera Espiritual','tradicao-cabula'],
  ['Cabula','Apresentação da Cabula','fg8O4Qp7d08','Cabula. org','tradicao-cabula']
 ]]
].flatMap(([grupo,videos])=>videos.map(([tema,titulo,youtube,canal,tradicao='tradicao-umbanda'])=>({tema,titulo,youtube,canal,grupo,tradicao})))

// Nome da tradição como aparece ao lado de um vídeo.
function nomeDaTradicao(id){
 const {tipo,nome}=registros.find(r=>r.id===id)
 return (tipo==='nacao'?'Nação ':'')+nome
}
function filtrar({tipo,regiao='',matriz=''},lista=registros){
 return lista.filter(r=>r.situacao!=='rascunho'&&r.tipo===tipo&&(!regiao||r.regioes[regiao])&&(!matriz||r.matrizes[matriz]))
}
// Última vez em que os links das fontes foram abertos. Atualizar só depois de conferir de novo.
const conferencia={data:'31 de dezembro de 2026',semResposta:['cajapio.ufma.br'],
 // Fontes que entraram depois dessa data. A página só com elas mostra o dia em que foram abertas.
 depois:{data:'1 de janeiro de 2027',sites:['bitstreams/5cb5ae31-d2dd','politicaetrabalho/article/download/6838','enancib/2019/paper/download/1095','repositorio.ufpb.br/jspui/bitstream/123456789/12208','repositorio.ufpe.br/bitstream/123456789/56756','repositorio.uel.br/bitstreams/f250b538','periodicos.ufac.br/index.php/RFIR/article/download/3260',
  'historia.uff.br/tempo/wp-content/uploads/2024/11/artg6-5.pdf','tde-18042022-121557','riufcg/34474','mutiro/article/download/258221','CAD/article/download/1338',
  'pantheon.ufrj.br/bitstream/11422/29713','dowload-post/94201',
  'redalyc.org/journal/770/77055186002','equatorial/article/download/16527','etn/v29n1/0873-6561-etn-29-01-51','redalyc.org/pdf/381/38129105005','revistatrespontos/article/download/3279','riufc/7169','travessia/article/download/790','redalyc.org/pdf/3054/305423783008','memorandum/article/download/26330','debatesdoner/article/download/101375','bitstreams/16635795-ed87','redalyc.org/pdf/3723/372346340003','anuarioantropologico/article/download/54506','csr/article/download/8669436']}}
const ehNova=url=>conferencia.depois.sites.some(site=>url.includes(site))
function diaDaConferencia(enderecos){
 const {data,depois}=conferencia,novas=enderecos.filter(ehNova).length
 if(!novas)return data
 return novas===enderecos.length?depois.data:data+' e '+depois.data
}
const notaDaConferencia=enderecos=>'Links das fontes conferidos em '+diaDaConferencia(enderecos)+'.'+(enderecos.some(u=>conferencia.semResposta.some(site=>u.includes(site)))?' Um deles não respondeu.':'')
return {notaDaConferencia,regioes,matrizes,tiposDeRelacao,fontes,registros,relacoes,midias,nomeDaTradicao,filtrar}
})()
if(typeof module!=='undefined')module.exports=Catalogo
