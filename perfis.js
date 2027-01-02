// Perfis acrescentados ao guia. O index.html lê este arquivo e os junta aos demais.
// Cada capítulo é [título, chave da fonte ou lista de chaves, ...parágrafos]. A página no link é a do PDF.
const Perfis=(()=>{
const UEA='https://web.archive.org/web/20240719190155/http://ppgla.uea.edu.br/wp-content/uploads/2021/06/Do-Candomble-de-Queto-consideracoes-acerca-da-tradicao-Brasileira-das-culturas-Afro-Americanas.pdf#page='
const MAE='https://mae.ufpr.br/docs/livros/catalogo_deusesquedancam_maeufpr.pdf#page='
const MAFRO='https://mafro.ceao.ufba.br/sites/mafro.ceao.ufba.br/files/material_do_professor_-_afro-brasileiro.pdf#page='
const USP='https://teses.usp.br/teses/disponiveis/59/59137/tde-18012011-111738/publico/Tese_Mariana.pdf#page='
const UFF='https://www.periodicos.uff.br/sededeler/article/download/68755/40600/254030#page='
const AFRO='https://www.redalyc.org/journal/770/77075112011/77075112011.pdf#page='
const METODISTA='https://repositorio.metodista.br/bitstreams/112a3081-4e56-4f90-b50a-b1a581baa051/download#page='
const UFMG='https://repositorio.ufmg.br/server/api/core/bitstreams/a6bd7656-0d2f-4a08-9dd3-8893eeae63a2/content#page='
const MIRIM='https://www.redalyc.org/pdf/188/18817109.pdf#page='
const UFPB='https://repositorio.ufpb.br/jspui/bitstream/123456789/12208/1/Arquivototal.pdf#page='
const UFPE='https://web.archive.org/web/20261030033908/https://repositorio.ufpe.br/bitstream/123456789/56756/1/DISSERTA%c3%87%c3%83O%20Jo%c3%a3o%20Gabriel%20Louren%c3%a7o%20da%20Silva%20Santos.pdf#page='
const UFRJ='https://pantheon.ufrj.br/bitstream/11422/29713/1/GLSilva.pdf#page='
const TEMPO='https://www2.historia.uff.br/tempo/wp-content/uploads/2024/11/artg6-5.pdf#page='
const BARRETO='https://www.teses.usp.br/teses/disponiveis/8/8134/tde-18042022-121557/publico/2021_MarcusViniciusRiosBarreto_VCorr.pdf#page='
const UFCG='https://bdtd.ufcg.edu.br/bitstream/riufcg/34474/1/A%20INFLU%c3%8aNCIA%20DO%20NEGRO%20NA%20JUREMA%20-%20I%20SEMIN%c3%81RIO%20NACIONAL%20FONTES%20HIST%c3%93RICAS%20GT%209%202009.pdf#page='
const UEL='https://repositorio.uel.br/bitstreams/f250b538-2a41-4cc0-a0ae-c15b1c1a2e6b/download#page='

const fontes={
 uea75:[UEA+75,'UEA, cópia arquivada · Do Candomblé de Queto, sobre Logum Edé'],
 uea76:[UEA+76,'UEA, cópia arquivada · Do Candomblé de Queto, itã de Logum Edé'],
 uea84:[UEA+84,'UEA, cópia arquivada · Do Candomblé de Queto, sobre Obá'],
 uea85:[UEA+85,'UEA, cópia arquivada · Do Candomblé de Queto, itã de Obá'],
 uea87:[UEA+87,'UEA, cópia arquivada · Do Candomblé de Queto, itã de Euá'],
 uea89:[UEA+89,'UEA, cópia arquivada · Do Candomblé de Queto, cantiga de Euá'],
 uea70:[UEA+70,'UEA, cópia arquivada · Do Candomblé de Queto, sobre Iroco'],
 uea71:[UEA+71,'UEA, cópia arquivada · Do Candomblé de Queto, saudação de Iroco'],
 uea72:[UEA+72,'UEA, cópia arquivada · Do Candomblé de Queto, itã de Iroco'],
 uea73:[UEA+73,'UEA, cópia arquivada · Do Candomblé de Queto, fim do itã de Iroco'],
 uea80:[UEA+80,'UEA, cópia arquivada · Do Candomblé de Queto, sobre Ibeji'],
 uea81:[UEA+81,'UEA, cópia arquivada · Do Candomblé de Queto, Ibeji e erê'],
 uea82:[UEA+82,'UEA, cópia arquivada · Do Candomblé de Queto, itã de Ibeji'],
 mae24:[MAE+24,'MAE UFPR · Deuses que Dançam, quadro de Ewá'],
 mae25:[MAE+25,'MAE UFPR · Deuses que Dançam, Ewá'],
 mae26:[MAE+26,'MAE UFPR · Deuses que Dançam, quadro de Obá'],
 mae27:[MAE+27,'MAE UFPR · Deuses que Dançam, Obá'],
 mae32:[MAE+32,'MAE UFPR · Deuses que Dançam, quadro de Logunedé'],
 mae33:[MAE+33,'MAE UFPR · Deuses que Dançam, Logunedé'],
 mafro23:[MAFRO+23,'MAFRO UFBA · Material do professor, as estatuetas ibeji'],
 ciga5:['https://periodicos.unb.br/index.php/ciga/article/download/33654/30041#page=5','UnB · Bruno Maia Halley, os xangôs do Recife'],
 vibrant12:['https://scielo.br/pdf/vb/v10n1/v10n1a08.pdf#page=12','Vibrant · A gameleira da Casa Branca, foto do acervo do Iphan'],
 ponto3:['https://revistas.usp.br/pontourbe/article/download/218655/199789/661096#page=3','Ponto Urbe USP · Lucas Bártolo, Cosme e Damião'],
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
 mir12:[MIRIM+12,'Psicologia: Reflexão e Crítica · José Bairrão, p. 71'],
 ufpb66:[UFPB+66,'UFPB · Luís Felipe Cardoso Mont’Mor, a mesa com dois Zés'],
 ufpb78:[UFPB+78,'UFPB · Luís Felipe Cardoso Mont’Mor, a fala de outro Zé'],
 ufpe58:[UFPE+58,'UFPE · João Gabriel Santos, o mestre das ervas'],
 ufpe83:[UFPE+83,'UFPE · João Gabriel Santos, o primeiro Zé'],
 ufpe84:[UFPE+84,'UFPE · João Gabriel Santos, os lugares de origem'],
 ufpe86:[UFPE+86,'UFPE · João Gabriel Santos, a origem nordestina e a morte'],
 uel76:[UEL+76,'UEL · Vanessa Caroline Mauro, o Zé Pilintra do sertão'],
 uel92:[UEL+92,'UEL · Vanessa Caroline Mauro, a seriedade'],
 uel98:[UEL+98,'UEL · Vanessa Caroline Mauro, a condução da casa'],
 uel113:[UEL+113,'UEL · Vanessa Caroline Mauro, a cerveja e o cigarro'],
 uel115:[UEL+115,'UEL · Vanessa Caroline Mauro, a vida contada pela entidade'],
 ufac7:['https://periodicos.ufac.br/index.php/RFIR/article/download/3260/2239#page=7','UFAC · Rodrigo de Sousa da Silva, p. 139'],
 tempo7:[TEMPO+7,'Revista Tempo · Marcus Carvalho, o quilombo perto do Recife'],
 tempo8:[TEMPO+8,'Revista Tempo · Marcus Carvalho, a reunião de 1827'],
 tempo14:[TEMPO+14,'Revista Tempo · Marcus Carvalho, o nome e o último líder'],
 mutiro7:['https://periodicos.ufpe.br/revistas/mutiro/article/download/258221/44006/227864#page=7','Revista Mutirõ · João Paulo Gomes de Oliveira, as matas até Goiana'],
 ufcg7:[UFCG+7,'UFCG · Amanda Peixoto de Carvalho, o quilombo e os estrepes'],
 usp60:[BARRETO+60,'USP · Marcus Vinícius Barreto, João Batista e a primeira festa'],
 usp65:[BARRETO+65,'USP · Marcus Vinícius Barreto, a procissão e os brinquedos'],
 usp92:[BARRETO+92,'USP · Marcus Vinícius Barreto, a lei de 2007'],
 ufpe40:[UFPE+40,'UFPE · João Gabriel Santos, o Rei da Jurema'],
 ufpb71:[UFPB+71,'UFPB · Luís Felipe Cardoso Mont’Mor, mestre, caboclo ou Exu'],
 ufpb86:[UFPB+86,'UFPB · Luís Felipe Cardoso Mont’Mor, a fala de Pai Jeová'],
 lima4:['https://fundaj.emnuvens.com.br/CAD/article/download/1338/1058/1402#page=4','Fundaj · Ivaldo Marciano de França Lima, mestre Carlos e Malunguinho'],
 ufrj78:[UFRJ+78,'UFRJ · Genilson Leite da Silva, as imagens do santuário'],
 ufrj93:[UFRJ+93,'UFRJ · Genilson Leite da Silva, Camisa Preta e a capoeira'],
 ufrj152:[UFRJ+152,'UFRJ · Genilson Leite da Silva, a gira das Marias'],
 ufrj154:[UFRJ+154,'UFRJ · Genilson Leite da Silva, o que os malandros contam'],
 ufrj170:[UFRJ+170,'UFRJ · Genilson Leite da Silva, o grupo dos malandros'],
 ufrj182:[UFRJ+182,'UFRJ · Genilson Leite da Silva, Zé Pretinho'],
 ufrj276:[UFRJ+276,'UFRJ · Genilson Leite da Silva, o jeito de Maria Navalha'],
 ufrj280:[UFRJ+280,'UFRJ · Genilson Leite da Silva, a retirada das imagens'],
 ufrj281:[UFRJ+281,'UFRJ · Genilson Leite da Silva, a volta das imagens'],
 ufrj295:[UFRJ+295,'UFRJ · Genilson Leite da Silva, o novo santuário'],
 ufrj300:[UFRJ+300,'UFRJ · Genilson Leite da Silva, o abraço da policial'],
 ufpe15:[UFPE+15,'UFPE · João Gabriel Santos, malandros que são mestres'],
 ufpe25:[UFPE+25,'UFPE · João Gabriel Santos, a mestra de uma jovem juremeira'],
 ufpe88:[UFPE+88,'UFPE · João Gabriel Santos, o sonho com Maria Navalha'],
 ufpe90:[UFPE+90,'UFPE · João Gabriel Santos, a lista de outros malandros'],
 atena4:['https://atenaeditora.com.br/catalogo/dowload-post/94201#page=4','Atena Editora · Paulo Henrique Prado da Silva e colegas, os pontos das malandras'],
 ufrj41:[UFRJ+41,'UFRJ · Genilson Leite da Silva, a bengala no chão'],
 ufrj188:[UFRJ+188,'UFRJ · Genilson Leite da Silva, os vários Zés Pretinhos'],
 ufrj226:[UFRJ+226,'UFRJ · Genilson Leite da Silva, a mulher que procurou Zé Pretinho'],
 ufrj227:[UFRJ+227,'UFRJ · Genilson Leite da Silva, o abraço depois da viagem'],
 ufpe56:[UFPE+56,'UFPE · João Gabriel Santos, a chegada de Zé Pretinho'],
 ufpe59:[UFPE+59,'UFPE · João Gabriel Santos, o encontro com Zé Pretinho'],
 ufpe60:[UFPE+60,'UFPE · João Gabriel Santos, a conversa com Zé Pretinho'],
 ufpe61:[UFPE+61,'UFPE · João Gabriel Santos, o trabalho e a missão'],
 ufpe100:[UFPE+100,'UFPE · João Gabriel Santos, a dívida que ele paga'],
 ufpe113:[UFPE+113,'UFPE · João Gabriel Santos, a vida na lavoura'],
 ufpe117:[UFPE+117,'UFPE · João Gabriel Santos, as unhas pintadas']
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
['A dança com Oxumarê','uea89','Uma cantiga traduzida na pesquisa do Amazonas saúda Euá como cobra e a mostra dançando com Oxumarê. A serpente e a chuva aproximam os dois.','O material do Museu Afro-Brasileiro da UFBA inclui Ewá entre os filhos de Nanã, com Obaluaiê e Oxumarê. Já o catálogo do Paraná a chama de filha de Oxalá.','Essa diferença não precisa ser resolvida aqui. Ela mostra que o parentesco entre os orixás também depende de quem conta.']]},
{nome:'Iroko',id:'iroko',tema:'Tempo e ancestralidade',saudacao:'Iroco Issó! Eró! Iroco Quissilé!',cor:'#a9d18e',leia:11,capa:['uea70','uea71','vibrant12'],
titulo:'A primeira árvore',alt:'Árvore de copa larga e raízes grossas, com laços coloridos no tronco e um pássaro amarelo na copa.',
arte:'<rect width="120" height="120" fill="#e9c46a"/><circle cx="92" cy="26" r="13" fill="#fff3d0"/><path d="M0 92Q60 80 120 92V120H0Z" fill="#5a3a22"/><path d="M50 50Q54 78 34 104Q48 98 54 106Q60 96 66 106Q72 98 86 104Q66 78 70 50Z" fill="#2f2118"/><path d="M18 50Q8 32 28 26Q32 8 54 14Q70 2 84 18Q104 22 98 42Q104 58 82 58Q70 66 58 58Q40 66 32 58Q20 60 18 50Z" fill="#2c6b4a"/><path d="M50 72Q60 77 70 72V78Q60 83 49 78Z" fill="#d1495b"/><path d="M48 82Q60 88 72 82L73 88Q60 94 47 88Z" fill="#fffaf0"/><path d="M34 47H84" stroke="#2f2118" stroke-width="3" stroke-linecap="round"/><path d="M76 44L92 51L88 40Z" fill="#c98a1b"/><path d="M50 32Q52 24 60 25Q67 26 69 32Q78 34 82 43Q70 49 60 45Q51 42 50 32Z" fill="#ffd257"/><path d="M50 30L42 33L51 35Z" fill="#f4703a"/><circle cx="57" cy="31" r="1.7" fill="#1d1410"/><path d="M62 35Q71 34 77 42Q67 44 62 35Z" fill="#c98a1b"/>',
abre:'Antes de qualquer outra árvore, havia uma. Dentro dela morava um espírito que saía à noite com uma tocha na mão.',
historia:'Iroko, também escrito Iroco, é o orixá da árvore sagrada e do tempo. Na África, sua árvore leva o mesmo nome. No Brasil, a gameleira-branca ocupou esse lugar. A pesquisa do Amazonas conta que ele tem poucos filhos, mas diz respeito a todas as casas de Candomblé. No mesmo estudo, suas cores são o verde e o branco.',
partes:[
['A promessa de Olurombi','uea72','Numa aldeia onde não nasciam crianças, as mulheres pedem ajuda a Iroko. Ficam de costas para o tronco, porque quem o olha de frente enlouquece. Cada uma promete o que tem: milho, inhame, frutas, animais.','Olurombi é casada com um entalhador e não tem nada disso para dar. No desespero, promete o primeiro filho.','O menino nasce, e ela não consegue entregá-lo. Um dia, voltando do mercado, encontra o espírito da árvore. Ele a transforma num pássaro, preso à copa.'],
['O menino de madeira','uea73','O marido procura por ela em toda parte. Até que ouve um pássaro cantar a história das promessas e entende quem está ali.','Ele escolhe um pedaço de madeira de Iroko e entalha um boneco igual ao filho, sempre sorrindo. Veste a figura com as melhores roupas do menino e a deixa aos pés da árvore.','Iroko gosta do presente, porque aquele menino não foge nem tem medo de olhar para ele. Olurombi volta a ser mulher. A arte do entalhador salva a família sem quebrar a promessa.'],
['Uma árvore que protege','ciga5','No Recife do começo do século XX, a polícia invadia terreiros. O pesquisador Bruno Maia Halley conta que algumas comunidades escondiam seus objetos sagrados no iroko, a árvore do terreiro.','A pesquisa do Amazonas aponta outro sinal de Iroko: o mastro com a bandeira branca de Tempo, na entrada das casas de Candomblé.','O nome também muda. Numa foto do acervo do Iphan, a gameleira sagrada da Casa Branca, em Salvador, aparece ligada ao nome Lokô.','Nas casas de Angola, Tempo é um inquice, com culto próprio. Os nomes se aproximam, mas cada tradição conta a sua história.']]},
{nome:'Ibeji',id:'ibeji',tema:'Gêmeos e infância',saudacao:'Omi Beijada! Bejiróó!',cor:'#ffb86b',leia:2,capa:['uea80','uea81','mafro23'],
titulo:'Dois que são um',alt:'Duas crianças gêmeas lado a lado, cada uma com um pequeno tambor.',
arte:'<rect width="120" height="120" fill="#f4a259"/><circle cx="60" cy="48" r="42" fill="#ffd98f"/><path d="M0 98Q60 86 120 98V120H0Z" fill="#8c3b2a"/><circle cx="40" cy="40" r="13" fill="#4a2618"/><circle cx="80" cy="40" r="13" fill="#4a2618"/><path d="M27 37Q40 18 53 37Q40 30 27 37Z" fill="#1d1410"/><path d="M67 37Q80 18 93 37Q80 30 67 37Z" fill="#1d1410"/><path d="M27 58Q40 50 53 58L56 102H24Z" fill="#2a7f8e"/><path d="M67 58Q80 50 93 58L96 102H64Z" fill="#d1495b"/><path d="M29 74H51L48 94H32Z" fill="#fff3d0"/><path d="M69 74H91L88 94H72Z" fill="#fff3d0"/><path d="M29 74H51M69 74H91" stroke="#1d1410" stroke-width="4"/><path d="M31 76L46 94M49 76L34 94M71 76L86 94M89 76L74 94" stroke="#8c3b2a" stroke-width="2"/><path d="M27 62L34 72M53 62L46 72M67 62L74 72M93 62L86 72" stroke="#4a2618" stroke-width="5" stroke-linecap="round"/><path d="M35 44Q40 49 45 44M75 44Q80 49 85 44" stroke="#fff3d0" stroke-width="2" fill="none"/>',
abre:'A Morte ouve um tambor na estrada e começa a dançar. Ela não percebe que são dois meninos, e não um.',
historia:'Ibeji é a divindade dos gêmeos. Entre os iorubás, Taiwo é quem nasce primeiro, e Kehinde vem depois. Conta-se que Kehinde manda o irmão na frente para ver como é o mundo, e por isso seria o mais velho. A pesquisa do Amazonas liga Ibeji à alegria, à união, ao parto e à infância.',
partes:[
['O tambor que cansou a Morte','uea82','Icu, a Morte, espalha armadilhas pelos caminhos e leva as pessoas antes da hora. Os adultos tentam de tudo e falham. Os gêmeos, filhos de Oxum e Xangô, têm uma ideia.','Um vai pela estrada tocando seu tambor. O outro segue escondido no mato. Icu gosta tanto da música que não para de dançar. Quando um menino se cansa, o irmão troca de lugar com ele, e o som continua.','Exausta, Icu implora por silêncio. Os dois aceitam parar, desde que ela retire todas as armadilhas. Ela concorda, e os gêmeos vencem.'],
['As estatuetas dos gêmeos','mafro23','O Museu Afro-Brasileiro da UFBA guarda um par de estatuetas ibeji. Entre os iorubás, a mãe de gêmeos as encomendava depois do parto e cuidava delas como cuidava das crianças.','Se um dos irmãos morria, a estatueta ficava em seu lugar. Era vestida e recebia comida. Esse cuidado ajudava a manter vivo o gêmeo que ficou.','Nem todos os povos viam os gêmeos do mesmo modo. Para os igbo, também da Nigéria, esse nascimento já foi considerado perigoso.'],
['Cosme, Damião e Doum','ponto3','No Brasil, Ibeji se aproximou de São Cosme e São Damião, que eram médicos na tradição católica. Aqui os santos ganharam rosto de criança e passaram a proteger a infância.','Muitas imagens mostram um terceiro menino, menor, entre os dois. É Doum. O nome vem de Idowú, dado pelos iorubás a quem nasce depois dos gêmeos.','Em 27 de setembro, a Bahia oferece caruru, e o Rio de Janeiro distribui saquinhos de doce.'],
['Ibeji não é erê','uea81','Os dois costumam ser confundidos. Ibeji é um orixá. No Candomblé, erê é a presença infantil que surge com a iniciação e ajuda na comunicação entre a pessoa e seu orixá.','Na Umbanda, a palavra erê também nomeia os espíritos de crianças. Vale perguntar em cada casa de quem se está falando.']]}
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
['Quem os acolhe?','mir11','As casas não reagem da mesma forma. Uma mãe de santo se orgulha de nunca ter precisado deles e teme que façam, sem medir as consequências, tudo o que lhes pedirem.','Outra médium foi aconselhada a afastar o seu e recusou. Falava dele com carinho. Num terceiro terreiro, um Exu Mirim agradece ao chefe da casa a oportunidade de trabalhar.','O estudo compara essas hesitações às que a sociedade tem diante das crianças de rua. Incluir, ali, também dá trabalho.']]},
{nome:'Zé Pilintra',id:'ze-pilintra',tema:'Mestre e malandro',cor:'#ff4b42',leia:'malandros',outros:'Zé Pelintra Seu Zé Mestre Zé Pilintra',
veja:[['Maria Navalha','#entidade-maria-navalha'],['Zé Pretinho','#entidade-ze-pretinho'],['Mestres e mestras da Jurema','#mestres-da-jurema'],['Jurema Sagrada','#tradicao-jurema-sagrada']],
arte:'M26 50Q60 66 94 50M40 54L45 26Q60 34 75 26L80 54M42 44Q60 52 78 44M58 94V72Q58 64 66 64Q74 64 74 72',
abre:'Ele recebe um chapéu e uma bengala e fica de pé para trabalhar. Logo outro Zé chega, e os dois começam a se desafiar cantando.',
partes:[
['Uma mesa de Jurema',['ufpb66','ufpe58'],'A cena foi vista pelo pesquisador Luís Felipe Cardoso Mont’Mor, entre juremeiros da região de Alhandra, na Paraíba. Muita gente fez pedidos a Zé Pilintra naquele dia.','Na Jurema, ele é mestre, o espírito de alguém que viveu na terra e volta para ajudar. Juremeiros ouvidos em outra pesquisa, em Pernambuco, falam dele como conhecedor das ervas que curam.'],
['De onde ele veio?',['ufpe84','ufpe86','uel115','ufac7'],'Recife, Alagoas, Caruaru, Alhandra. Cada relato dá um lugar. O pesquisador João Gabriel Santos comparou vários estudos e encontrou um ponto em comum: Zé Pilintra é nordestino, mesmo nas histórias em que vai morar no Rio de Janeiro.','A morte também muda. Há pontos em que Maria Navalha, sua companheira, o mata. Num terreiro de Foz do Iguaçu, no Paraná, a própria entidade contou outra história: era formado em direito e morreu ao cair de uma escada.','Um artigo da Universidade Federal do Acre ajuda a entender. Vários espíritos podem se apresentar com esse nome, cada um com a lembrança de sua vida. Uma história diferente não torna a outra falsa.'],
['O terno branco e o chapéu de couro',['uel76','ufac7'],'Terno branco, gravata vermelha e chapéu formam a imagem mais conhecida, a do malandro da Lapa. Mas um filho de santo ouvido em Foz do Iguaçu lembra de outro Zé Pilintra, visto em Santa Catarina. Esse vinha do sertão, com roupa de couro e chapéu de boiadeiro.','Na Umbanda, ele pode vir entre os malandros, os Exus ou os pretos-velhos. Depende da casa.'],
['O malandro que fala em caridade',['uel92','uel98','uel113'],'No terreiro de Foz do Iguaçu, ele brinca, dá conselhos e ajuda a dirigir a casa. Uma filha de santo conta que o que a convenceu foi a seriedade: ele avisou que não estava ali para tirar dinheiro de ninguém.','A cerveja e o cigarro fazem parte do rito naquela casa. O próprio Zé Pilintra critica o exagero e usa a vida que levou como exemplo do que não fazer.'],
['Ele ainda vem?',['ufpe83','ufpb78'],'Alguns juremeiros dizem que o primeiro Zé Pilintra já evoluiu e não volta mais. Em outras casas, ele continua chegando, conversando e atendendo.','As duas respostas vêm de gente da religião. Para saber qual vale num lugar, pergunte a quem cuida dele.']]},
{nome:'Maria Navalha',id:'maria-navalha',tema:'Malandra',cor:'#ff929a',leia:'malandros',outros:'Dona Maria Navalha Mãe Navalha Malandra',
veja:[['Zé Pilintra','#entidade-ze-pilintra'],['Pombagiras','#entidade-pombagiras']],
arte:'M22 50Q60 66 98 50M38 54L45 28Q60 36 75 28L82 54M42 46Q60 54 78 46M30 90L68 76L74 86L36 100ZM71 81L94 68',
abre:'Ela avisou ao pesquisador que ele podia tentar, mas não conseguiria fotografar o rosto dela. A foto saiu borrada.',
partes:[
['A chegada',['ufrj152'],'Foi numa gira na Lapa, em julho de 2023, feita em homenagem às Marias Navalhas. Quem dirigia a roda a apresentou como parceira de Zé Pilintra.','As mulheres foram chamadas primeiro, de três em três. Um rapaz que já havia recebido Seu Tranca-Ruas teve de esperar fora da roda até todas as convidadas chegarem.'],
['Calça branca e navalha na mão',['ufrj78'],'No santuário da Lapa, a imagem dela usa calça branca, blusa listrada de vermelho e branco e chapéu panamá. A navalha fica na mão direita, cruzada na frente do corpo.','Ali, ela é descrita como mestra na capoeira, alguém que sabia se defender.'],
['Mãe Navalha',['ufrj276'],'O pesquisador a viu muitas vezes pôr homens no seu devido lugar. Viu também outra coisa: pessoas em situação de rua pediam a bênção a ela e a chamavam de Mãe Navalha.','Em terra, ela gosta de conversar com todo mundo. A médium que a recebia era bem mais reservada.'],
['Malandra, pombagira ou mestra?',['ufrj78','ufrj152','ufpe25','ufpe88'],'Depende de quem a recebe. Naquela gira da Lapa, ela foi homenageada entre as pombagiras. No santuário, é a malandra. Em Caruaru, Pernambuco, uma jovem juremeira a tem como mestra.','Essa jovem contou que Maria Navalha apareceu primeiro em sonho. Ela acordava com um pedaço de ponto na cabeça e, noite após noite, tentava juntar o resto.'],
['A imagem que voltou ao altar',['ufrj280','ufrj281','ufrj295'],'Uma das direções do santuário retirou as imagens de Maria Navalha e de Miguel Camisa Preta. O argumento era que o lugar pertencia só a Zé Pilintra. Muita gente protestou, principalmente as mulheres.','As duas imagens voltaram em 7 de setembro de 2024, com festa. Outro grupo trabalha para erguer, ali perto, um santuário dedicado a ela. Até a pesquisa ser concluída, em 2025, ele ainda não tinha sido construído.']]},
{nome:'Zé Pretinho',id:'ze-pretinho',tema:'Mestre e malandro',cor:'#e9dfc4',leia:'malandros',outros:'Seu Zé Pretinho Mestre Zé Pretinho da Estrada',
veja:[['Zé Pilintra','#entidade-ze-pilintra'],['Mestres e mestras da Jurema','#mestres-da-jurema'],['Jurema Sagrada','#tradicao-jurema-sagrada']],
arte:'M26 46Q60 62 94 46M40 50L46 24Q60 32 74 24L80 50M44 34Q60 42 76 34M43 41Q60 49 77 41M32 84H80Q91 84 91 75Q91 67 83 67',
abre:'Ele estendeu a bengala no chão da Lapa e pediu à moça que pisasse nela. Depois, mandou que pulasse.',
partes:[
['A bengala no chão',['ufrj41'],'Eram quatro da manhã de 4 de março de 2023, no Rio de Janeiro. A gira tinha acabado, e quase todos já tinham ido embora. O pesquisador Genilson Leite da Silva descansava na ladeira de Santa Teresa quando viu a cena.','Zé Pretinho explicou à moça que a bengala era como uma encruzilhada. Ao pular, ela deixava para trás o que o passado tinha de ruim. A moça chorava. Quando ele terminou, ela parecia mais calma.'],
['De onde ele veio?',['ufpe60','ufpe113','ufrj154','ufrj182','ufrj188'],'Em Caruaru, Pernambuco, ele contou que nasceu no Cabo de Santo Agostinho, no mesmo estado, e que trabalhou na lavoura por pouco dinheiro. No Rio, o Zé Pretinho da Estrada disse ter nascido no Morro de São Carlos, de onde via as escolas de samba se organizarem. Outro relato da mesma pesquisa diz que ele veio de Minas Gerais.','Não é preciso escolher um só. Os próprios malandros dizem que existem vários Zés Pretinhos. Cada um tem seu jeito e sua história, e as pessoas aprendem a reconhecer o que vem em cada casa.'],
['Um trabalhador chamado de malandro',['ufpe59','ufpe60','ufpe61','ufpe113'],'O pesquisador João Gabriel Santos conversou com ele numa terça-feira à noite, em Caruaru. Zé Pretinho falou da cachaça, do baralho e da capoeira. E fez questão de corrigir a fama: sempre trabalhou. Para ele, o nome de malandro vinha também de ser um homem preto.','Contou ainda como morreu. Ele sabia sumir, e ninguém o achava. Até que uma mulher disse onde ele estava, e o pegaram de surpresa.'],
['O mestre de uma casa de Jurema',['ufpe56','ufpe60','ufpe61','ufpe100','ufpe117'],'Na Jurema, ele é mestre. A dirigente daquele terreiro conta que Zé Pretinho chegou no dia em que ela foi consagrada juremeira, e que foi ele quem lhe ensinou tudo.','Ele também reclama. Certa noite, não gostou de encontrar as unhas dela pintadas de vermelho. Quando soube do recado, ela respondeu que é mulher e que a manicure custa caro.','Ele diz que volta para pagar uma dívida da vida que levou. Sua missão é proteger quem lhe pede ajuda.'],
['Pés descalços na Lapa',['ufrj182','ufrj226','ufrj227'],'Nas giras de rua do Rio, um Zé Pretinho chega de preto e branco, com chapéu branco e pés no chão. Gosta de samba e de pagode, e vive pedindo para cantar. Diz que Zé Pilintra o adotou e lhe ensinou a viver na cidade. Por isso, trabalha para ele.','Uma mulher da Maré contou que o conheceu num momento de desespero. A irmã tinha morrido, e ela cuidava sozinha da mãe, que tem Alzheimer. Saiu de casa à uma da tarde e só achou o terreiro às oito da noite. Ganhou um abraço dele e sentiu que a viagem tinha valido a pena.']]},
{nome:'Malunguinho',id:'malunguinho',tema:'Rei da Jurema e líder de quilombo',cor:'#9adfb1',leia:'ze-pilintra',outros:'Reis Malunguinho Rei Malunguinho Catucá',
veja:[['Mestres e mestras da Jurema','#mestres-da-jurema'],['Jurema Sagrada','#tradicao-jurema-sagrada']],
arte:'M34 56V30L47 42L60 24L73 42L86 30V56ZM60 96V68M60 86Q48 86 44 74Q56 72 60 82M60 86Q72 86 76 74Q64 72 60 82',
abre:'Uma procissão entra na mata, em Pernambuco, e para diante de uma árvore. As pessoas levam frutas e brinquedos para um líder de quilombo do século XIX.',
partes:[
['O quilombo perto do Recife',['tempo7','tempo8','mutiro7','ufcg7'],'O quilombo do Catucá começava quase na saída do Recife e de Olinda. Seguia pelas matas entre os engenhos, na direção de Goiana. Cresceu depois das revoltas de 1817 e 1824, quando os senhores brigavam entre si e ficou mais fácil fugir.','Em janeiro de 1827, o governo se reuniu para combatê-lo. As autoridades temiam que Malunguinho e seu povo atacassem o Recife. A cabeça dele foi posta a prêmio.'],
['Um nome, mais de um homem',['tempo14','usp60','ufcg7'],'Malungo era como se chamavam as pessoas trazidas da África no mesmo navio. Queria dizer companheiro. Daí veio Malunguinho.','O nome pode ter passado de um líder para outro. O último conhecido foi João Batista. A data de sua morte muda: juremeiros que consultaram os documentos lembram 18 de setembro de 1835, mas um artigo do historiador Marcus Carvalho diz 1837.'],
['De líder a Rei da Jurema',['ufpe40','ufpb71','ufpb86','lima4'],'Na Jurema, ele protege as matas e quem vive nelas. Há casas em que a sessão começa cantando para ele. Muitos juremeiros o chamam de rei. Outros dão esse lugar a mestre Carlos.','Ele pode vir como mestre, caboclo ou Exu. Em Alhandra, na Paraíba, Pai Jeová explicou assim: pelo lado direito, Malunguinho é caboclo. Pelo esquerdo, é da encruzilhada.'],
['Quem tira os espinhos do caminho',['ufcg7'],'Os quilombolas fincavam paus pontudos no chão para deter os soldados. Eram os estrepes. Na Jurema, as pessoas pedem a Malunguinho que tire os estrepes do caminho.','Para Marcus Carvalho, a fé guardou ali uma lembrança do quilombo.'],
['A festa na mata',['usp60','usp65','usp92'],'Em 2006, juremeiros e pesquisadores criaram o Kipupa Malunguinho, um encontro em setembro. O primeiro reuniu cerca de 50 pessoas. Depois de 2013, segundo os organizadores, eram umas 5 mil por ano.','Os brinquedos da procissão têm uma explicação possível: em muitos terreiros de Pernambuco, a imagem dele é a de um menino negro. Os próprios organizadores não deram uma resposta única.','Em 2007, uma lei de Pernambuco criou uma semana da cultura afro-pernambucana em torno do dia 18 de setembro, em reconhecimento a Malunguinho.']]}
]
// Capítulos que entram na página dos Malandros, antes dos dois que já estavam nela.
const malandros={outros:'Zé Pretinho Zé da Lapa Miguel Camisa Preta Zé Malandro Malandrinho Camisa Listrada Zé da Navalha Maria do Cais Malandra Maria Quitéria',
veja:[['Zé Pilintra','#entidade-ze-pilintra'],['Maria Navalha','#entidade-maria-navalha'],['Zé Pretinho','#entidade-ze-pretinho'],['Mestres e mestras da Jurema','#mestres-da-jurema']],
partes:[
['Uma noite na Lapa',['ufrj152'],'Era julho de 2023, no Rio de Janeiro. A gira foi montada na rua, perto dos Arcos da Lapa, com os postes cercados por fita. Primeiro vieram as malandras e as pombagiras. Depois, os malandros, um a um. Às quatro da manhã, ainda havia gente à espera de uma consulta.','O pesquisador Genilson Leite da Silva aproveitou a calmaria e perguntou a Zé da Lapa o que o separava de Zé Pelintra. Ele chamou os outros para rir da pergunta.'],
['Quem são eles?',['ufrj154','ufrj170','ufpe15','ufpe83'],'Nas histórias que contam, os malandros viveram da noite, do samba, da capoeira e do jogo. Muitos morreram com violência. Voltam para conversar e atender, cada um com seu nome e sua lembrança.','Em muitas casas de Umbanda, Zé Pilintra é o mais importante entre eles. Na Jurema, alguns desses nomes são recebidos como mestres e mestras.'],
['Três nomes além de Zé Pilintra',['ufrj78','ufrj93','ufrj154','ufrj182','ufpe60','ufpe90'],'Zé Pretinho costuma vestir preto e branco e trabalhar de pés no chão. Diz que Zé Pilintra lhe ensinou a viver no Rio. Sobre a origem dele, há relatos diferentes: no Rio, falam de Minas Gerais e do Morro de São Carlos; em Pernambuco, do Cabo de Santo Agostinho.','Zé da Lapa também conta que foi criado por Zé Pilintra, mas seguiu outro caminho. Prefere observar antes de agir.','Miguel Camisa Preta usa terno preto. Um dirigente conta a história ao contrário: foi Camisa Preta quem acolheu Zé Pilintra, recém-chegado do Recife, e lhe ensinou a malandragem carioca. Na Lapa, o nome dele também é lembrado como o de um capoeirista.','Há muitos outros, como Zé Malandro, Malandrinho, Camisa Listrada, Zé da Navalha e Maria do Cais.'],
['As malandras',['ufpe83','atena4'],'A malandragem também é das mulheres. Maria Navalha é a mais conhecida. Um estudo feito em Pernambuco cita ainda a Malandra Maria Quitéria.','Três pesquisadores ouviram com atenção os pontos cantados para malandras e pombagiras. Encontraram ali histórias de violência contra mulheres, e também a resposta delas. Na gira, quem foi desprezada em vida é recebida com respeito.'],
['O abraço da policial',['ufrj300'],'Cantava-se um ponto sobre a chegada da polícia quando uma viatura desceu a ladeira. Alguns olharam para ela. Outros olharam para o chão.','Uma policial saiu do carro, foi até Maria Navalha e pediu um abraço. As duas trocaram bênçãos, e a festa continuou.','O pesquisador lembra por que a cena o marcou. Pelo Código Penal de 1890, práticas como essas podiam ser caso de polícia.']]}
return {fontes,orixas,pombagiras,linhas,malandros}
})()
if(typeof module!=='undefined')module.exports=Perfis
