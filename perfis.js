// Perfis acrescentados ao guia. O index.html lê este arquivo e os junta aos demais.
// Cada capítulo é [título, chave da fonte, ...parágrafos]. A página no link é a do PDF.
const Perfis=(()=>{
const UEA='https://ppgla.uea.edu.br/wp-content/uploads/2021/06/Do-Candomble-de-Queto-consideracoes-acerca-da-tradicao-Brasileira-das-culturas-Afro-Americanas.pdf#page='
const MAE='https://mae.ufpr.br/docs/livros/catalogo_deusesquedancam_maeufpr.pdf#page='
const MAFRO='https://mafro.ceao.ufba.br/sites/mafro.ceao.ufba.br/files/material_do_professor_-_afro-brasileiro.pdf#page='
const USP='https://teses.usp.br/teses/disponiveis/59/59137/tde-18012011-111738/publico/Tese_Mariana.pdf#page='
const UFF='https://www.periodicos.uff.br/sededeler/article/download/68755/40600/254030#page='
const AFRO='https://www.redalyc.org/journal/770/77075112011/77075112011.pdf#page='
const METODISTA='https://repositorio.metodista.br/bitstreams/112a3081-4e56-4f90-b50a-b1a581baa051/download#page='
const UFMG='https://repositorio.ufmg.br/server/api/core/bitstreams/a6bd7656-0d2f-4a08-9dd3-8893eeae63a2/content#page='
const MIRIM='https://www.redalyc.org/pdf/188/18817109.pdf#page='

const fontes={
 uea75:[UEA+75,'UEA · Do Candomblé de Queto, sobre Logum Edé'],
 uea76:[UEA+76,'UEA · Do Candomblé de Queto, itã de Logum Edé'],
 uea84:[UEA+84,'UEA · Do Candomblé de Queto, sobre Obá'],
 uea85:[UEA+85,'UEA · Do Candomblé de Queto, itã de Obá'],
 uea87:[UEA+87,'UEA · Do Candomblé de Queto, itã de Euá'],
 uea89:[UEA+89,'UEA · Do Candomblé de Queto, cantiga de Euá'],
 mae24:[MAE+24,'MAE UFPR · Deuses que Dançam, quadro de Ewá'],
 mae25:[MAE+25,'MAE UFPR · Deuses que Dançam, Ewá'],
 mae26:[MAE+26,'MAE UFPR · Deuses que Dançam, quadro de Obá'],
 mae27:[MAE+27,'MAE UFPR · Deuses que Dançam, Obá'],
 mae32:[MAE+32,'MAE UFPR · Deuses que Dançam, quadro de Logunedé'],
 mae33:[MAE+33,'MAE UFPR · Deuses que Dançam, Logunedé'],
 mafro28:[MAFRO+28,'MAFRO UFBA · Material do professor, a família de Nanã'],
 usp117:[USP+117,'USP · Mariana Leal de Barros, p. 117'],
 usp121:[USP+121,'USP · Mariana Leal de Barros, p. 121'],
 usp127:[USP+127,'USP · Mariana Leal de Barros, p. 127'],
 usp128:[USP+128,'USP · Mariana Leal de Barros, p. 128'],
 usp149:[USP+149,'USP · Mariana Leal de Barros, p. 149'],
 usp151:[USP+151,'USP · Mariana Leal de Barros, p. 151'],
 uff7:[UFF+7,'Sede de Ler · Entre palavras e pontos, p. 7'],
 uff9:[UFF+9,'Sede de Ler · Entre palavras e pontos, p. 9'],
 uff10:[UFF+10,'Sede de Ler · Entre palavras e pontos, p. 10'],
 afro7:[AFRO+7,'Afro-Ásia · Alexander Martins Vianna, a casa de Rosa Caveira'],
 afro11:[AFRO+11,'Afro-Ásia · Alexander Martins Vianna, o nome Maria Padilha, a partir da p. 400'],
 met21:[METODISTA+21,'Metodista · Nilza Menezes Lino Lagos, p. 21'],
 met100:[METODISTA+100,'Metodista · Nilza Menezes Lino Lagos, p. 100'],
 ufmg274:[UFMG+274,'UFMG · Fábio da Silva Gonçalves, a casa Zambi-Iris'],
 ufmg299:[UFMG+299,'UFMG · Fábio da Silva Gonçalves, as Pombagiras da casa'],
 ufmg334:[UFMG+334,'UFMG · Fábio da Silva Gonçalves, a primeira oferenda'],
 ufmg341:[UFMG+341,'UFMG · Fábio da Silva Gonçalves, a fala de Dama da Noite'],
 ref3:['https://www.redalyc.org/pdf/381/38129105005.pdf#page=3','Estudos Feministas · Mariana Leal de Barros, p. 510'],
 uem7:['https://periodicos.uem.br/ojs/index.php/RbhrAnpuh/article/download/30313/15902#page=7','UEM · Sulivan Charles Barros, p. 181'],
 mir11:[MIRIM+11,'Psicologia: Reflexão e Crítica · José Bairrão, p. 70'],
 mir12:[MIRIM+12,'Psicologia: Reflexão e Crítica · José Bairrão, p. 71']
}

// leia: posição do orixá relacionado na lista do guia. capa: fontes do quadro inicial.
const orixas=[
{nome:'Obá',id:'oba',tema:'Rio e luta',saudacao:'Obá Xirê!',cor:'#ff9b6b',leia:2,capa:['uea84','mae26'],
titulo:'Quem aceita o desafio?',alt:'Espada e escudo acobreados sobre as águas agitadas de um rio.',
arte:'<rect width="120" height="120" fill="#1b1210"/><circle cx="60" cy="50" r="42" fill="#7d2a1c"/><circle cx="60" cy="50" r="30" fill="#d9572f"/><circle cx="60" cy="50" r="19" fill="#1b1210"/><circle cx="60" cy="50" r="12" fill="#ff9b6b"/><path d="M96 8L103 14L43 84L36 78Z" fill="#f3dfbb"/><path d="M30 72L49 90M38 81L26 95" stroke="#ffc48a" stroke-width="6" stroke-linecap="round"/><path d="M0 96Q15 84 30 96T60 96T90 96T120 96V120H0Z" fill="#3f7f8c"/><path d="M0 108Q15 98 30 108T60 108T90 108T120 108" fill="none" stroke="#f3dfbb" stroke-width="3"/>',
abre:'Um a um, os orixás entram na disputa. Obá derruba Obatalá, vence Oxóssi e deixa Orunmilá no chão. Quem chega depois já sabe o que aconteceu com os anteriores.',
historia:'Obá tem o nome de um rio da Nigéria e aparece nas narrativas como guerreira. A espada e o escudo estão entre seus símbolos. Uma pesquisa da Universidade do Estado do Amazonas a apresenta como uma mulher consciente do próprio poder, que reivindica seus direitos.',
partes:[
['A luta com Ogum','uea84','Antes de enfrentar Obá, Ogum consulta os adivinhos. Eles recomendam uma oferenda feita de milho e quiabo pisados no pilão. A massa, muito escorregadia, fica num canto do terreno em que os dois vão lutar.','No começo, Obá domina a luta. Ogum recua até o lugar preparado, ela pisa na massa e cai. O relato permite uma pergunta incômoda sobre a vitória. Quem venceu, a força ou a armadilha?','A versão estudada continua com uma violência de Ogum contra Obá. Este guia registra que a passagem existe e que ela não deve ser lida como história de amor.'],
['O prato de Xangô','uea85','Obá se torna a terceira mulher de Xangô e quer descobrir o segredo da cozinha de Oxum. Oxum a recebe com um lenço cobrindo as orelhas. Na sopa boiam dois cogumelos, e ela diz que são as próprias orelhas.','Obá acredita. Quando chega sua vez de cozinhar, corta uma orelha para agradar ao marido, que rejeita o prato. Só então Oxum tira o lenço.','As duas brigam, Xangô se enfurece e elas fogem, transformadas em rios. A narrativa explica assim a agitação das águas no ponto em que os rios se encontram.'],
['A mão sobre a orelha','mae27','No catálogo da exposição Deuses que Dançam, da Universidade Federal do Paraná, a dança de Obá guarda a lembrança desse episódio. A mão cobre o lado esquerdo da cabeça.','O mesmo texto pede que o olhar não pare na perda. Obá também é saudada como senhora respeitável e ligada à proteção do poder feminino.','Ao assistir a uma dança, observe os dois lados. A mão que esconde a orelha pertence à mesma guerreira que ninguém queria enfrentar.']]},
{nome:'Logunedé',id:'logunede',tema:'Mata e rio',saudacao:'Logum ô acofá!',cor:'#69c9cf',leia:5,capa:['uea75','mae32','mae33'],
titulo:'Duas heranças',alt:'Arco e flecha diante de um espelho redondo, entre a mata azul e o rio dourado.',
arte:'<rect width="60" height="120" fill="#11444f"/><rect x="60" width="60" height="120" fill="#c98f24"/><path d="M6 120V62L18 40L30 62V120ZM28 120V74L41 50L54 74V120Z" fill="#0c2a31"/><path d="M60 78Q75 68 90 78T120 78V120H60Z" fill="#f3cf6d"/><path d="M60 94Q75 84 90 94T120 94M60 108Q75 98 90 108T120 108" fill="none" stroke="#8a5a12" stroke-width="3"/><circle cx="60" cy="46" r="27" fill="#f6ecd2"/><circle cx="60" cy="46" r="21" fill="#69c9cf"/><path d="M54 72H66V100H54Z" fill="#f6ecd2"/><path d="M42 14Q88 46 42 80" fill="none" stroke="#15120e" stroke-width="5"/><path d="M42 14V80" stroke="#15120e" stroke-width="2"/><path d="M22 47H96M86 38L98 47L86 56" fill="none" stroke="#15120e" stroke-width="4"/>',
abre:'Numa mão, o arco e a flecha. Na outra, o espelho. Quem leva os dois objetos já conta de onde veio antes de dizer qualquer palavra.',
historia:'Logunedé reúne o que as tradições associam a Oxum e a Oxóssi, a água dos rios e a mata. Seus nomes variam nas publicações, e você pode encontrar Logum Edé, Logun ou Logunedé. O catálogo da Universidade Federal do Paraná o chama de príncipe herdeiro entre os orixás.',
partes:[
['O disfarce de mel','uea76','Oxum se apaixona pelo caçador Erinlé, que não lhe dá atenção. Um babalaô explica que ele só se interessa pelas mulheres da floresta. Oxum cobre o corpo de mel e rola pelo chão da mata até ficar coberta de folhas.','O disfarce funciona até o dia em que ela convida Erinlé para um banho de rio. A água leva o mel, as folhas se soltam e o caçador descobre o engano. Ele parte, e Oxum dá à luz Logum Edé.','Nesta versão, recolhida por Reginaldo Prandi, o pai é Erinlé. Em outras, é Oxóssi. Os dois são caçadores, e as fontes citam ora um nome, ora outro.'],
['Um tempo no rio, outro na mata','uea76','O itã, narrativa da tradição oral, diz que as metades de Logum Edé não se encontram. Ele vive um tempo no rio e outro no mato.','A herança também cabe nos objetos. Com o ofá, o arco e flecha do pai, ele caça. No abebé, o espelho que recebeu da mãe, ele se olha.','Volte ao perfil de Oxum e procure o espelho. Depois procure o ofá no perfil de Oxóssi. Aqui os dois estão nas mãos da mesma pessoa.'],
['O que dizem sobre ele mudar','uea75','É comum ouvir que Logunedé passa seis meses como homem e seis como mulher. A pesquisa da Universidade do Estado do Amazonas discorda e o descreve como um orixá masculino. Para ela, o que alterna é o comportamento, ora doce como Oxum, ora solitário como Oxóssi.','O catálogo do Paraná também o apresenta como masculino, mas fala em androginia e em equilíbrio entre as duas polaridades.','São leituras diferentes de uma mesma dualidade. Numa conversa com alguém da religião, vale perguntar como a casa conta essa história.']]},
{nome:'Ewá',id:'ewa',tema:'Fontes e céu rosado',saudacao:'Riró Euá!',cor:'#ff9fae',leia:9,capa:['uea87','mae24','mafro28'],
titulo:'A água que sobe',alt:'Fonte de água sob um céu cor-de-rosa, com uma serpente junto à margem.',
arte:'<rect width="120" height="120" fill="#f08a8f"/><path d="M0 0H120V26Q90 36 60 26T0 26Z" fill="#7b2f4c"/><path d="M0 26Q30 40 60 30T120 30V44Q90 54 60 44T0 46Z" fill="#c2506b"/><circle cx="60" cy="62" r="23" fill="#ffd98f"/><path d="M0 74Q30 64 60 74T120 74V120H0Z" fill="#23514f"/><path d="M60 58Q46 78 38 120H82Q74 78 60 58Z" fill="#cdeee6"/><path d="M60 66V120M52 84L47 120M68 84L73 120" stroke="#4f9a95" stroke-width="3" fill="none"/><path d="M8 104Q18 90 28 104T48 106" fill="none" stroke="#1a130f" stroke-width="7" stroke-linecap="round"/><path d="M8 104Q18 90 28 104T48 106" fill="none" stroke="#ffd98f" stroke-width="2" stroke-dasharray="3 5"/>',
abre:'No fim da tarde, algumas nuvens ganham uma cor entre o rosa e o coral. Uma narrativa sobre Ewá diz quem está ali.',
historia:'Ewá, também escrita Euá ou Yewá, tem o nome de um rio da Nigéria. As publicações consultadas a ligam às fontes, à chuva, ao céu rosado e à vidência. Também a descrevem como protetora do que ainda não foi tocado, como a mata virgem e os rios em que não se navega.',
partes:[
['A mãe que virou nascente','uea87','Euá recolhe lenha na floresta e a vende no mercado para sustentar dois filhos. Um dia os três se perdem. Andam cada vez mais para dentro da mata, e as crianças já não aguentam a sede.','Ela procura uma fonte, um riacho, uma poça, e não encontra nada. Pede ajuda a Olodumare, a divindade suprema, e se deita ao lado dos filhos. Ali mesmo se transforma em nascente.','As crianças bebem e sobrevivem. A água continua a correr, forma uma lagoa e depois um rio. Na narrativa, é assim que nasce o rio Euá.'],
['A nuvem do entardecer','mae25','O catálogo da exposição Deuses que Dançam traz outra história. Tantos pretendentes brigavam para se casar com Ewá que ela, triste e decepcionada, evaporou. Subiu ao céu e se tornou a nuvem cor de coral do fim da tarde.','Compare as duas narrativas. Na primeira, o corpo vira água para que outros possam beber. Na segunda, vira vapor para escapar de uma disputa.','O texto do museu junta essas imagens ao falar das passagens da água entre líquido, vapor e gelo.'],
['A dança com Oxumarê','uea89','Uma cantiga traduzida na pesquisa do Amazonas saúda Euá como cobra e a mostra dançando com Oxumarê. A serpente e a chuva aproximam os dois.','O material do Museu Afro-Brasileiro da UFBA inclui Ewá entre os filhos de Nanã, com Obaluaiê e Oxumarê. Já o catálogo do Paraná a chama de filha de Oxalá.','Essa diferença não precisa ser resolvida aqui. Ela mostra que o parentesco entre os orixás também depende de quem conta.']]}
]

// Cada entidade: grupo define a lista em que aparece; leia é o perfil relacionado.
const pombagiras=[
{nome:'Maria Padilha',id:'maria-padilha',tema:'Conselho e autoridade',cor:'#ff7f86',leia:'tranca-ruas-das-almas',outros:'Dona Padilha Maria de Padilla',
arte:'M60 88L22 46Q60 8 98 46ZM60 88L39 32M60 88V27M60 88L81 32M30 55Q60 27 90 55',
abre:'Uma pesquisadora precisa de licença para estudar as Pombagiras de um terreiro. Maria Padilha a recebe e promete ajudar com a escrita, colocando as palavras no lugar certo.',
partes:[
['A promessa à pesquisadora','usp117','A cena está na tese de Mariana Leal de Barros, da Universidade de São Paulo. Naquele centro, a conversa com Maria Padilha funcionou como uma autorização. Depois dela, a casa inteira passou a colaborar com a pesquisa.','Anos mais tarde, a autora conta que ainda se lembrava da promessa quando a escrita travava. É um bom retrato do lugar que a entidade ocupa para quem conversa com ela.'],
['Por que ela é chefe?','usp121','Nesse terreiro, Maria Padilha se apresenta como a mais velha das Pombagiras e diz que as outras lhe obedecem. Queria trabalhar com a mãe de santo, mas a tarefa passou para a irmã dela, porque a entidade é muito procurada.','A médium muda de postura e de voz. A pesquisadora fala num ar de realeza e em longas conversas com quem pede ajuda. Os pedidos tratam de amor e também de negócios.','Em outro terreiro da mesma tese, a Maria Padilha é reservada e fala baixo. O nome é o mesmo, e o jeito de cada uma é próprio.'],
['Um nome que atravessou o mar','afro11','Maria de Padilla viveu no século XIV e foi companheira do rei Pedro I de Castela. Depois de sua morte, poemas e crônicas da corte a pintaram como feiticeira. O estudo de Alexander Martins Vianna trata essa imagem como difamação.','O nome passou a ser invocado em conjuros e chegou ao Brasil colonial com mulheres degredadas de Portugal, já processadas por bruxaria.','O autor faz uma ressalva importante. Nem toda casa entende a Pombagira como o espírito daquela mulher. Há lugares que a veem como emanação ou servidora de uma divindade.']]},
{nome:'Maria Mulambo',id:'maria-mulambo',tema:'Humor e franqueza',cor:'#ffad66',leia:'tranca-ruas-das-almas',outros:'Maria Molambo',
arte:'M60 18Q88 46 81 67Q76 90 60 91Q43 90 39 67Q38 54 49 45Q50 58 57 59Q68 44 60 18ZM60 91Q50 82 60 70Q70 82 60 91',
abre:'Ela é engraçada, fala sem enfeite e escuta com atenção. As mulheres ficam bastante tempo contando a vida para ela.',
partes:[
['Quem ela prefere ajudar','usp149','Num centro estudado pela Universidade de São Paulo, Maria Molambo diz que atende qualquer pessoa, mas gosta mais de ajudar mulheres. Explica que sofreu em vida e por isso sabe reconhecer quem sofre.','A grafia muda conforme a fonte. Você encontrará Mulambo e Molambo. A palavra também nomeia um pano velho e rasgado, e a pesquisadora percebe na entidade um jeito de falar que lembra a rua.'],
['Três presenças, uma médium','usp151','A mesma médium recebe Maria Rosa, Maria Padilha e Maria Molambo. Quando uma sai e a outra chega, o corpo muda. A mulher séria e reservada dá lugar a um andar cambaleante e aos cabelos desarrumados.','Maria Molambo avisa que não é qualquer pessoa que consegue trabalhar com ela, e a médium a procura para os trabalhos mais pesados. Mesmo assim, a pesquisadora a descreve como uma das conversas mais agradáveis que teve.','Repare na distância entre a fama e o encontro. O aviso de perigo e o acolhimento aparecem no mesmo relato.'],
['A fogueira de um ponto','uff7','Um ponto cantado reproduzido na revista Sede de Ler narra a condenação de uma mulher pela Inquisição. Um padre a defende e morre com ela na fogueira. A mulher se torna Mulambo, e o padre, Tranca Ruas.','As autoras lembram que essa é a história de uma das Pombagiras da falange, o grupo que responde pelo mesmo nome. Outras Marias Mulambo podem ter vivido histórias diferentes.','Quem já leu o perfil de Tranca Ruas ganha aqui mais uma versão para comparar.']]},
{nome:'Sete Saias',id:'sete-saias',tema:'Verdade sem rodeio',cor:'#f58fc2',leia:'maria-padilha',outros:'7 Saias Pombagira Sete Saias Cigana Sete Saias',
arte:'M50 20H70L97 84Q60 98 23 84ZM47 30H73M43 40H77M39 50H81M35 60H85M31 70H89',
abre:'A pesquisadora leva perguntas prontas sobre as mulheres em geral. Sete Saias responde falando da mulher que está sentada à sua frente.',
partes:[
['Uma herança de avó','usp127','A médium conta com orgulho que sua Pombagira era antes a de sua avó. Diz que se arrepia só de falar das duas.','No terreiro, ela tem um privilégio. Segundo a médium, é a única que pode se sentar no lugar de Maria Padilha. Ao mesmo tempo, é a que menos tem roupas e objetos próprios, porque a médium vai pouco à casa.','Perguntada, a própria Sete Saias se diz satisfeita. O prestígio, nesse caso, não depende do que se vê na roupa.'],
['Quem faz as perguntas?','usp128','As pessoas lhe pedem que abra caminhos e ajude nos negócios. Quando a pesquisadora tenta manter a conversa em termos gerais, a entidade devolve o assunto para ela.','Sete Saias explica que vem para falar a verdade e que não gosta de brincadeira. A autora conclui que nem todos têm coragem para esse tipo de conversa.','Uma entrevista costuma ter um lado que pergunta e outro que responde. Aqui os lugares se invertem.'],
['De condenada a rainha','uff10','Outra Sete Saias, ligada a uma sacerdotisa de Quimbanda, canta a história de uma mulher traída e morta por um homem. No ponto, ela volta como rainha.','As autoras do estudo leem a cantiga como um relato de feminicídio. O que muitas vezes é contado como lenda aproxima-se de uma violência que ainda existe.','Compare com a primeira história. Uma fala de família e afeto, a outra de injustiça. As duas respondem pelo mesmo nome.']]},
{nome:'Maria Quitéria',id:'maria-quiteria',tema:'Uma taça e um começo',cor:'#e8b04f',leia:'dama-da-noite',outros:'Pombagira Quitéria',
arte:'M38 22H82Q82 56 60 60Q38 56 38 22ZM60 60V86M42 88H78M40 38H80',
abre:'Quem entra na casa não vê placa, bandeira nem imagens. Só um objeto na sala indica que ali funciona um terreiro. É a taça de Maria Quitéria.',
partes:[
['A taça na sala','ufmg274','A casa fica em Bocaiúva, em Minas Gerais, e abriga o terreiro Zambi-Iris. O pesquisador Fábio da Silva Gonçalves chama esse tipo de lugar de terreiro-lar. Durante a semana, é a moradia de um dos participantes.','Nos dias de gira, os móveis são afastados e a sala se transforma. A taça que Maria Quitéria usa nas giras permanece exposta num aparador, mesmo quando não há trabalho.','Pense em quantas visitas já passaram por ela sem saber o que estavam vendo.'],
['A primeira oferenda','ufmg334','Os participantes lembram a data. Em 19 de julho de 2013, o grupo fez sua primeira oferenda, e ela foi para Maria Quitéria. O pesquisador deu ao lugar o nome de Berço, porque dali em diante vieram os outros.','A história de um terreiro também se guarda assim, pelo primeiro gesto e por quem o recebeu.'],
['De dia e de noite','uff9','Um ponto reproduzido na revista Sede de Ler apresenta Maria Quitéria como uma velha caridosa durante o dia e uma feiticeira à noite. As autoras escolheram a cantiga para lembrar que nem toda Pombagira aparece como jovem e sedutora.','O nome é o mesmo da baiana que lutou na guerra da Independência. As fontes lidas para este guia não explicam a origem do nome da entidade nem ligam as duas. Por isso, a ligação não é afirmada aqui.']]},
{nome:'Rosa Caveira',id:'rosa-caveira',tema:'Entre o cemitério e o mar',cor:'#ff6fb0',leia:'exu-caveira',outros:'Dona Rosa Caveira',
arte:'M60 92V58Q33 54 39 30Q60 12 81 30Q87 54 60 58M51 43Q50 31 60 31Q71 32 68 43Q63 51 56 47M60 80Q45 80 41 68Q56 66 60 80M60 73Q75 73 79 61Q64 60 60 73',
abre:'As consulentes chegam querendo falar de homens. Dona Rosa Caveira se irrita e muda o assunto para trabalho e estudo.',
partes:[
['Trabalhar e estudar','met21','A cena vem de uma casa em Rondônia, observada por Nilza Menezes Lino Lagos em pesquisa da Universidade Metodista de São Paulo. A entidade recomenda que as mulheres trabalhem e estudem, e avisa que não entrega a ninguém um homem já comprometido.','A pesquisadora percebe que os critérios mudam de uma casa para outra e acompanham os valores de quem a dirige.','Se alguém disser que Pombagira só cuida de amarração, esta página oferece um bom contraexemplo.'],
['A cor que ela anuncia','met100','Vermelho e preto costumam vir à cabeça quando se fala em Pombagira. Nessa casa, Rosa Caveira chega cantando que sua cor é o rosa-choque. O mesmo ponto a chama de rainha de Omolu.','A autora observa que roupas e objetos ajudam a reconhecer cada entidade, mas que nada disso é rígido. Um xale pode estar tanto numa cigana quanto numa Padilha.'],
['Do cemitério à praia','afro7','Em 2020, outro pesquisador acompanhou uma casa dirigida por Rosa Caveira no bairro da Penha, no Rio de Janeiro. Boa parte dos ritos de proteção começava no cemitério e terminava na praia.','O artigo da revista Afro-Ásia explica o percurso como um caminho entre a calunga pequena, o cemitério, e a calunga grande, o mar.','Ali, ela chamava Iansã de patroa e Omolu de patrão. São os orixás da médium que a recebe, e a relação faz sentido dentro daquela casa.']]},
{nome:'Dama da Noite',id:'dama-da-noite',tema:'O peso da culpa alheia',cor:'#b79cff',leia:'maria-quiteria',outros:'Damas da Noite',
arte:'M70 20A36 36 0 1 0 70 90A29 35 0 1 1 70 20M84 36V48M78 42H90M88 62V72M83 67H93',
abre:'Quando alguém faz algo de que se envergonha, a quem atribui a culpa? Dama da Noite falou sobre isso com um pesquisador em Minas Gerais.',
partes:[
['Desejos com outro dono','ufmg341','A conversa está na pesquisa de Fábio da Silva Gonçalves sobre terreiros de Bocaiúva. Pela voz do médium, Dama da Noite critica as pessoas que transferem às Pombagiras a culpa pelos próprios desejos secretos.','O autor usa essa fala para pensar no medo que cerca Exus e Pombagiras. Dá para ouvir nela um convite. Antes de acusar a entidade, olhar para quem fez o pedido.'],
['Dez nomes na mesma casa','ufmg299','O terreiro Zambi-Iris cultua dez Pombagiras. Dama da Noite está na lista, com Maria Quitéria, Maria Padilha, Maria Mulambo, Sete Saias, Rosa Caveira e outras.','Segundo os participantes, quem procura a casa traz sobretudo questões de amor, dinheiro e saúde. Para os pedidos de amor existem limites. Não se atende, por exemplo, a quem quer se vingar ou se envolver com alguém comprometido.'],
['O que o nome sugere','ref3','Dama da noite é também um modo antigo de falar de prostitutas, e o nome leva muita gente a uma conclusão rápida. Mariana Leal de Barros ouviu das próprias Pombagiras histórias variadas. Algumas contaram ter sido prostitutas. Uma disse ter sido professora.','No artigo, Damas da Noite aparece como um dos grupos em que os fiéis reúnem as Pombagiras.','As pesquisas encontradas falam pouco de Dama da Noite em particular. Este perfil é curto por isso, e pode crescer com relatos de casas que a conhecem.']]}
]

const linhas=[
{nome:'Exu Mirim',id:'exu-mirim',tema:'Infância e rua',cor:'#ffd257',leia:'eres',outros:'Exus Mirins Exu-Mirim',
arte:'M60 17L85 43L60 73L35 43ZM60 17V73M35 43H85M60 73Q71 80 60 86Q51 91 60 97',
abre:'São crianças, mas não chegam com as brincadeiras dos Erês. Muitas contam que viveram na rua. O que uma casa faz quando elas pedem lugar?',
partes:[
['Os que chegaram depois','mir12','Uma médium ouvida pelo pesquisador José Bairrão lembra que antes só se ouvia falar deles, como erês virados. Aos poucos começaram a aparecer em sua casa e, com o tempo, passaram a vir em toda gira de esquerda.','O artigo, publicado em 2004, descreve essa passagem. Uma figura antiga e rara do grupo dos Exus se tornava uma categoria cada vez mais presente.','A médium vê um sentido nisso. Para ela, conviver com esses espíritos ensina a lidar com a infância abandonada que está nas ruas de verdade.'],
['O que a rua deixou','uem7','Sulivan Charles Barros entrevistou Exus Mirins em Brasília, em 2003. Pela voz dos médiuns, eles falam de fome, de noites ao relento, de pancadas em casa e da polícia. A revolta atravessa as falas.','Um deles conta também o que faz hoje. Ajuda crianças que vivem na rua e as que se envolveram com drogas, além de famílias com filhos revoltados.','O pesquisador aproxima esses relatos dos depoimentos de meninos de rua reais. Ler as duas coisas juntas muda a pergunta. Em vez de por que são maus, o que fizeram com eles?'],
['Quem os acolhe?','mir11','As casas não reagem da mesma forma. Uma mãe de santo se orgulha de nunca ter precisado deles e teme que façam, sem medir as consequências, tudo o que lhes pedirem.','Outra médium foi aconselhada a afastar o seu e recusou. Falava dele com carinho. Num terceiro terreiro, um Exu Mirim agradece ao chefe da casa a oportunidade de trabalhar.','O estudo compara essas hesitações às que a sociedade tem diante das crianças de rua. Incluir, ali, também dá trabalho.']]}
]
return {fontes,orixas,pombagiras,linhas}
})()
if(typeof module!=='undefined')module.exports=Perfis
