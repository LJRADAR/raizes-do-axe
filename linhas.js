// Capítulos somados às linhas da Umbanda e a cinco Exus. Cada um: título, fonte e parágrafos.
// O texto que já estava no guia continua igual: estes capítulos entram no fim de cada página.
const Linhas=(()=>{
const REZENDE='https://www.redalyc.org/journal/770/77055186002/77055186002.pdf#page='
const ROTA='https://seer.ufrgs.br/index.php/debatesdoner/article/download/106250/60097/455648#page='
const DOCES='https://periodicos.ufrn.br/equatorial/article/download/16527/12191/61015#page='
const IMAGENS='https://scielo.pt/pdf/etn/v29n1/0873-6561-etn-29-01-51.pdf#page='
const GENERO='https://journals.usp.br/rieb/article/download/107220/105743/189843#page='
const DEUSES='https://www.redalyc.org/pdf/381/38129105005.pdf#page='
const GUERRA='https://periodicos.ufmg.br/index.php/revistatrespontos/article/download/3279/2060/11532#page='
const CEARA='https://repositorio.ufc.br/ri/bitstream/riufc/7169/1/2009-DIS-JFSILVA.pdf#page='
const TRAVESSIA='https://travessia.emnuvens.com.br/travessia/article/download/790/732/2700#page='
const PAIDEIA='https://www.redalyc.org/pdf/3054/305423783008.pdf#page='
const CIGANO='https://periodicos.ufmg.br/index.php/memorandum/article/download/26330/29089/114932#page='
const QUARTINHO='https://repositorio.ufmg.br/bitstream/1843/BUOS-AU2N3R/1/versao_definitiva_dissertacao_giovanna_silva.pdf#page='
const JUREMA='https://repositorio.ufpb.br/jspui/bitstream/123456789/12208/1/Arquivototal.pdf#page='
const COSMO='https://seer.ufrgs.br/index.php/debatesdoner/article/download/101375/58023#page='
const EGUM='https://repositorio.bc.ufg.br/riserver/api/core/bitstreams/16635795-ed87-47aa-b15a-11d622bf7d56/content#page='

const fontes={
 rezende14:[REZENDE+14,'Afro-Ásia · Lívia Lima Rezende, p. 67'],
 rezende15:[REZENDE+15,'Afro-Ásia · Lívia Lima Rezende, p. 68'],
 rota5:[ROTA+5,'Debates do NER · Miriam Rabelo e Clara Flaksman, p. 149'],
 rota6:[ROTA+6,'Debates do NER · Miriam Rabelo e Clara Flaksman, p. 150'],
 rota9:[ROTA+9,'Debates do NER · Miriam Rabelo e Clara Flaksman, p. 153'],
 rota10:[ROTA+10,'Debates do NER · Miriam Rabelo e Clara Flaksman, p. 154'],
 rota14:[ROTA+14,'Debates do NER · Miriam Rabelo e Clara Flaksman, p. 158'],
 doces6:[DOCES+6,'Equatorial · Morena Freitas, as coisas de cada Criança'],
 doces8:[DOCES+8,'Equatorial · Morena Freitas, a consulta e o presente'],
 doces10:[DOCES+10,'Equatorial · Morena Freitas, a preparação da festa'],
 imagens12:[IMAGENS+12,'Etnográfica · Morena Freitas, p. 62'],
 imagens21:[IMAGENS+21,'Etnográfica · Morena Freitas, p. 71'],
 genero8:[GENERO+8,'Revista do IEB · Mariana Leal de Barros e José Francisco Bairrão, a força das Pombagiras'],
 genero11:[GENERO+11,'Revista do IEB · Mariana Leal de Barros e José Francisco Bairrão, p. 136'],
 genero16:[GENERO+16,'Revista do IEB · Mariana Leal de Barros e José Francisco Bairrão, p. 141'],
 deuses20:[DEUSES+20,'Estudos Feministas · Mariana Leal de Barros, p. 527'],
 deuses21:[DEUSES+21,'Estudos Feministas · Mariana Leal de Barros, p. 528'],
 guerra8:[GUERRA+8,'Três Pontos UFMG · Fernando Guerra, p. 88'],
 guerra9:[GUERRA+9,'Três Pontos UFMG · Fernando Guerra, p. 89'],
 guerra10:[GUERRA+10,'Três Pontos UFMG · Fernando Guerra, p. 90'],
 ceara57:[CEARA+57,'UFC · Jandson Ferreira da Silva, p. 56'],
 ceara72:[CEARA+72,'UFC · Jandson Ferreira da Silva, p. 71'],
 ceara111:[CEARA+111,'UFC · Jandson Ferreira da Silva, p. 110'],
 ceara113:[CEARA+113,'UFC · Jandson Ferreira da Silva, p. 112'],
 travessia5:[TRAVESSIA+5,'Travessia · André Ricardo de Souza, o templo de Santana'],
 travessia6:[TRAVESSIA+6,'Travessia · André Ricardo de Souza, o terreiro de Vila Nova Cachoeirinha'],
 paideia6:[PAIDEIA+6,'Paidéia · Alice Macedo e José Francisco Bairrão, p. 211'],
 paideia7:[PAIDEIA+7,'Paidéia · Alice Macedo e José Francisco Bairrão, p. 212'],
 cigano10:[CIGANO+10,'Memorandum · Alice Macedo e José Francisco Bairrão, a chegada da linha'],
 cigano13:[CIGANO+13,'Memorandum · Alice Macedo e José Francisco Bairrão, a fala sobre o sorriso'],
 cigano14:[CIGANO+14,'Memorandum · Alice Macedo e José Francisco Bairrão, a história de Lola'],
 cigano5:[CIGANO+5,'Memorandum · Alice Macedo e José Francisco Bairrão, os povos ciganos no Brasil'],
 quartinho44:[QUARTINHO+44,'UFMG · Giovanna Silva, o tempo do quartinho'],
 jurema131:[JUREMA+131,'UFPB · Os Exus saudados numa Jurema de chão'],
 cosmo11:[COSMO+11,'Debates do NER · Jean Favaro e Hieda Corona, p. 105'],
 egum93:[EGUM+93,'Editora UFG · Léo Carrer Nogueira, p. 93'],
 egum102:[EGUM+102,'Editora UFG · Léo Carrer Nogueira, p. 102']
}

const partes={
'pretos-velhos':[
['A avó que reunia a família','rezende14','Em São João del-Rei, Minas Gerais, a pesquisadora Lívia Rezende ouviu pessoas de dois terreiros em 2016. Mãe Celina, da Casa do Tesouro, lembrou a avó de antigamente, aquela que tinha a palavra final na casa.','A família se juntava em volta dela para ouvir um conselho. Para Mãe Celina, essa figura se perdeu, e muita gente a procura de novo quando vai conversar com um Preto-Velho.'],
['Esperar também é agir','rezende14','Zilvan, filho da mesma casa, escuta nos conselhos dos Pretos-Velhos uma coisa que se repete: a espera. Para ele, não é desistência. É aguardar a hora certa de agir, e ele chama isso de resistência.','A pesquisadora notou que nenhum dos entrevistados confundiu a calma dessas entidades com submissão à escravidão.'],
['O que o corpo curvado conta','rezende15','O médium se curva, e cada pessoa lê esse gesto de um jeito. Há quem veja nele o peso da idade e da experiência.','Mãe Leila, da Tenda Pai José do Congo, vê a marca do castigo no tronco. Vê também defesa: quem se encolhe está se protegendo. Ela lembra um Preto-Velho da casa, Pai Benedito do Engenho, que se apresentava como cego.']],
'caboclos':[
['Três dias na mata','rota6','Paulo tinha 17 anos quando o caboclo Gentio o pegou pela primeira vez. Ele conta que atravessou a água e ficou três dias perdido na mata, no interior da Bahia. Foi um rezador, procurado pela mãe, quem chamou o rapaz de volta.','O recado do caboclo era que a sina dele seria trabalhar ajudando o povo. Outro caboclo, Sultão das Matas, indicou quem podia cuidar dele: dona Maria, mãe de santo em Irará, que também era vereadora e diretora de escola.'],
['Mata Virgem passa na frente','rota9','Em Santo Amaro, Toinho atendia com um Exu. Um dia, quando chegou alguém para a consulta, quem veio foi o caboclo Mata Virgem. Pelo relato dele, a casa nunca mais foi a mesma.','Toinho vendia café no mercado. O caboclo mandou que ele parasse, descansasse e abrisse a casa, com atabaque. Dezessete anos depois, ele ainda contava essa história às pesquisadoras.'],
['Caboclo também tem avô','rota10','Nesse grupo de terreiros, um caboclo pode batizar outro. Rei de Congo batizou Rei das Estrelas, e os dois viraram avô e pai de Mata Virgem.','Há outro parentesco na história. Mata Virgem contou que já havia trabalhado com uma tia-avó de Toinho, morta fazia 35 anos. Ele se apresenta como índio tupinambá. É a memória daquela casa, e não um retrato do povo Tupinambá de hoje.']],
'eres':[
['Cada Criança tem suas coisas','doces6','Faltavam quase duas horas para a sessão, num centro da Vila Kosmos, no Rio de Janeiro. No chão, sobre um pano vermelho, a médium já arrumava os carrinhos de Joãozinho da Cachoeira, todos vermelhos, ao lado de uma imagem de São Jorge.','A pesquisadora Morena Freitas viu que cada Criança tem seu canto, suas cores e seus gostos. Quem leva um presente precisa saber de que ela gosta.'],
['O doce que vai para casa','doces8','Na consulta, um suspiro pode deslizar pelo corpo da pessoa. Nessa casa, o gesto é uma limpeza, para afastar tristeza e trazer alegria. O conselho vem junto com a brincadeira.','Muitas vezes a pessoa sai com uma fruta ou um doce na mão. Assim, a conversa continua depois que a gira acaba. E quem teve um pedido atendido costuma voltar com um presente para agradecer.'],
['A festa começa na cozinha','doces10','As festas lembram datas como 27 de setembro, dia de Cosme e Damião no calendário da casa. Antes dela, há bolas para encher, flores para arranjar e bandejas para montar. O caruru é a única comida salgada da mesa.','Em 2016, a pesquisadora ajudou a arrumar os doces. Cláudia, que cuidava disso com a filha, testava a combinação das cores com toda a paciência, uma bandeja de cada vez.'],
['De onde vem a imagem do altar',['imagens12','imagens21'],'Em Mesquita, na Baixada Fluminense, uma pequena fábrica faz imagens de gesso. O gesso entra líquido no molde, seca, é lixado e recebe a tinta. Por último, o pincel desenha olhos, boca e roupa.','Ângela, evangélica, pintava imagens ali e dizia que era apenas gesso. No centro, a pesquisadora ouviu algo parecido: antes dos ritos da casa, a imagem ainda não tem força. É o cuidado das pessoas que a torna sagrada.']],
'pombagiras':[
['Não é só assunto de amor','genero8','Muita gente procura uma Pombagira para falar de amor. Maria Padilha, na voz da médium Meire, de Jardinópolis, respondeu à pesquisa que cuida de todo tipo de problema, como qualquer Exu.','Cláudia, mãe de santo em Peruíbe, no litoral de São Paulo, fala em segurança e vontade de ir à luta: trabalhar, ganhar o próprio dinheiro e não depender de ninguém.'],
['Advogadas das mulheres','genero11','Foi assim que uma mãe de santo definiu as Pombagiras para os pesquisadores. Elas defendem a mulher de quem não a valoriza, de um emprego que a prejudica e até dela mesma, quando sabota a própria vida.','As médiuns contam que pensam nelas antes de uma entrevista de emprego ou de falar em público. E há muitos jeitos de ser Pombagira. Algumas têm porte de rainha. Outras amarram a saia com um nó, porque preferem calça.'],
['Mãezona','genero16','Uma médium chamou sua Pombagira de mãezona. A entidade contou que já tinha sido mãe dela em outra vida e que voltou para continuar cuidando.','A maternidade aparece em outros relatos do estudo. Para mãe Cláudia, pouca gente sabe dessa ligação. São falas de fé, e cuidar da saúde continua sendo assunto também para profissionais de saúde.'],
['De onde vem o nome',['deuses20','deuses21'],'A explicação mais repetida parte de bombogira, nome ligado a Exu em candomblés de nação Congo. Com o uso, teria virado pombogira e depois pombagira.','Mariana Leal de Barros acha o caminho possível, mas observa que ele explica pouco. Por que justamente uma pomba, e por que uma gira? A pergunta segue aberta. A mudança mostra a criação de quem fala e de quem canta.']],
'boiadeiros':[
['O laço que ninguém vê','guerra8','Sepetiba, zona oeste do Rio de Janeiro. Um dos médiuns mais antigos da Tenda Cabocla Jurema da Mata Virgem sacode a roupa, como quem tira a poeira da estrada. Enrola a barra da calça, dá um grito e gira no ar um laço imaginário.','Só então alguém lhe entrega uma corda de verdade. O pesquisador Fernando Guerra acompanhou a cena e a descreveu num estudo de 2014.'],
['A boiada que ele leva embora','guerra9','Pai Joaquim explicou o gesto. O vaqueiro transporta o gado. Na Umbanda, o Boiadeiro transporta o que é ruim: limpa o terreiro, amarra e leva para fora.','Nessa casa, a passagem é rápida. Os Boiadeiros chegam, fazem a limpeza e vão embora, sem dar passe nem conselho.'],
['Comida de estrada','guerra10','Charque, farinha, jatobá, pequi. Pai Joaquim lembra que isso era o que o boiadeiro comia no transporte do gado, longe de casa.','O autor associa o jeito sério da entidade a essa vida solitária no sertão. Cada casa, porém, conhece seus Boiadeiros a seu modo, como mostra o próximo capítulo.'],
['Na Bahia, ele é o conselheiro',['rota5','rota14'],'No terreiro de Paulo, em Sapeaçu, Boiadeiro tem uma casinha só dele, com uma imagem de gibão e chapéu de couro. Em outra casa baiana do mesmo estudo, ele é conhecido no bairro como curador, e as pessoas vão contar a ele seus problemas.','Lá ele aconselha. Em Sepetiba, passa sem conversar. As duas coisas são verdade, cada uma na sua casa.']],
'marinheiros':[
['Sibamba chega ao terreiro','ceara72','No terreiro de dona Valkíria, em Fortaleza, uma entidade se despede e outra chega. O ajudante tira dos ombros dela a faixa do índio Tapinaré e lhe entrega um chapéu de marinheiro. É o marujo Sibamba.','Depois do canto de chegada, todos fazem silêncio para ouvir o recado. Ele costuma derramar um pouco da própria bebida na palma da mão de alguém. Naquela casa, o gesto é um presente.'],
['Um lugar no altar','ceara57','No altar da mesma casa, a imagem de Sibamba fica no patamar do meio, perto de Iemanjá. Ali ele é o chefe da Linha do Mar.','Dividem esse espaço Oxum, Xangô e Seu Nêgo Gérson, guia da mãe de santo. Olhar onde cada imagem está também conta como a casa se organiza.'],
['Quem mora na Linha do Mar',['ceara111','ceara113'],'Em Fortaleza, a grande festa de Iemanjá acontece na praia, em 15 de agosto. A Linha do Mar reúne quem vive dessas águas, do pescador ao marinheiro aventureiro. Há também encantados que moram no fundo.','O mesmo estudo encontra os marinheiros em outro grupo, a Linha de Mestre, com os boiadeiros. Um nome pode caber em mais de um lugar.']],
'baianos':[
['O coco e o coqueiro','paideia6','Uma pesquisa em terreiros de São Paulo perguntou a Baiana Teresa, pela voz da médium, o que é ser baiana. Ela respondeu falando de coqueiro. Ele até cresce em qualquer lugar, mas não dá o mesmo coco.','É um jeito de falar de raiz. Zé do Coco, outro guia ouvido, também diz que seu fundamento está no coco. Por fora a casca é dura. Por dentro há água doce e alimento.'],
['O benzedor e o valente','paideia7','Os pesquisadores encontraram dois jeitos de ser Baiano. Um é manso, conta sua história devagar e lembra um benzedor. O outro é brigão e desconfiado, como um jagunço.','Os dois se misturam, às vezes na mesma entidade. Por isso o estudo evita uma imagem única. Há terreiros em que a linha acolhe gente de todo o Nordeste, e não só da Bahia.'],
['Dois terreiros, dois Baianos',['travessia5','travessia6'],'André Ricardo de Souza visitou duas casas da zona norte de São Paulo. Em Santana, numa avenida de comércio, os Baianos tomavam guaraná, falavam baixo e ouviam cada pessoa por muito tempo.','Em Vila Nova Cachoeirinha, chegavam gargalhando, contavam piada e iam direto ao ponto. Uma frequentadora gostava justamente disso. O nome era o mesmo, e cada bairro tinha o seu Baiano.']],
'ciganos':[
['A última linha a chegar','cigano10','Num terreiro de Jardinópolis, no interior de São Paulo, com mais de 60 anos de história, a linha dos Ciganos foi a última a aparecer. Quando a pesquisa foi feita, isso tinha uns quinze anos.','A festa é farta e colorida. Dona Jandira, do terreiro de Pai Benedito, resume: é bonita e dá muito trabalho. Não dá para fazer toda semana.'],
['O valor de um sorriso','cigano13','Uma das ciganas ouvidas pela pesquisa, pela voz da médium, voltou várias vezes ao mesmo assunto: o sorriso. Para ela, ninguém deve negar um sorriso a outra pessoa, porque diante dele qualquer um se desarma.','Festejar, comer bem e dançar fazem parte dessa mesma lição. É uma forma de dar valor à vida.'],
['Por que ela prefere Lola','cigano14','O nome dela é Dolores. Como ele lembra a palavra dor, a cigana prefere ser chamada de Lola, o apelido que ganhou dos pais e dos irmãos. Eram treze.','Lola conta que foi prometida em casamento antes de nascer. Na gira, as pessoas a procuram para ouvir conselhos, e o amor é um assunto frequente.'],
['Um povo de verdade','cigano5','Fora do terreiro, os povos ciganos são comunidades vivas. Os primeiros chegaram ao Brasil no século XVI, mandados à força de Portugal. Em 2006, o governo federal os reconheceu como comunidade tradicional.','As histórias das entidades falam da fé de quem as recebe. Não servem para dizer como vive, casa ou trabalha uma pessoa cigana.']],
'exu-marabo':[
['O nome em outras casas',['quartinho44','jurema131'],'Num terreiro de Belo Horizonte, José lembra o tempo em que a família atendia num quarto tão pequeno que as pessoas esperavam do lado de fora. Entre os Exus daquela época estava seu Marabô.','Na Paraíba, o nome aparece numa Jurema de chão, em que todos se sentam em círculo. Antes dos mestres, a casa saúda os Exus, e Marabô é um deles. O mesmo nome atravessa a Quimbanda, a Umbanda e a Jurema.']],
'exu-caveira':[
['Quem ajuda na passagem',['cosmo11','egum93'],'Um estudo de 2020 descreve a linha dos Caveiras, que trabalha na calunga, o cemitério. Exu Caveira está nela, ao lado de Tatá Caveira e João Caveira. A imagem do esqueleto lembra a morte do corpo.','Na explicação dessa comunidade, eles encaminham a alma de quem acabou de morrer. O nome já era conhecido no Rio de Janeiro em 1964, quando Edison Carneiro o registrou como protetor dos cemitérios.']],
'exu-capa-preta':[
['No tempo do quartinho','quartinho44','Num terreiro de Belo Horizonte, a memória de Capa Preta está ligada a um cômodo apertado. Era o quartinho, onde o pai de José recebia quem precisava de ajuda. Seu Capa Preta era um dos Exus que vinham ali.','Nesse quarto havia dois altares. Um tinha imagens de santos. No outro ficavam Exus, Pretos-Velhos e Caboclos. Muitas das pessoas daquele tempo já morreram, e é José quem guarda a lembrança.']],
'exu-meia-noite':[
['Um nome antigo nas listas',['egum102','cosmo11'],'Exu da Meia-Noite já aparecia na lista que o pesquisador Waldemar Valente fez a partir de terreiros do Recife, no século XX. Estava ao lado de Veludo, Mangueira e Tranca-Ruas.','Um estudo mais recente o coloca na linha dos Caveiras, com os Exus que cuidam da passagem dos mortos. Outras casas podem organizar essas linhas de outro jeito.']],
'exu-mangueira':[
['Do Recife a Belo Horizonte',['egum102','jurema131','quartinho44'],'O nome de Exu Mangueira está em registros de lugares distantes. Ele aparece na lista de Waldemar Valente, feita a partir de terreiros do Recife, e numa Jurema de chão visitada na Paraíba.','Em Belo Horizonte, seu Mangueira era um dos Exus que vinham ao quartinho da família de José. Três lugares, três modos de cultuar e um nome que continuou sendo chamado.']]
}
return {fontes,partes}
})()
if(typeof module!=='undefined')module.exports=Linhas
