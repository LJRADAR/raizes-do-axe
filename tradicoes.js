// Páginas das tradições e das nações do Candomblé. O index.html lê este arquivo.
// Cada parte é [título, [chaves das fontes], ...parágrafos]. A página no link é a do PDF.
const Tradicoes=(()=>{
const PRANDI='https://reginaldoprandi.fflch.usp.br/sites/reginaldoprandi.fflch.usp.br/files/inline-files/Deuses_africanos_no_Brasil_0.pdf#page='
const VODUNS='https://www.reginaldoprandi.fflch.usp.br/sites/reginaldoprandi.fflch.usp.br/files/inline-files/Nas_pegadas_dos_voduns.pdf#page='
const MAFRO='https://mafro.ceao.ufba.br/sites/mafro.ceao.ufba.br/files/material_do_professor_-_afro-brasileiro.pdf#page='
const MINA='https://web.archive.org/web/20261208155128/http://www.gpmina.ufma.br/wp-content/uploads/2017/04/LP-CFA.pdf#page='
const ORO='https://seer.ufrgs.br/index.php/debatesdoner/article/download/5244/2975/16679#page='
const ADAO='https://periodicos.unb.br/index.php/ciga/article/download/33654/30041#page='
const QUEBRA='https://www.redalyc.org/pdf/3723/372339165004.pdf#page='
const CALIA='https://periodicos.unb.br/index.php/revistacalundu/article/download/54033/42113/204301#page='
const REGIS='https://periodicos.unb.br/index.php/revistacalundu/article/download/54533/42088/203890#page='
const ENIGMA='https://revistas.usp.br/ra/article/download/186652/173571/500520#page='
const TERECO='https://web.archive.org/web/20240720003519/https://www.gpmina.ufma.br/wp-content/uploads/2017/03/Encantaria-de-Barba-Soeira.pdf#page='
const BABASSUE='https://www.repositorio.ufpa.br/bitstream/2011/17250/1/Dissertacao_DivinaSantaBarbara.pdf#page='
const CURA='https://www.redalyc.org/pdf/4056/405641281003.pdf#page='
const JUREMACG='https://bdtd.ufcg.edu.br/bitstream/riufcg/34589/1/A%20JUREMA%20SAGRADA%20-%20I%20SEMIN%c3%81RIO%20NACIONAL%20FONTES%20HIST%c3%93RICAS%20GT%2016%202009.pdf#page='
const ACAIS='https://conferencias.ufsc.br/index.php/enancib/2019/paper/download/1095/711#page='
const CATIMBO='https://periodicos.uem.br/ojs/index.php/Dialogos/article/download/59771/751375153291#page='
const CABOCLO='https://reginaldoprandi.fflch.usp.br/sites/reginaldoprandi.fflch.usp.br/files/inline-files/Candomble_de_caboclo_em_%20Sao_Paulo.pdf#page='
const ROTA='https://seer.ufrgs.br/index.php/debatesdoner/article/download/106250/60097/455648#page='
const OMOLOCO='https://periodicos.ufpb.br/index.php/religare/article/download/59595/35066/176622#page='
const VOTO='https://periodicos.uem.br/ojs/index.php/RbhrAnpuh/article/download/65915/751375155769#page='
const CABULA='https://periodicos.unb.br/index.php/revistacalundu/article/download/7634/6303#page='
const OLIVEIRA='https://periodicos.ufs.br/Ambivalencias/article/download/5539/4553/15563#page='
const JONGUEIROS='https://mapa.cultura.es.gov.br/files/agent/3360/tese_10298_disserta%C3%A7%C3%A3o_-_quilombolas_e_jongueiros_-_uma_etnografia_nas_comunidades_de_linharinho_e_porto_grande_-_concei%C3%A7%C3%A3o_da_barra_-_es20170113-115335.pdf#page='
const ZELAR='https://repositorio.ufes.br/server/api/core/bitstreams/b92fe8e3-a6a3-48eb-8e6c-d0f6fbdeeba4/content#page='
const VERT='https://revistas.ufpr.br/relegens/article/download/31041/20751#page='
const WEBER='https://ojs.sites.ufsc.br/index.php/sceh/article/download/461/192#page='
const NUMEN='https://periodicos.ufjf.br/index.php/numen/article/download/48516/29305/220186#page='
const BOTAO='https://repositorio.unesp.br/server/api/core/bitstreams/4f66e510-fdbf-4ce1-a2a0-51fa66985809/content#page='
const LIMA='https://fundaj.emnuvens.com.br/CAD/article/download/1338/1058/1402#page='
const ASSUNCAO='https://cajapio.ufma.br/index.php/rpcsoc/article/download/2873/2692/14772#page='
const TOURO='https://rlec.pt/index.php/rlec/article/download/1726/1712/1860#page='

const AHLERT='https://www.redalyc.org/pdf/3723/372346340003.pdf#page='
const MORADA='https://periodicos.unb.br/index.php/anuarioantropologico/article/download/54506/40421/187806#page='
const PUREZA='https://periodicos.sbu.unicamp.br/ojs/index.php/csr/article/download/8669436/28738/124630#page='

const fontes={
 ahlert4:[AHLERT+4,'Etnográfica · Martina Ahlert, p. 276'],
 ahlert8:[AHLERT+8,'Etnográfica · Martina Ahlert, p. 280'],
 morada10:[MORADA+10,'Anuário Antropológico · Martina Ahlert e outros, p. 179'],
 pureza4:[PUREZA+4,'Ciências Sociais e Religião · Mundicarmo Ferretti, p. 78'],
 pureza5:[PUREZA+5,'Ciências Sociais e Religião · Mundicarmo Ferretti, p. 79'],
 prandi3:[PRANDI+3,'USP · Reginaldo Prandi, Deuses africanos no Brasil, p. 3'],
 prandi6:[PRANDI+6,'USP · Reginaldo Prandi, Deuses africanos no Brasil, p. 6'],
 prandi7:[PRANDI+7,'USP · Reginaldo Prandi, Deuses africanos no Brasil, p. 7'],
 prandi8:[PRANDI+8,'USP · Reginaldo Prandi, Deuses africanos no Brasil, p. 8'],
 prandi35:[PRANDI+35,'USP · Reginaldo Prandi, tabela de nomes dos orixás'],
 voduns3:[VODUNS+3,'USP · Reginaldo Prandi, Nas pegadas dos voduns, p. 3'],
 voduns4:[VODUNS+4,'USP · Reginaldo Prandi, Nas pegadas dos voduns, p. 4'],
 voduns5:[VODUNS+5,'USP · Reginaldo Prandi, Nas pegadas dos voduns, p. 5'],
 mafro9:[MAFRO+9,'MAFRO UFBA · Material do professor, a perseguição'],
 mafro10:[MAFRO+10,'MAFRO UFBA · Material do professor, os povos'],
 mafro11:[MAFRO+11,'MAFRO UFBA · Material do professor, a palavra nação'],
 mafro12:[MAFRO+12,'MAFRO UFBA · Material do professor, a diversidade do Candomblé'],
 casabranca:['https://scielo.br/pdf/vb/v10n1/v10n1a08.pdf#page=1','Vibrant · Fotos e registro da Casa Branca no Iphan'],
 umb4:['https://trilhasdahistoria.ufms.br/index.php/RevTH/article/view/511/352#page=4','UFMS · Saulo Conde Fernandes, o mito e a macumba'],
 isaia2:['https://periodicos.uem.br/ojs/index.php/RbhrAnpuh/article/download/26580/16655#page=2','UEM · Artur Cesar Isaia, a data nacional'],
 isaia3:['https://periodicos.uem.br/ojs/index.php/RbhrAnpuh/article/download/26580/16655#page=3','UEM · Artur Cesar Isaia, a narrativa de 1908'],
 bahia2:['https://periodicos.ufes.br/agora/article/download/48108/36221/189642#page=2','UFES · Joana Bahia e outros, o congresso de 1941'],
 mdh:['https://www.gov.br/mdh/pt-br/navegue-por-temas/memoria-e-verdade-da-escravidao/acao/lugares-de-memoria/casa-das-minas-kwerebentan-to-zomadonu','Ministério dos Direitos Humanos · Casa das Minas'],
 mina2:[MINA+2,'UFMA · Mundicarmo Ferretti, Tambor de Mina'],
 mina4:[MINA+4,'UFMA · Mundicarmo Ferretti, a ordem dos cantos'],
 ibge22:['https://agenciagov.ebc.com.br/noticias/202506/censo-2022-catolicos-seguem-em-queda-evangelicos-e-sem-religiao-crescem-no-pais','Agência Gov, com dados do IBGE · Religiões no Censo 2022'],
 oro3:[ORO+3,'UFRGS · Ari Pedro Oro, p. 11'],
 oro4:[ORO+4,'UFRGS · Ari Pedro Oro, p. 12'],
 oro5:[ORO+5,'UFRGS · Ari Pedro Oro, p. 13'],
 oro6:[ORO+6,'UFRGS · Ari Pedro Oro, p. 14'],
 oro9:[ORO+9,'UFRGS · Ari Pedro Oro, p. 17'],
 adao3:[ADAO+3,'UnB · Bruno Maia Halley, Pai Adão'],
 adao5:[ADAO+5,'UnB · Bruno Maia Halley, formas de resistir'],
 adao6:[ADAO+6,'UnB · Bruno Maia Halley, Tia Inês'],
 quebra3:[QUEBRA+3,'Etnográfica · Ulisses Neves Rafael, o xangô rezado baixo'],
 quebra4:[QUEBRA+4,'Etnográfica · Ulisses Neves Rafael, a invasão dos terreiros'],
 quebra16:[QUEBRA+16,'Etnográfica · Ulisses Neves Rafael, a casa de Tia Marcelina'],
 perdao3:['https://www.redalyc.org/journal/2433/243364810012/243364810012.pdf#page=3','Revista del CESLA · Ulisses Neves Rafael, o centenário'],
 calia1:[CALIA+1,'UnB · Ararê Calia, A Quimbanda como fundamento, p. 1 e 5'],
 calia2:[CALIA+2,'UnB · Ararê Calia, p. 2, 8, 11, 12 e 15'],
 regis1:[REGIS+1,'UnB · Eduardo Regis e Sônia Lages, a Quimbanda afro-gaúcha, p. 1 e 2'],
 regis2:[REGIS+2,'UnB · Eduardo Regis e Sônia Lages, p. 2'],
 enigma2:[ENIGMA+2,'USP · Emerson Giumbelli e Leonardo Almeida, O enigma da quimbanda, p. 2, 6 e 8'],
 enigma7:[ENIGMA+7,'USP · Emerson Giumbelli e Leonardo Almeida, p. 7 e 8'],
 numen15:['https://periodicos.ufjf.br/index.php/numen/article/download/48516/29305/220186#page=15','UFJF · João Victor Martins Toledo Guidotti, estudo sobre um templo, p. 15'],
 uff3:['https://www.periodicos.uff.br/sededeler/article/download/68755/40600/254030#page=3','Sede de Ler · Entre palavras e pontos'],
 terec16:[TERECO+16,'UFMA · Mundicarmo Ferretti, p. 16 e 168'],
 terec18:[TERECO+18,'UFMA · Mundicarmo Ferretti, Encantaria de Barba Soeira, p. 18, 57, 78 e 166'],
 terec59:[TERECO+59,'UFMA · Mundicarmo Ferretti, p. 59 e 63 a 66'],
 terec61:[TERECO+61,'UFMA · Mundicarmo Ferretti, p. 61, 119 e 145'],
 terec105:[TERECO+105,'UFMA · Mundicarmo Ferretti, p. 105, 147, 148 e 167'],
 babas54:[BABASSUE+54,'UFPA · Juliana dos Santos Carvalho, p. 54 e 56'],
 babas55:[BABASSUE+55,'UFPA · Juliana dos Santos Carvalho, Minha divina Santa Bárbara, p. 55 a 57'],
 babas56:[BABASSUE+56,'UFPA · Juliana dos Santos Carvalho, p. 56, 69 e 70'],
 babas57:[BABASSUE+57,'UFPA · Juliana dos Santos Carvalho, p. 10, 57 e 58'],
 babas136:[BABASSUE+136,'UFPA · Juliana dos Santos Carvalho, p. 136 a 138'],
 cura4:[CURA+4,'USP · Mundicarmo Ferretti, Brinquedo de Cura em terreiro de Mina, p. 4 a 6'],
 cura7:[CURA+7,'USP · Mundicarmo Ferretti, Brinquedo de Cura, p. 7'],
 cura8:[CURA+8,'USP · Mundicarmo Ferretti, Brinquedo de Cura, p. 8, 11 e 12'],
 cura9:[CURA+9,'USP · Mundicarmo Ferretti, Brinquedo de Cura, p. 9 e 10'],
 maues:['https://www.scielo.br/j/ea/a/WNMqZ8vbRk3khRh5nRsTtQz/?lang=pt','Estudos Avançados · Raymundo Heraldo Maués, a religião do caboclo amazônico'],
 jurema1:['https://www.ea.fflch.usp.br/sites/ea.fflch.usp.br/files/inline-files/Jurema.pdf#page=1','USP · Marcus Vinícius Barreto, Jurema, p. 1'],
 jurema5:['https://www.redalyc.org/pdf/770/77026210008.pdf#page=5','Afro-Ásia · Michelle Rodrigues e Roberta Campos, Caminhos da visibilidade, p. 5 e 6'],
 juremacg5:[JUREMACG+5,'UFCG · Luiz Francisco da Silva Junior, A Jurema Sagrada, p. 5 e 6'],
 juremacg8:[JUREMACG+8,'UFCG · Luiz Francisco da Silva Junior, p. 8'],
 acais3:[ACAIS+3,'ENANCIB · Almeida e Azevedo Netto, a memória da Jurema em Alhandra, p. 3 a 5'],
 acais11:[ACAIS+11,'ENANCIB · Almeida e Azevedo Netto, p. 5, 11 e 12'],
 leijurema:['https://sapl.al.pb.leg.br/media/sapl/public/normajuridica/2025/17810/lei_13.760.pdf','Assembleia Legislativa da Paraíba · Lei nº 13.760, de 2025'],
 pljurema4:['https://sapl.al.pb.leg.br/media/sapl/public/materialegislativa/2025/130467/pl_jurema_sagrada_1.pdf#page=4','Assembleia Legislativa da Paraíba · projeto de lei da Jurema, p. 4'],
 catimbo3:[CATIMBO+3,'UEM · Marcos Diniz Silva e Artur Cesar Isaia, Do Catimbó, p. 3'],
 catimbo4:[CATIMBO+4,'UEM · Marcos Diniz Silva e Artur Cesar Isaia, p. 4 a 6, 8 e 9'],
 catimbo10:[CATIMBO+10,'UEM · Marcos Diniz Silva e Artur Cesar Isaia, p. 10 e 12 a 14'],
 recife3:['https://abpn.emnuvens.com.br/site/article/download/675/659/1468#page=3','ABPN · José Bento Rosa da Silva, O paraíso do catimbó, p. 3, 4 e 10 a 12'],
 caboclo1:[CABOCLO+1,'USP · Prandi, Vallado e Souza, Candomblé de caboclo em São Paulo, p. 1'],
 caboclo2:[CABOCLO+2,'USP · Prandi, Vallado e Souza, p. 2 e 3'],
 caboclo3:[CABOCLO+3,'USP · Prandi, Vallado e Souza, p. 3 e 4'],
 caboclo5:[CABOCLO+5,'USP · Prandi, Vallado e Souza, p. 2, 5 e 6'],
 caboclo7:[CABOCLO+7,'USP · Prandi, Vallado e Souza, p. 2, 3, 5 e 7'],
 rota12:[ROTA+12,'UFRGS · Miriam Rabelo e Clara Flaksman, Na rota dos caboclos, p. 8, 12 e 13'],
 rota15:[ROTA+15,'UFRGS · Miriam Rabelo e Clara Flaksman, Na rota dos caboclos, p. 15'],
 umbandas11:['https://revistas.ufpr.br/relegens/article/download/31041/20751#page=11','UFPR · André de Oliveira Pinheiro, Umbandas, p. 11'],
 voto4:[VOTO+4,'UEM · Joana Bahia e Farlen Nogueira, Umbandista vota em umbandista, p. 4'],
 voto16:[VOTO+16,'UEM · Joana Bahia e Farlen Nogueira, Umbandista vota em umbandista, p. 16'],
 omoloco12:[OMOLOCO+12,'UFPB · Joana Bahia e Farlen Nogueira, Você sabe o que é macumba?, p. 12 a 14'],
 omoloco13:[OMOLOCO+13,'UFPB · Joana Bahia e Farlen Nogueira, p. 13, 15 e 16'],
 omoloco17:[OMOLOCO+17,'UFPB · Joana Bahia e Farlen Nogueira, p. 17, 18 e 23'],
 omoloco20:[OMOLOCO+20,'UFPB · Joana Bahia e Farlen Nogueira, p. 20 a 22'],
 cabula2:[CABULA+2,'UnB · Guilherme e Nilo Nogueira, p. 2, 3, 11, 12 e 15 a 17'],
 cabula4:[CABULA+4,'UnB · Guilherme e Nilo Nogueira, a Cabula capixaba, p. 4 a 6'],
 cabula5:[CABULA+5,'UnB · Guilherme e Nilo Nogueira, p. 4, 5, 9, 10, 13 e 15'],
 cabula6:[CABULA+6,'UnB · Guilherme e Nilo Nogueira, p. 6 e 11'],
 oliveira7:[OLIVEIRA+7,'UFS · Osvaldo Martins de Oliveira, Quilombos e demarcadores de identidades, p. 16'],
 jong21:[JONGUEIROS+21,'UFES · Luiz Henrique Rodrigues, Quilombolas e jongueiros, p. 20'],
 jong118:[JONGUEIROS+118,'UFES · Luiz Henrique Rodrigues, Quilombolas e jongueiros, p. 117'],
 zelar52:[ZELAR+52,'UFES · Renata Beatriz Rodrigues da Costa, Um nome a zelar, p. 46'],
 cabula7:[CABULA+7,'UnB · Guilherme e Nilo Nogueira, p. 7 a 9 e 14'],
 vert7:[VERT+7,'UFPR · André de Oliveira Pinheiro, Umbandas, p. 7 a 10'],
 vert8:[VERT+8,'UFPR · André de Oliveira Pinheiro, Umbandas, p. 8'],
 vert10:[VERT+10,'UFPR · André de Oliveira Pinheiro, Umbandas, p. 10'],
 vert11:[VERT+11,'UFPR · André de Oliveira Pinheiro, o nome umbandomblé, p. 11'],
 sessoes5:['https://www.redalyc.org/pdf/7179/717976844001.pdf#page=5','UFSC · Bianca Ferreira Oliveira, um terreiro de Almas e Angola, p. 5'],
 weber2:[WEBER+2,'UFSC · Tiago Linhares Weber, Ritual de Almas e Angola, p. 2 a 4'],
 weber4:[WEBER+4,'UFSC · Tiago Linhares Weber, Ritual de Almas e Angola, p. 4 e 5'],
 esot3:['https://periodicos.uem.br/ojs/index.php/RbhrAnpuh/article/download/36937/19120#page=3','UEM · João Luiz Carneiro e Érica Jorge Carneiro, Umbanda Esotérica, p. 3, 5 e 7'],
 plura9:['https://revistaplura.emnuvens.com.br/plura/article/download/1494/pdf_235/5982#page=9','Plura · Daniela Cordovil e Luis Paulo de Castro, p. 9'],
 pontes:['https://bdtd.ibict.br/vufind/Record/PUC_GO_ea3d437981cc2ec6e543aed18e1e4a48','PUC Goiás · Guilherme de Sá Pontes, Umbanda Iniciática (resumo)'],
 sagrada5:['https://periodicos.ufrn.br/mneme/article/download/7104/5541/19381#page=5','UFRN · Diana Espírito Santo, a renovação na umbanda, p. 5, 13, 17 e 18'],
 tracada31:['https://repositorio.ufscar.br/server/api/core/bitstreams/fd060b4e-7625-47ad-a933-f58b510c3a73/content#page=31','UFSCar · Julia Aparecida Rodrigues da Silva, Umbanda Traçada, p. 14, 31, 33 e 34'],
 daime1:['https://seer.ufrgs.br/index.php/debatesdoner/article/download/25786/15055/98304#page=1','UFRGS · Jéssica Greganich, Santo Daime e Umbanda, p. 1 a 3, 7 e 8'],
 numen12:[NUMEN+12,'UFJF · João Victor Martins Toledo Guidotti, estudo sobre um templo, p. 12 a 15'],
 numen14:[NUMEN+14,'UFJF · João Victor Martins Toledo Guidotti, estudo sobre um templo, p. 14 e 15'],
 qnago1:['https://quimbandanago.com/onde-nasce-a-quimbanda/','Texto de praticantes · site Quimbanda Nagô, Onde nasce a Quimbanda'],
 qnago2:['https://quimbandanago.com/o-tronco-tradicional-de-quimbanda/','Texto de praticantes · site Quimbanda Nagô, O tronco tradicional'],
 atarde:['https://atarde.com.br/muito/tombamento-do-ile-axe-kale-bokun-garante-preservacao-do-mais-antigo-terreiro-ijexa-do-pais-1023521','Jornal A Tarde · o tombamento do Kalè Bokùn, 2019'],
 ijexa1:['https://periodicos.unb.br/index.php/revistacalundu/article/download/30510/26413/75725#page=1','UnB · Marcos Rodrigues, resenha de Ijexá, o povo das águas, p. 1 e 2'],
 amim17:['https://periodicos.uem.br/ojs/index.php/RbhrAnpuh/article/download/30388/15968#page=17','UEM · Valéria Amim, Águas de Angola em Ilhéus, p. 12 e 17'],
 voduns2:[VODUNS+2,'USP · Reginaldo Prandi, Nas pegadas dos voduns, p. 2'],
 voduns6:[VODUNS+6,'USP · Reginaldo Prandi, Nas pegadas dos voduns, p. 6'],
 voduns7:[VODUNS+7,'USP · Reginaldo Prandi, Nas pegadas dos voduns, p. 7 e 8'],
 voduns8:[VODUNS+8,'USP · Reginaldo Prandi, Nas pegadas dos voduns, p. 8'],
 botao40:[BOTAO+40,'UNESP · Renato Botão, Para além da nagocracia, p. 40, 41, 43 e 45'],
 botao41:[BOTAO+41,'UNESP · Renato Botão, Para além da nagocracia, p. 41 e 42'],
 botao42:[BOTAO+42,'UNESP · Renato Botão, Para além da nagocracia, p. 42 a 44'],
 botao43:[BOTAO+43,'UNESP · Renato Botão, Para além da nagocracia, p. 43 a 45'],
 botao44:[BOTAO+44,'UNESP · Renato Botão, Para além da nagocracia, p. 44'],
 barros58:['https://www.teses.usp.br/teses/disponiveis/8/8139/tde-04052023-113735/publico/2000_ElizabeteUmbelinoDeBarros.pdf#page=58','USP · Elizabete Umbelino de Barros, uma casa de Angola, p. 58 e 59'],
 previ6:['https://revistaplura.emnuvens.com.br/anais/article/view/529/368#page=6','Plura · Ivete Previtalli, Minkisi e inquices, p. 6'],
 lima3:[LIMA+3,'Fundaj · Ivaldo Marciano de França Lima, a Jurema no Recife, p. 3 e 4'],
 lima4:[LIMA+4,'Fundaj · Ivaldo Marciano de França Lima, a Jurema no Recife, p. 4'],
 lima10:[LIMA+10,'Fundaj · Ivaldo Marciano de França Lima, a Jurema no Recife, p. 8 a 10'],
 assun3:[ASSUNCAO+3,'UFMA · Luiz Carvalho de Assunção, a tradição do Acais, p. 3 a 5'],
 acais36:['https://repositorio.ufpb.br/jspui/bitstream/123456789/12208/1/Arquivototal.pdf#page=36','UFPB · Luís Felipe Cardoso Mont’mor, a família do Acais, p. 36'],
 acais5:['https://conferencias.ufsc.br/index.php/enancib/2019/paper/download/1095/711#page=5','ENANCIB · Carla Maria de Almeida e Carlos Xavier de Azevedo Netto, a memória da Jurema em Alhandra, p. 2 e 5'],
 cidades49:['https://repositorio.ufpb.br/jspui/bitstream/123456789/12208/1/Arquivototal.pdf#page=49','UFPB · Luís Felipe Cardoso Mont’mor, as sete cidades, p. 49 e 67'],
 paes3:['https://seer.assis.unesp.br/index.php/pem/article/download/2906/2304/13120#page=3','UNESP · Carla Regina Santos Paes, Zé Pelintra, p. 3 e 14'],
 ahlert4:['https://www.redalyc.org/pdf/3723/372346340003.pdf#page=4','Etnográfica · Martina Ahlert, os encantados em Codó, p. 4'],
 touro1:[TOURO+1,'UFMA · Sergio Ferretti, Encantaria maranhense de Dom Sebastião, p. 1, 3 e 6'],
 touro5:[TOURO+5,'UFMA · Sergio Ferretti, Encantaria maranhense de Dom Sebastião, p. 5'],
 touro10:[TOURO+10,'UFMA · Sergio Ferretti, Encantaria maranhense de Dom Sebastião, p. 10'],
 lencois2:['https://periodicos.ufpb.br/ojs/index.php/politicaetrabalho/article/download/6838/4273/9750#page=2','Política & Trabalho · Madian Frazão Pereira, a Ilha dos Lençóis, p. 2']
}

// dado: palavra ou tradição da lista do guia que abre a página. leia: [texto, endereço].
// resumo: só nas tradições que entram no fim da lista do guia. É o texto que aparece antes de abrir a página.
const paginas=[
{id:'tradicao-candomble',nome:'Candomblé',dado:'Candomblé',tema:'Bahia e outros estados',cor:'#ffca24',
abre:'Pessoas arrancadas de povos diferentes, que muitas vezes nem falavam a mesma língua, criaram no Brasil uma nova família. Ela tem mãe, pai, irmãos e uma casa.',
partes:[
['Uma família refeita',['mafro10','mafro11'],'As tradições que formaram o Candomblé vieram de lugares distantes entre si. O Museu Afro-Brasileiro da UFBA cita povos de Angola e do Congo, os fon, também chamados jejes, do Benin, e os iorubás da Nigéria e do Benin.','A escravidão separou famílias e quebrou o laço com a terra dos ancestrais. Nas cidades, africanos criaram irmandades, grupos de trabalho e formas de ajuda mútua. As comunidades religiosas nasceram nesse esforço de voltar a pertencer.'],
['Orixás, voduns e inquices',['mafro12'],'Existem vários Candomblés. Casas de tradição ketu ou nagô cultuam orixás. As de tradição jeje cultuam voduns, e as de tradição congo e angola cultuam inquices.','Essas tradições também têm muito em comum. O material do museu aponta em todas um Deus criador, visto como distante, e divindades que fazem a ligação entre ele e as pessoas.'],
['Licença da polícia para rezar',['mafro9'],'Durante muito tempo, os terreiros da Bahia ficaram sob o controle da polícia. O governo do estado só acabou com essa exigência em janeiro de 1976.','Muita gente que está viva hoje lembra desse tempo. A perseguição não é uma história tão antiga.'],
['Uma casa que virou patrimônio',['casabranca'],'O Ilê Axé Iyá Nassô Oká, conhecido como Casa Branca, fica no Engenho Velho, em Salvador. O registro como patrimônio nacional saiu em 14 de agosto de 1986.','O tombamento protege cerca de 6.800 metros quadrados. Entram na conta os prédios, as árvores e os objetos sagrados.']],
leia:[['Conheça as nações','#nacoes'],['Iroko, a árvore sagrada','#orixa-iroko']]},

{id:'tradicao-umbanda',nome:'Umbanda',dado:'Umbanda',tema:'Diversas regiões',cor:'#7fd6a4',
abre:'Muita gente conta que a Umbanda tem dia, cidade e nome de fundador. Outras casas contam uma história bem mais longa.',
partes:[
['A história de 1908',['isaia3','isaia2'],'Segundo a narrativa mais conhecida, um jovem chamado Zélio de Moraes adoeceu e foi curado pelo Caboclo das Sete Encruzilhadas. Em 15 de novembro de 1908, numa sessão espírita no estado do Rio de Janeiro, o caboclo teria anunciado a nova religião.','Para muitos umbandistas, essa é a data da fundação. Ela foi reconhecida por lei como Dia Nacional da Umbanda.'],
['O que os historiadores perguntam',['umb4'],'Pesquisadores como Emerson Giumbelli observam que essa narrativa ganhou força bem mais tarde, perto da morte de Zélio, em 1975, ou depois dela.','O pesquisador Saulo Conde Fernandes entende a Umbanda como fruto de um processo longo, sem um único criador. Para ele, a raiz está na macumba, religião afro-brasileira tratada com desprezo pela sociedade.'],
['O congresso de 1941',['bahia2'],'Em 1941, dirigentes se reuniram no Primeiro Congresso Brasileiro do Espiritismo de Umbanda. Parte deles queria uma religião aceita pela sociedade e apresentada como científica.','Essa busca por aceitação teve um preço. Nas teses do encontro, pesquisadores identificam a tentativa de afastar a Umbanda de suas raízes africanas.','O mesmo estudo lembra que ninguém conseguiu criar um modelo único. Por isso, há quem prefira falar em umbandas, no plural.'],
['Encontro de tradições',['prandi3','oro4'],'A Umbanda reúne heranças africanas e indígenas, o catolicismo popular e o espiritismo. Os cantos costumam ser em português.','Caboclos, pretos-velhos e crianças estão entre os guias mais presentes. O modo de trabalhar varia muito, e uma casa não fala por todas.']],
leia:[['Vertentes da Umbanda','#umbandas'],['Caboclos','#entidade-caboclos'],['Pretos-velhos','#entidade-pretos-velhos']]},

{id:'tradicao-tambor-de-mina',nome:'Tambor de Mina',dado:'Tambor de Mina',tema:'Maranhão',cor:'#ff8f7a',
abre:'Conta-se que uma rainha do Daomé foi vendida como escrava e atravessou o mar. Em São Luís, uma casa de voduns ainda guarda a memória dela.',
partes:[
['A rainha e a casa',['mdh'],'Uma das histórias sobre a Casa das Minas a liga a Nan Agontime, viúva do rei Agonglô. Vendida como escrava pelo rei Adandozan, ela teria fundado a casa no Maranhão.','A sede da rua de São Pantaleão teria sido aberta em 1847, num terreno comprado por libertos. A tradição oral lembra Maria Jesuína como a primeira chefe. Hoje a casa é patrimônio tombado pelo Iphan.'],
['Duas casas antigas',['voduns3','voduns4'],'A Casa das Minas é dedicada aos voduns, as divindades jejes, e não cultua caboclos nem encantados. Seus voduns se organizam em famílias.','A Casa de Nagô, também fundada por africanas, recebe voduns, orixás e encantados. Foi ela que deu origem a muitos outros terreiros do Maranhão.'],
['Reis, turcos e caboclos',['mina2'],'Os encantados são outra marca da Mina. Há fidalgos como Dom Luís e Rei Sebastião, e há o Rei da Turquia, chefe de uma grande família de caboclos.','Dom Sebastião foi um rei de Portugal que desapareceu numa batalha. Na Mina, ele continua presente como encantado.'],
['A porta aberta por Averequete',['mina4'],'Na Casa Fanti-Ashanti, estudada pela antropóloga Mundicarmo Ferretti, os cantos seguem uma ordem. Primeiro vêm voduns e orixás. Depois, os fidalgos, já em português.','Então se canta para o vodum Averequete, que abre as portas para os caboclos. A noite passa de um mundo ao outro pela música.']],
leia:[['Voduns','#voduns'],['Encantados','#encantados'],['As nações do Candomblé','#nacoes']]},

{id:'tradicao-batuque',nome:'Batuque',dado:'Batuque',tema:'Rio Grande do Sul',cor:'#7fd6a4',
abre:'Muita gente pensa no Rio Grande do Sul e não se lembra dos terreiros. No Censo de 2000, quase uma em cada quatro pessoas de Umbanda e Candomblé do país morava lá.',
partes:[
['Os números do Censo',['oro3','ibge22'],'Em 2000, o Rio Grande do Sul reunia 23% das pessoas que se declararam de Umbanda ou Candomblé no país. Ari Pedro Oro lembra que esses números costumam ficar abaixo da realidade.','O Censo de 2022 voltou a encontrar ali a maior proporção entre os estados: 3,2%.'],
['Do porto para o estado',['oro3','oro5'],'Os primeiros terreiros teriam surgido na região de Rio Grande e Pelotas. O antropólogo Norton Corrêa situa esse começo entre 1833 e 1859.','Há duas explicações para a origem. Uma fala de uma mulher escravizada vinda de Pernambuco. A outra não aponta uma pessoa, e sim os povos africanos que criaram ali um espaço de resistência.'],
['Os lados do Batuque',['oro5'],'No Sul, as nações também são chamadas de lados. As mais citadas são Oyó, Jeje, Ijexá, Cabinda e Nagô. Hoje predomina a combinação de Jeje com Ijexá.','A nação Ketu, tão conhecida na Bahia, só chegou ao estado há poucas décadas, com o Candomblé.'],
['Os orixás no Sul',['oro6','prandi35'],'O Batuque cultua Bará, Ogum, Iansã, Xangô, Obá, Odé e Otim, Ossanha, Xapanã, Oxum, Iemanjá e Oxalá.','Alguns nomes soam diferentes para quem conhece o Candomblé ketu. Bará se aproxima de Exu, Odé de Oxóssi, e Xapanã de Obaluaiê. Aproximar não quer dizer que o culto seja igual.'],
['Batuque, Umbanda e Linha Cruzada',['oro4','oro9'],'O antropólogo Ari Pedro Oro descreve três expressões religiosas no estado. O Batuque usa o iorubá nos cantos e cultua orixás. A Umbanda usa o português e trabalha com caboclos, pretos-velhos e crianças.','A Linha Cruzada, mais recente, junta as duas e inclui Exus e Pombagiras. Uma estimativa citada no estudo, de 2008, a encontrava em cerca de 80% dos terreiros gaúchos.']],
leia:[['Exu e Bará','#orixa-exu'],['Obá','#orixa-oba']]},

{id:'tradicao-xango-do-nordeste',nome:'Xangô do Nordeste',dado:'Xangô do Nordeste',tema:'Pernambuco e Alagoas',cor:'#ff9b6b',
abre:'Em Maceió, por muitos anos, houve terreiros sem tambor. Rezava-se baixo, com medo de quem pudesse ouvir na rua.',
partes:[
['Tia Inês e Pai Adão',['adao6','adao3'],'No bairro de Água Fria, no Recife, fica o Ilê Axé Obá Ogunté, o Sítio de Pai Adão. A tradição oral diz que a casa foi criada por Inês Joaquina da Costa, a Tia Inês, uma africana trazida para o Brasil.','Felipe Sabino da Costa, o Pai Adão, assumiu a liderança em 1919. Filho de um africano de Lagos, na Nigéria, viajou até lá para conhecer a terra da família e aprofundar seus saberes. Morreu em 1936.'],
['A noite do Quebra',['quebra4','quebra16'],'Em 1º de fevereiro de 1912, os terreiros de Maceió foram invadidos e destruídos. À frente da multidão estava a Liga dos Republicanos Combatentes, milícia que fazia oposição ao governador Euclides Malta. Os jornais o acusavam de frequentar essas casas.','Uma das casas atacadas foi a de Tia Marcelina, das mais antigas da cidade. Naquele dia, a comunidade dela estava em festa.'],
['Rezar baixo',['quebra3','adao5'],'Quase trinta anos depois, em 1939, o médico Gonçalves Fernandes visitou Maceió. Encontrou cerimônias fechadas, sem dança e sem o toque dos tambores. O costume ficou conhecido como xangô rezado baixo.','No Recife também se rezou assim, à noite, em tempos de ameaça. O silêncio foi um jeito de continuar.'],
['Cem anos depois, em voz alta',['perdao3'],'Em fevereiro de 2012, integrantes dos terreiros saíram em cortejo pelo centro de Maceió. O ato se chamou Xangô Rezado Alto. Nele, o governador fez um pedido oficial de perdão.','O pesquisador Ulisses Rafael reconhece a importância do gesto, mas faz uma crítica. Em parte da cobertura, o governador apareceu mais do que as comunidades que sofreram a violência.']],
leia:[['Xangô, o orixá','#orixa-xango'],['Racismo religioso: como denunciar','#racismo-religioso']]},

{id:'nacoes',nome:'Nações do Candomblé',dado:'Nação',tema:'Ketu, Jeje, Angola e outras',cor:'#ffca24',
abre:'Angola, no registro de um navio, dizia apenas de que porto a pessoa tinha saído. Num terreiro, a mesma palavra passou a dizer a que família ela pertence.',
quadro:[
['Ketu','Orixás','Língua ritual de origem iorubá. Deus é Olodumare ou Olorum.'],
['Jeje','Voduns','Língua ritual de origem ewe-fon. Deus é Mawu.'],
['Angola e Congo','Inquices','Línguas rituais de origem quimbundo e quicongo. Deus é Nzambi.']],
partes:[
['Uma palavra virada do avesso',['mafro11'],'Os traficantes usavam nação para marcar a procedência das pessoas escravizadas. Muitas vezes, o nome indicava o porto de embarque, e não o povo. Quem saía de Luanda virava angola, mesmo vindo de um lugar distante dali.','Com o tempo, os próprios africanos adotaram esses nomes para criar laços e se ajudar. No século XIX, eles já identificavam comunidades religiosas.'],
['Nação não é exame de origem',['mafro12'],'Hoje, a nação indica a tradição religiosa que predomina numa casa. Uma pessoa de qualquer origem pode pertencer a ela.','Mudam as divindades, a língua dos cantos, as cores das contas, os cargos e as comidas. Uma nação não é a tradução da outra. Cada uma tem suas próprias regras.'],
['Ketu',['prandi6','prandi7'],'Na nação Ketu, também escrita Queto, predominam os orixás e os ritos de origem iorubá. É a mais conhecida fora dos terreiros.','Dela vieram mães de santo famosas em todo o país, como Menininha do Gantois, Olga do Alaketo e Stella de Oxóssi, do Opô Afonjá.'],
['Jeje',['prandi8','voduns5'],'A nação Jeje tem raízes entre os povos de língua ewe-fon, do atual Benin. Suas divindades são os voduns, ligados às forças da natureza e a antepassados.','Há casas jejes na Bahia e no Maranhão. Seus ritos ajudaram a formar também os terreiros de base iorubá.'],
['Angola e Congo',['prandi7','mafro12'],'Essas nações vêm dos povos bantos, do centro e do sul da África. Os caboclos, lembrados como os primeiros donos da terra, têm um lugar importante em muitas dessas casas.','Durante décadas, pesquisadores deram mais valor aos terreiros iorubás e estudaram pouco os de Angola. O museu da UFBA reconhece essa falha no próprio acervo.'],
['Outras nações pelo Brasil',['prandi7'],'Há ainda Efã e Ijexá, na Bahia, e Nagô, em Pernambuco. A nação Xambá está ligada a Alagoas e Pernambuco. No Rio Grande do Sul, Oyó e Ijexá estão entre as nações do Batuque.','Se você visitar uma casa, pergunte com respeito qual é a nação dela. É uma boa maneira de começar a conversa.']],
leia:[['Voduns','#voduns'],['Inquices','#inquices'],['Nação Ijexá','#nacao-ijexa'],['Candomblé','#tradicao-candomble'],['Tambor de Mina','#tradicao-tambor-de-mina'],['Batuque','#tradicao-batuque']]},

{id:'tradicao-quimbanda',nome:'Quimbanda',dado:'Quimbanda',tema:'Sudeste e Rio Grande do Sul',cor:'#ff8a80',
resumo:'Tradição religiosa com organização própria, voltada sobretudo ao trabalho com Exus e Pombagiras. Muitas vezes é julgada sem ser conhecida.',
abre:'Em Angola, kimbanda era quem cuidava da saúde do povo. No Brasil, a mesma palavra virou acusação. Esta página conta o que aconteceu no caminho.',
partes:[
['A palavra quer dizer curador',['calia1'],'O nome vem do quimbundo, uma língua banto de Angola. Kimbanda é o sacerdote que também cura. Para quem faz o mal, a língua tem outra palavra: muloji.','O pesquisador Ararê Calia defende que a Quimbanda seja entendida como sacerdócio e prática de cura. Ele propõe deixar de ligá-la ao diabo.'],
['Como virou acusação',['calia2'],'Nas décadas de 1930 e 1940, os terreiros sofriam perseguição da polícia. Parte dos umbandistas buscou ser aceita e se afastou do que era visto como africano demais.','Em 1941 houve no Rio de Janeiro o primeiro congresso de Umbanda. Na mesma época se espalhou a ideia de uma Umbanda do bem e uma Quimbanda do mal. Para Calia, essa divisão nasceu dentro da própria Umbanda, como acusação.'],
['Exus e Pombagiras no centro',['regis1','enigma7','uff3'],'Hoje a Quimbanda é, de modo geral, a religiosidade dedicada a Exus e Pombagiras. Em muitas casas de Umbanda, eles são vistos como subordinados a caboclos e pretos-velhos. Na Quimbanda gaúcha, essa subordinação acaba.','Ali eles são tratados com nobreza, com roupas de festa, tronos e cortejos. Também se espera deles responsabilidade: o trabalho depende de merecimento e esforço dos dois lados.'],
['A força no Rio Grande do Sul',['enigma2','regis2'],'Um levantamento de 2010 ouviu 1.342 casas em Porto Alegre e arredores. A Quimbanda foi a terceira religião mais citada, com 28% das respostas, perto do Batuque e da Umbanda.','Uma das grandes referências é Mãe Ieda de Ogum, ou do Ogum, de Porto Alegre, que recebe o Exu Rei das Sete Encruzilhadas. O trabalho dela começou entre os anos 1950 e 1960.'],
['Uma palavra, muitas casas',['regis1','numen15'],'Os pesquisadores Eduardo Regis e Sônia Lages falam em dois grandes grupos, que parecem ter surgido separados: o do Sudeste e o gaúcho. O segundo teria vindo da Linha Cruzada, que une Umbanda e culto aos orixás.','Há casas que usam outros nomes, como Quimbanda Nagô e Luciferiana. Um estudo de 2025 visitou um templo com as duas. O próprio dirigente contou que a Nagô é a principal e que a Luciferiana é um caminho pessoal dele. Uma casa não fala por toda a Quimbanda.']],
leia:[['Sr. Tranca Ruas das Almas','#entidade-tranca-ruas-das-almas'],['As falanges de Tranca Ruas','#entidade-falanges-de-tranca-ruas'],['Linhas da Quimbanda','#linhas-da-quimbanda'],['Umbanda','#tradicao-umbanda'],['Batuque','#tradicao-batuque']]},

{id:'tradicao-tereco',nome:'Terecô',dado:'Terecô',tema:'Codó, Maranhão',cor:'#9fd67f',
resumo:'O Terecô é a religião afro-brasileira tradicional de Codó. Também é chamado de Mata ou Tambor da Mata, e nele se celebram os encantados.',
abre:'À noite, um por um e por caminhos diferentes, os negros saíam para o mato. Lá se encontravam para dançar. É assim que um zelador de Codó contou o começo do Terecô.',
partes:[
['A religião da mata',['terec18'],'O Terecô é a religião afro-brasileira tradicional de Codó, no Maranhão. Também é chamado de Mata, Tambor da Mata e Barba Soeira.','Ele parece ter se formado em povoados negros da região, praticado às escondidas por causa da polícia. Moradores de Codó apontam o Terecô de Santo Antônio dos Pretos como mais antigo que o da cidade.'],
['Uma noite em Santo Antônio',['terec59'],'O pesquisador Octávio da Costa Eduardo esteve no povoado entre 1943 e 1944. Os encontros aconteciam a cada um ou dois meses, num sábado, da noite até o amanhecer.','Dançava-se em volta do poste central do salão. Tocavam um tambor de cano longo, berimbaus e maracás. Os cantos misturavam o português com palavras africanas.'],
['Os encantados',['terec61'],'Em Santo Antônio, os encantados eram vistos como enviados de Santa Bárbara e de outros chefes. Podiam curar, proteger a colheita, ajudar num parto e achar o que se perdeu.','Santa Bárbara, chamada também de Barba Soeira, é a patrona do Terecô. Averequete, vodum ligado a São Benedito, costuma ser chamado na abertura do toque.'],
['Quem é Légua Bogi',['terec105'],'Légua Bogi Buá, também escrito Boji Buá, é o chefe da linha da mata de Codó. Contam que entrava na cidade montado ao contrário num burro, provocando os brancos e quem tinha dinheiro.','Sobre a origem dele, há mais de uma resposta. Para Dona Antoninha, mãe de santo de Codó, era um preto-velho angolano. Para Dona Deni, da Casa das Minas, é um vodum cambinda. O pai de santo Jorge Itaci via nele a união de dois voduns jejes, Legba e Polibogi.'],
['Mais do que a fama',['terec16'],'Em 1994, um programa de televisão chamou Codó de capital da magia negra. Entidades negras de São Luís protestaram contra essa imagem.','Ferretti responde com o que viu em campo: o Terecô é uma religião, com tradição própria. Ele também chegou a outros lugares, pela linha da Mata de Codó, presente em terreiros de Mina, Umbanda e Jurema.'],
['Uma família com mais de quinhentos',['ahlert4','morada10'],'A antropóloga Martina Ahlert viveu em Codó por cerca de um ano, entre 2010 e 2011. Ela conta que a família de Seu Légua tem mais de quinhentos encantados, entre filhos, netos e irmãos.','Uma das histórias diz que ele passou por Trinidad antes de chegar ao Maranhão. Em Codó, acolheu também quem não era do seu sangue. Quem foi recebido por ele já é um Légua.'],
['A tenda de Dona Luiza',['ahlert8'],'Dona Luiza quebrou coco babaçu, vendeu laranja, costurou e criou três filhos. Também se tornou mãe de santo. Sua tenda de Terecô ficava ao lado da cozinha de casa.','O espaço começou humilde e cresceu aos poucos, com a ajuda de filhos de santo, parentes, visitantes e, como ela conta, dos próprios encantados.']],
leia:[['Encantados','#encantados'],['Tambor de Mina','#tradicao-tambor-de-mina'],['Babassuê','#tradicao-babassue']]},

{id:'tradicao-babassue',nome:'Babassuê',dado:'Babassuê',tema:'Belém, Pará',cor:'#ffb36b',
resumo:'Nome dado por gente de fora ao Batuque de Santa Bárbara, culto do terreiro de Satiro Ferreira de Barros, no bairro da Pedreira. Foi gravado em 1938, e a linhagem continua em Belém.',
abre:'Em julho de 1938, uma equipe de São Paulo chegou a um terreiro de Belém com um gravador de discos. O nome que ela levou para os livros não era o que o povo da casa mais usava.',
partes:[
['Um nome de fora',['babas55'],'Babassuê era como gente de fora chamava o culto. Os filhos da casa diziam Batuque de Santa Bárbara.','O pai de terreiro Satiro Ferreira de Barros explicou que a palavra vinha de Barba Çueira, um nome de Santa Bárbara. O terreiro se chamava Babáu Mataitá.'],
['Satiro, da Pedreira',['babas57'],'Satiro era um homem negro nascido em Belém. Vivia no bairro da Pedreira, conhecido pelo samba e pelos terreiros. Dizia que o pai era jeje e a mãe, nagô, e que com eles aprendeu a religião.','Também era procurado como curador. Foi preso em 1912 e autuado de novo em 1926, porque a lei tratava a pajelança como crime.'],
['Os discos de 1938',['babas54','cura7'],'A visita foi da Missão de Pesquisas Folclóricas, criada por Mário de Andrade. As gravações foram feitas em 5 e 6 de julho, parte no terreiro e parte num hotel.','O toque podia acontecer com licença da polícia. A pajelança era proibida, e por isso Satiro a cantou no hotel. Oneyda Alvarenga reuniu o material no livro Babassuê, de 1950.'],
['Santa Bárbara, Barbassuera e Iansã',['babas56'],'A patrona é Maria Bárbara Soeira, ou Barbassuera, uma encantada nobre. Ela é festejada em 4 de dezembro, dia de Santa Bárbara, e relacionada a Iansã e à vodum Sobô.','Ser relacionada não é ser a mesma. Cada casa entende do seu jeito a ligação entre a santa, a encantada e a orixá.'],
['O tambor que continua',['babas136'],'Na mesma Pedreira, Manoel Celecino fundou uma casa na década de 1940. Ele foi iniciado na Mina Nagô por Satiro, pelo irmão dele, Pedro, e por Mãe Edwiges.','A casa hoje se chama Terreiro de Mina Nagô Santa Bárbara. A festa de 4 de dezembro segue como a principal do ano. Para a pesquisadora, a linhagem de Satiro continua ali.']],
leia:[['Iansã','#orixa-iansa'],['Tambor de Mina','#tradicao-tambor-de-mina'],['Terecô','#tradicao-tereco'],['Pajelança','#tradicao-pajelanca']]},

{id:'tradicao-pajelanca',nome:'Pajelança',dado:'Pajelança',tema:'Pará, Maranhão e Amazônia',cor:'#7fd0e0',
resumo:'Rituais de cura conduzidos por pajés ou curadores, com a presença dos encantados. A raiz é indígena, e há mais de um caminho, como a pajelança cabocla da Amazônia e a Cura do Maranhão.',
abre:'No fundo dos rios da Amazônia, contam que há cidades encantadas. Quem é levado para lá pode voltar sabendo curar.',
partes:[
['Raiz indígena, mais de um caminho',['maues','cura4'],'Pajé e pajelança são palavras ligadas à cultura indígena. A pajelança cabocla da Amazônia tem origem tupi e recebeu também influências africanas, católicas e europeias.','No Maranhão, os mesmos nomes foram dados a rituais de cura feitos por pessoas negras. A antropóloga Mundicarmo Ferretti pede que não se confunda uma com a outra, embora tenham pontos em comum. Esta página fala dessas duas, e não dos rituais de cada povo indígena.'],
['Os encantados do fundo',['maues'],'O antropólogo Heraldo Maués estudou a região do Salgado, no litoral do Pará. Lá, os encantados são pessoas que não morreram: foram viver no encante, no fundo de rios e lagos.','Quando vêm curar, são chamados de caruanas. Rei Sebastião é o mais importante deles na região. Conta-se que os grandes pajés aprendem sua arte no fundo e depois voltam.'],
['Quem cura é o caruana',['maues'],'Na pajelança cabocla, acredita-se que quem cura são os caruanas, e o pajé empresta o corpo. Para isso ele precisa ter o dom e se preparar com um pajé experiente.','Muitos preferem ser chamados de curadores e se consideram católicos. A sessão acontece à noite e começa com orações diante das imagens dos santos.'],
['A Cura no Maranhão',['cura8'],'Nos terreiros de São Luís, a pajelança de negros é mais conhecida como Cura. O Brinquedo de Cura é a noite aberta ao público. O pajé canta e dança com penacho e maracá, e o povo acompanha com palmas.','A Cura é chamada de linha de água doce, e a Mina, de linha de água salgada. Muitas casas têm as duas. A Casa das Minas e a Casa de Nagô não fazem pajelança.'],
['Curar era crime',['cura9'],'Em 1848, a vila de Codó já previa multa e prisão para quem curasse feitiços. Mesmo assim, o povo continuou procurando os pajés.','Amélia Rosa, mulher negra alforriada de São Luís, ficou conhecida como rainha da pajelança. Foi presa por fazer rituais em casa. Em 1876 respondeu a outro processo, acusada de maus-tratos a uma mulher escravizada, e foi condenada a dez anos.']],
leia:[['Encantados','#encantados'],['Tambor de Mina','#tradicao-tambor-de-mina'],['Babassuê','#tradicao-babassue'],['Terecô','#tradicao-tereco']]},

{id:'tradicao-jurema-sagrada',nome:'Jurema Sagrada',dado:'Jurema Sagrada',tema:'Paraíba, Pernambuco e outros estados do Nordeste',cor:'#8fd19e',
resumo:'Religião de origem indígena, forte no Nordeste, ligada à árvore da jurema e ao trabalho dos mestres e das mestras.',
abre:'Em Alhandra, na Paraíba, contam os mais velhos que ninguém arrancava uma folha de jurema sem pedir licença. A árvore dá nome a uma religião inteira.',
partes:[
['Uma árvore, uma bebida, uma religião',['jurema1','juremacg5'],'Jurema é o nome de uma árvore do Nordeste. É também o nome de uma bebida ritual e dos cultos em que ela aparece. Os estudiosos concordam, quase todos, que a origem é indígena.','O maracá, os cânticos e a fumaça do cachimbo aparecem em quase todas as cerimônias. Povos indígenas têm seus próprios ritos com a jurema, diferentes dos ritos dos terreiros.'],
['Mestres e cidades',['jurema5','juremacg8'],'As entidades mais características são os mestres e as mestras. São pessoas que viveram e que, depois da morte, voltam para ajudar. Também há caboclos, e em muitas casas aparecem exus, ciganos e pretos-velhos.','Uma das entidades mais conhecidas é Malunguinho, ligado ao quilombo do Catucá, em Pernambuco. Os juremeiros falam ainda em cidades da jurema, lugares sagrados ligados a um mestre. Em 1975, o pesquisador René Vandezande contou dez delas em Alhandra.'],
['As duas Marias do Acais',['acais3'],'Alhandra é chamada de berço da Jurema. A cidade nasceu de um aldeamento indígena. Ali, o Sítio do Acais pertenceu a Maria Gonçalves de Barros, a primeira Maria do Acais, irmã do último regente dos índios.','A sobrinha dela, Maria Eugênia Gonçalves Guimarães, foi a segunda Maria do Acais. Era uma mestra famosa no começo do século 20 e morreu em 1937. O filho Flósculo continuou o trabalho até morrer, em 1959.'],
['O sítio destruído e o tombamento',['acais11'],'A última dona da família morreu em 2008. Depois disso, a casa, o coreto e os pés de jurema consagrados foram destruídos. A comunidade de terreiro fez passeatas e levou o caso aos jornais.','Em setembro de 2009, o órgão de patrimônio da Paraíba aprovou a proteção do lugar. Ficaram de pé a capela de São João Batista, de 1932, e o túmulo de Mestre Flósculo.'],
['Hoje',['jurema5','leijurema'],'Em muitos terreiros de Pernambuco, Jurema e Candomblé dividem a mesma casa, com cultos separados. Também há casas só de Jurema. As festas têm toadas em português e ritmo de coco. A jurema de mesa é mais reservada, com menos gente e roupa branca.','Em 2025, uma lei estadual reconheceu a Jurema Sagrada como patrimônio imaterial da Paraíba.']],
leia:[['Mestres e mestras da Jurema','#mestres-da-jurema'],['Malunguinho','#entidade-malunguinho'],['Catimbó','#tradicao-catimbo'],['Umbanda','#tradicao-umbanda'],['Xangô do Nordeste','#tradicao-xango-do-nordeste'],['Pajelança','#tradicao-pajelanca']]},

{id:'tradicao-catimbo',nome:'Catimbó',dado:'Catimbó',tema:'Nordeste, com registros no Recife, em Natal e na Paraíba',cor:'#e0b07f',
resumo:'Nome antigo de cultos do Nordeste ligados à jurema, aos mestres e à fumaça do cachimbo. Hoje essa religião é mais conhecida como Jurema Sagrada.',
abre:'Em 1916, no Recife, a polícia mandou um curador parar de atender. Ele respondeu que a Constituição lhe dava esse direito. Era conhecido como Bento Milagroso.',
partes:[
['Uma palavra que pesa',['catimbo10','acais3'],'Catimbó é um nome antigo para cultos do Nordeste ligados à jurema, aos mestres e à fumaça do cachimbo. Hoje essa religião é mais conhecida como Jurema Sagrada.','A palavra foi muito usada para ofender. Um estudo feito em Alhandra diz que ela hoje aparece mais com esse sentido ruim. Por isso, vale ouvir como cada casa prefere ser chamada.'],
['O fumo e a jurema',['catimbo4'],'O sociólogo Roger Bastide viu no catimbó uma origem indígena, com o fumo como planta sagrada. Ele registrou também uma lenda em que a Virgem esconde o menino Jesus num pé de jurema.','Luís da Câmara Cascudo deu mais peso à magia vinda da Europa. O historiador Durval Muniz de Albuquerque Júnior critica essa leitura, porque ela enfraquece a parte negra dessa história.'],
['Mário de Andrade foi ouvir',['catimbo3','pljurema4'],'Entre 1928 e 1929, o escritor Mário de Andrade viajou pelo Nordeste e anotou melodias de catimbó. Foram 30 em Natal e 14 entre a Paraíba e Pernambuco.','Em 1933, ele falou sobre isso na conferência Música de Feitiçaria no Brasil. Em 1938, uma missão de pesquisa idealizada por ele registrou mesas de catimbó na Paraíba.'],
['A polícia e a Constituição',['recife3'],'O Código Penal de 1890 punia o espiritismo e o curandeirismo. No Recife do começo do século 20, jornais publicavam denúncias contra casas de catimbó.','Bento Milagroso disse à polícia que não explorava ninguém e que sofria com a concorrência dos médicos. Outra voz, em 1905, já lembrava no jornal que a lei garantia a liberdade de culto. E havia soldados entre os que assistiam às sessões.'],
['Da mesa ao terreiro',['catimbo10','pljurema4'],'Na Paraíba, uma lei de 1966 liberou os cultos, mas com autorização da polícia e filiação a uma federação. Muitos mestres se aproximaram da Umbanda para escapar da repressão.','As antigas mesas de cura foram dando lugar aos terreiros. O catimbó não sumiu: mudou de forma e, em muitos lugares, de nome. Hoje a Jurema já chegou a Portugal.']],
leia:[['Jurema Sagrada','#tradicao-jurema-sagrada'],['Umbanda','#tradicao-umbanda'],['Xangô do Nordeste','#tradicao-xango-do-nordeste']]},

{id:'tradicao-candomble-de-caboclo',nome:'Candomblé de Caboclo',dado:'Candomblé de Caboclo',tema:'Bahia, com presença no Rio de Janeiro e em São Paulo',cor:'#b5d56a',
resumo:'Culto aos caboclos, vistos como os primeiros donos da terra. O nome teria surgido na Bahia, e hoje ele quase sempre vive junto de um terreiro de outra nação.',
abre:'Nos anos 1930, em Salvador, Mãe Sabina explicou sua casa a uma pesquisadora americana. Primeiro ela louvava os orixás. Depois, os caboclos, porque eles foram os primeiros donos da terra.',
partes:[
['Os donos da terra',['caboclo1','rota15'],'Uma explicação conhecida, defendida pelo antropólogo Jocélio Teles dos Santos, começa com africanos de origem banto. Os inquices, divindades deles, eram ligados à terra da África. No Brasil, eles passaram a honrar os ancestrais daqui: os indígenas.','Assim o caboclo passou a ser festejado como dono da terra. Na Bahia, ele também é lembrado no Dois de Julho, data da independência no estado, como herói.'],
['Um nome para separar',['caboclo2'],'O nome teria surgido na Bahia, entre pessoas do candomblé queto. Servia para marcar diferença: de um lado os terreiros africanos, de outro os de caboclo.','Essas casas foram tratadas como inferiores, até por pesquisadores. Segundo Prandi, Vallado e Souza, o primeiro estudo profundo sobre o tema só saiu em 1995: o livro O dono da terra, do próprio Jocélio.'],
['Quem são os caboclos',['caboclo5'],'Os mais conhecidos são os caboclos de pena, espíritos de indígenas. Mas há também boiadeiros, que trabalharam com o gado no sertão, e marujos, que vieram do mar.','Eles são vistos como espíritos, não como deuses. No candomblé, são considerados filhos dos orixás: quem é de Oxum costuma ter caboclo de Oxum.'],
['Caboclo conversa',['caboclo7'],'O orixá dança e quase não fala. O caboclo conversa com quem o procura, dá conselho, indica folhas e brinca. As cantigas são em português, e os atabaques são tocados com as mãos.','Para receber um caboclo, não é preciso passar por uma iniciação longa como a do orixá. Em algumas casas há um batismo, que é bem mais simples.'],
['Hoje, dentro de outras casas',['caboclo3','rota12'],'É raro encontrar um candomblé de caboclo sozinho. Quase sempre ele vive junto de um terreiro de outra nação, com espaço e dias próprios. A ligação mais forte é com o candomblé angola.','No Recôncavo Baiano, algumas casas usam o nome giro de caboclo. Um dirigente de Santo Amaro explicou que o dele reúne caboclo, candomblé e umbanda. Para as pesquisadoras Miriam Rabelo e Clara Flaksman, essa mistura quer dizer convivência, não confusão.']],
leia:[['Candomblé','#tradicao-candomble'],['Umbanda','#tradicao-umbanda'],['Nações do Candomblé','#nacoes'],['Caboclos','#entidade-caboclos'],['Boiadeiros','#entidade-boiadeiros']]},

{id:'tradicao-omoloco',nome:'Omolocô',dado:'Omolocô',tema:'Rio de Janeiro',cor:'#8fb8ff',
resumo:'Tradição do Rio de Janeiro que fica entre o Candomblé e a Umbanda. Sua voz mais conhecida foi Tancredo da Silva Pinto.',
abre:'Um sambista de Cantagalo passou a vida defendendo que a Umbanda tinha nascido na África. Tancredo da Silva Pinto virou a voz mais conhecida do Omolocô.',
partes:[
['Entre o Candomblé e a Umbanda',['umbandas11','voto4'],'O Omolocô cultua orixás e se aproxima do Candomblé nos ritos. Também trabalha com caboclos, pretos-velhos e crianças, como a Umbanda. Muitos o chamam de Umbanda Omolocô.','Os estudos não contam a origem do mesmo jeito. Joana Bahia e Farlen Nogueira dizem que essa forma de Umbanda foi criada por Tancredo. André Pinheiro diz que ela ressurgiu com ele, ou seja, que já existia.'],
['Tancredo da Silva Pinto',['omoloco12'],'Tancredo era um homem negro, nascido em Cantagalo, no interior do Rio, em 1905. Morreu em 1979.','Também foi compositor. É coautor de General da Banda, sucesso de 1949 na voz de Blecaute. Em 1950, fundou uma confederação para reunir e defender os terreiros. Escreveu por 25 anos no jornal O Dia.'],
['Uma Umbanda africana',['omoloco13','voto16'],'Na época, parte dos umbandistas queria se afastar do que era africano. Era a chamada Umbanda branca. Tancredo defendia o contrário: para ele, a Umbanda vinha de Angola.','A briga foi parar nos jornais. Em 1954, um texto dizia que Umbanda não era Candomblé. Mesmo assim, os dois lados se uniram quando a Igreja Católica atacou os terreiros.'],
['Iemanjá na praia',['omoloco17'],'Nos anos 1950, Tancredo e seu grupo ajudaram a fazer das festas de Iemanjá um grande encontro nas praias do Rio.','Mas as flores para Iemanjá já existiam antes dele. Muitas mãos construíram o costume, e a imagem de Iemanjá também era disputada: para uns, negra e africana; para outros, branca e próxima de Nossa Senhora.'],
['A macumba no Maracanã',['omoloco20'],'Em 13 de maio de 1965, dia da abolição, o grupo levou a religião ao Maracanã. O evento perguntava ao público se sabia o que era macumba. Cerca de duas mil pessoas teriam ido.','Mãe Senhora, do Ilê Axé Opô Afonjá, de Salvador, teria sido homenageada como mãe preta do ano. Líderes da Umbanda branca criticaram a festa e não aceitaram o convite.']],
leia:[['Umbanda','#tradicao-umbanda'],['Candomblé','#tradicao-candomble'],['Iemanjá','#orixa-iemanja'],['Quimbanda','#tradicao-quimbanda']]},

{id:'tradicao-cabula',nome:'Cabula',dado:'Cabula',tema:'Espírito Santo',cor:'#d6a8ff',
resumo:'Religião de raiz centro-africana formada no Espírito Santo ainda no Brasil Colônia. Parte dela segue viva em palavras e gestos de outras casas.',
abre:'O único retrato antigo de um ritual da Cabula foi escrito por um bispo que era contra ela. Mais de cem anos depois, a família de um cabuleiro resolveu contar o outro lado.',
partes:[
['Uma religião capixaba',['cabula4'],'A Cabula é uma religião de raiz centro-africana, formada ainda no Brasil Colônia na região do atual Espírito Santo. O escritor Nei Lopes a vê como a primeira a ganhar nome próprio a partir dos calundus.','Há quem diga que ela veio da Bahia. Guilherme e Nilo Nogueira, autores do estudo usado aqui, acham mais provável o caminho contrário.'],
['O olhar do bispo',['cabula6','jong21'],'O registro mais antigo é do bispo católico Dom João Batista Corrêa Nery, numa carta de 1901. Ele descreveu reuniões na mata, chamadas de mesas. O texto foi republicado pelo médico Nina Rodrigues.','O bispo escrevia como adversário. Ele falou, por exemplo, em pena de morte para quem contasse o segredo. Os autores do estudo acham que isso parece exagero.'],
['Palavras que ficaram',['cabula7'],'O chefe da mesa era chamado de enbanda. O ajudante era o cambone. A reunião era a engira, e os espíritos eram os tatás.','Quem conhece a Umbanda percebe o parentesco: gira, cambone, umbanda. Os autores veem a Cabula como uma das raízes da Umbanda e da Quimbanda, pelo caminho da macumba carioca.'],
['Pai Nepanji',['cabula2'],'Pai Nepanji foi iniciado na Cabula em 1938, ainda criança, em Celina, no município de Alegre, no Espírito Santo. Depois levou seu trabalho para Belo Horizonte, numa casa de Candomblé e Umbanda fundada em 1961.','Os autores do estudo são o filho e o neto dele. Por isso conhecem a história de perto, e isso também precisa ser dito. Eles avisam que alguns segredos não foram contados nem à família.'],
['As mesas do Sapê do Norte',['oliveira7','jong21'],'O Sapê do Norte é um território quilombola nos municípios de Conceição da Barra e São Mateus. Ali, as famílias guardam a memória das mesas de santo. O bispo escreveu que três delas formavam a Cabula: Santa Maria, Santa Bárbara e Cosme e Damião.','Os herdeiros contam outra história. Para eles, só a Mesa de Santa Maria, feita na mata, era a Cabula. O bispo teria sido enganado de propósito, para proteger o segredo.'],
['Ainda existe?',['cabula5','oliveira7','jong118','zelar52'],'Há sinais da Cabula no Espírito Santo até os anos 1970. Nos anos 1980, um terreiro foi visto em Vespasiano, Minas Gerais. Na época do estudo, em 2017, Pai Nepanji não conhecia casa cabuleira aberta. Há notícias de alguns terreiros em Santa Catarina, mas os autores acham as informações incompletas.','Parte da Cabula segue viva nas palavras e nos gestos de outras casas. O bispo não falou de mulheres, mas a família conta de uma cabuleira iniciada, Regina Nogueira.','No Sapê do Norte, os mais velhos lembram que a Cabula existiu com esse nome até os anos 1980. Contam também que líderes foram perseguidos e mortos por policiais e grupos de extermínio. Em Porto Grande, a neta do cabuleiro Benedito Guilherme disse que a mesa dele acabou quando o avô morreu.','O silêncio também faz parte dessa história. Um pesquisador ouviu de algumas pessoas que a Cabula existe, mas que elas não podem falar dela. Por isso, não dá para afirmar que ela acabou, nem dizer quantas casas existem.','Hoje há quem fale da Cabula em público, como nos vídeos indicados no guia. Não encontramos estudo que confirme quais casas estão abertas.']],
leia:[['Umbanda','#tradicao-umbanda'],['Quimbanda','#tradicao-quimbanda'],['Nações do Candomblé','#nacoes']]},

{id:'umbandas',nome:'Vertentes da Umbanda',dado:'Vertentes da Umbanda',tema:'Uma religião com muitos nomes',cor:'#f0c987',
resumo:'Os nomes que as casas de Umbanda usam, como Tradicional, Branca, Esotérica, Sagrada e Traçada. Cada ficha conta o que os estudos dizem.',
abre:'Tradicional, Branca, Esotérica, Traçada. O nome na porta do terreiro diz alguma coisa sobre a casa, mas não conta tudo.',
partes:[
['Antes de ler os nomes',['vert7','sessoes5'],'Não existe uma lista oficial de vertentes. Os nomes mudam de um livro para outro, e alguns se misturam. Um mesmo nome pode ter mais de um sentido.','Cada terreiro também faz suas escolhas. Se quiser saber como uma casa trabalha, o melhor caminho é perguntar a ela.'],
['Umbanda Tradicional',['vert10','weber2'],'Não há uma definição única. Em alguns textos, o nome indica as casas que seguem a linha de Zélio de Moraes e do Caboclo das Sete Encruzilhadas, sem corte de animais.','Um estudo da UFSC usa a mesma palavra para a Umbanda que já existia em Florianópolis antes de Almas e Angola. "Tradicional" não quer dizer mais verdadeira.'],
['Umbanda Branca',['vert7'],'O nome costuma indicar casas mais próximas do espiritismo de Kardec, com caboclos e pretos-velhos. Alguns autores usam também "linha branca".','O nome carrega uma história difícil. Um livro de 1940 explicava "branca" como o bem e associava a cor negra ao mal. O pesquisador André de Oliveira Pinheiro alerta que essa frase pode carregar racismo e lembra que essas casas estão entre as que mais se afastaram dos elementos africanos.'],
['Umbanda Popular',['vert8'],'Nos textos consultados, este nome aparece em dicionários de religião. Um deles descreve assim os terreiros que guardam traços africanos fortes e trabalham com Exus e Pombagiras.','Outro diz que suas teorias são mais simples que as da Esotérica. É a visão da autora do dicionário. Popular não quer dizer menor.'],
['Umbanda Esotérica',['esot3','plura9'],'Seu nome mais conhecido é W. W. da Matta e Silva, pernambucano de Garanhuns que viveu no Rio de Janeiro. Seu livro Umbanda de Todos Nós saiu em 1956. A iniciação tem lugar central.','Nessa escola, os espíritos se apresentam como pretos-velhos, caboclos e crianças, e não se usa atabaque no ritual. Os estudiosos discordam sobre a influência da teosofia. João Luiz Carneiro e Érica Jorge Carneiro negam esse parentesco. Daniela Cordovil e Luis Paulo de Castro veem marcas dele nos livros.'],
['Umbanda Iniciática',['pontes','vert7'],'Está muito ligada à Esotérica. Há autores que tratam as duas como uma só. Uma pesquisa da PUC de Goiás, de 2022, defende que a Iniciática é uma experiência nova.','Segundo esse estudo, ela nasceu da releitura que Francisco Rivas Neto fez do ensino de Matta e Silva, seu mestre. Rivas Neto também fundou a Faculdade de Teologia Umbandista.'],
['Umbanda Sagrada',['sagrada5'],'Foi fundada pelo médium Rubens Saraceni, em São Paulo. Ele dizia escrever inspirado por guias, entre eles o preto-velho Pai Benedito de Aruanda. Seu Colégio de Umbanda abriu em 1999.','O estudo tem muito peso: livros, cursos e aulas. A doutrina fala em sete vibrações divinas, ligadas a sete orixás. A proposta ganhou muitos seguidores e também muitas críticas de outros umbandistas.'],
['Umbanda Traçada',['tracada31','vert11'],'Também chamada de Cruzada ou Mista. A mesma casa trabalha com a Umbanda e com ritos do Candomblé. No terreiro de São Carlos estudado por Julia da Silva, que é filha da casa, cada culto tem seu dia.','Muita gente usa "umbandomblé" como sinônimo. A pesquisadora separa os dois: para ela, umbandomblé é quando os cultos acontecem no mesmo dia. A palavra também já foi usada como ofensa.'],
['Almas e Angola',['weber4'],'A maioria dos praticantes atribui a criação a Pai Luiz D\'Ângelo, no Rio de Janeiro. Foi em Santa Catarina que ela cresceu. Guilhermina Barcelos, a Mãe Ida, fez sua camarinha em 1949 e abriu seu terreiro em Florianópolis em 1951.','"Almas" lembra os pretos-velhos, os caboclos e outros espíritos. "Angola" se refere aos orixás. A camarinha, que é a iniciação, aproxima a casa do Candomblé. Um estudo de 2011 dizia que ela já não existia no Rio e era a que mais crescia em Santa Catarina.'],
['Umbandaime',['daime1'],'É o encontro da Umbanda com o Santo Daime, religião fundada no Acre em 1930. O nome foi criado por daimistas. Uma figura importante dessa união foi a mãe de santo Baixinha, do Rio de Janeiro, nos anos 1980.','Não há uma regra única. Cada igreja decide se faz esses trabalhos, e muitas não aceitam. O Daime é uma bebida sagrada para seus fiéis. Este guia não ensina o preparo.']],
leia:[['Umbanda','#tradicao-umbanda'],['Omolocô','#tradicao-omoloco']]},

{id:'linhas-da-quimbanda',nome:'Linhas da Quimbanda',dado:'Linhas da Quimbanda',tema:'Nagô, Malei, Almas, Angola e Luciferiana',cor:'#ffab91',
resumo:'Nagô, Malei, Almas, Angola e Luciferiana: o que se sabe sobre os nomes usados pelas casas de Quimbanda, e o que ainda falta estudar.',
abre:'Quem pratica Quimbanda conhece muitos nomes de linhas. Nos estudos consultados, eles quase não aparecem.',
partes:[
['O que se sabe e o que falta saber',['numen14','qnago1'],'A pesquisa para este guia encontrou estudo acadêmico sobre só duas destas linhas: Nagô e Luciferiana. Sobre Malei, Almas e Angola, só apareceram textos de praticantes.','Por isso, o que aparece aqui sobre essas três é o relato de um grupo. Outras casas podem contar de outro jeito.'],
['Quimbanda Nagô',['numen14','qnago2'],'Aparece no estudo de um templo dedicado ao Exu Marabô. O dirigente, Tata Felipe, diz que ela é a linha principal da casa.','Um site mantido por praticantes afirma que é a linha que mais influenciou as casas do país. É a opinião de quem segue essa linha, e não uma contagem.'],
['Malei, Almas e Angola',['qnago1'],'Malei também aparece como Malê. O mesmo site coloca Nagô, Malê e Almas entre as linhas mais antigas, saídas da macumba carioca. A linha de Angola teria surgido depois, entre 1970 e 1990.','Não apareceu outra fonte que confirme essas datas. Se a sua casa segue uma dessas linhas, sua história pode ajudar a completar esta página.'],
['Quimbanda Luciferiana',['numen12','qnago2'],'É a linha que usa imagens como Lúcifer e Baphomet. No templo estudado, o dirigente conta que ela é um caminho pessoal dele. Para o pesquisador, essas imagens falam ali de liberdade, e não do mal cristão.','Nem toda a Quimbanda concorda. Há casas que recusam símbolos europeus e defendem a raiz banto. O site de praticantes diz que a Luciferiana nasceu fora do tronco tradicional.']],
leia:[['Sr. Tranca Ruas das Almas','#entidade-tranca-ruas-das-almas'],['Quimbanda','#tradicao-quimbanda']]},

{id:'nacao-ijexa',nome:'Nação Ijexá',dado:'Nação Ijexá',tema:'Salvador e sul da Bahia',cor:'#ffd54f',
resumo:'Povo, nação do Candomblé e ritmo. A história dos ijexás em Salvador e no sul da Bahia.',
abre:'Muita gente conhece ijexá como o ritmo dos afoxés. Antes disso, é o nome de um povo e de uma nação do Candomblé.',
partes:[
['O povo de Ilexá',['atarde','ijexa1'],'O nome vem de Ilexá, terra de língua iorubá na África. O antropólogo Vilson Caetano dedicou aos ijexás o livro Ijexá, o povo das águas, de 2019.','Ele conta que os ijexás levavam presentes em procissão pelas ruas de Salvador, tocando pequenos tambores. O povo passou a ser confundido com o toque, e o ritmo ficou mais famoso que a nação.'],
['O terreiro Kalè Bokùn',['atarde'],'O Ilê Axé Kalè Bokùn fica em Plataforma, no subúrbio de Salvador. Foi fundado por Severiano Santana Porto, filho de uma africana ijexá. Logun Edé e Oxum são os orixás principais da casa.','No fim de 2018, a prefeitura tombou o terreiro como patrimônio cultural da cidade. A ialorixá Vânia Amaral, neta do fundador, lembra que restam poucas casas ijexás.'],
['Mejigã, de Ilexá a Itabuna',['amim17'],'No sul da Bahia, outra história começa com Mejigã, sacerdotisa de Oxum em Ilexá. Ela foi escravizada no Engenho de Santana, em Ilhéus, onde recebeu o nome de Inês.','Depois de liberta, deu origem a uma família que guardou essa memória. Em 1975, seus descendentes fundaram o Ilê Axé Ijexá, em Itabuna.']],
leia:[['Nações do Candomblé','#nacoes'],['Oxum','#orixa-oxum'],['Logun Edé','#orixa-logunede']]},

{id:'voduns',nome:'Voduns',dado:'Voduns',tema:'Tradição jeje, no Maranhão e na Bahia',cor:'#ffb3c7',
resumo:'Divindades dos povos ewe-fon, chamados de jejes no Brasil. São forças da natureza e antepassados, reunidos em famílias.',
abre:'Na Casa das Minas, em São Luís, os voduns da família de Quevioçô são hóspedes, e quase todos são mudos. Dizem que é para não revelarem os segredos dos nagôs.',
partes:[
['Quem são',['voduns2','voduns5'],'Os voduns são as divindades dos povos ewe-fon, chamados de jejes no Brasil. São forças da natureza e também antepassados que se tornaram divinos.','O culto ficou vivo na Bahia e no Maranhão. Na Bahia, há poucas casas jejes em comparação com as de orixá. No Maranhão, os voduns estão em quase todos os terreiros.'],
['Uma família real',['voduns5','voduns6'],'Na Casa das Minas, os voduns se organizam em famílias. A família de Davice reúne a realeza de Abomé, no antigo Daomé, atual Benim. Zomadônu, um de seus chefes, é o dono da casa.','Nochê Naê é a mais velha, a mãe ancestral do clã. Doçu é um jovem cavaleiro, poeta e boêmio. Contam que ele recusou a coroa do pai, e o irmão Bedigá a aceitou.'],
['Terra, raio e astros',['voduns7'],'A família de Dambirá cuida da terra, das doenças e das curas. Acóssi conhece o remédio para todos os males e adoeceu de tanto tratar dos outros.','Na família de Quevioçô, Sobô é o raio e o trovão, e Badé é o corisco. Lissá representa o sol. Abé é uma estrela que caiu nas águas do mar.'],
['Os jovens que abrem caminho',['voduns5','voduns8'],'Os toquéns são voduns jovens, de uns quinze anos. Vêm na frente e chamam os mais velhos. Averequete é um deles.','Havia também as tobóssis, princesas meninas. Cada uma vinha numa só pessoa e partia para sempre quando ela morria. Elas não vêm mais à Casa das Minas, porque parte da iniciação se perdeu.'],
['Vodum não é orixá com outro nome',['voduns8'],'Há parentescos. O estudo aproxima Badé de Xangô e Abé de Iemanjá. Mas cada vodum tem família, história e jeito próprios.','As casas também não pensam igual. Legba não tem culto organizado na Casa das Minas, mas ocupa lugar importante em outros terreiros de São Luís.'],
['Uma visita entre casas',['pureza5'],'Em janeiro, a Casa das Minas festejava São Sebastião com uma obrigação para Acóssi. Na terceira noite de toque, os voduns costumavam sair pela rua para visitar os da Casa de Nagô.','Quem conta é a pesquisadora Mundicarmo Ferretti, num estudo de 2001. Antes do fim do toque, havia ainda uma homenagem a um terreiro cambinda de Codó que já não existia.'],
['Duas casas de mulheres',['pureza4'],'A Casa das Minas e a Casa de Nagô sempre foram chefiadas por mulheres, e nenhuma das duas admitia homens na roda dos voduns. A chegada das divindades era discreta. Na Casa de Nagô, podia passar despercebida até para um observador atento.','Entre 1914 e 1954, Mãe Andresa Maria chefiou a Casa das Minas. Gente de outros terreiros e de outras cidades ia até ela em busca de orientação.']],
leia:[['Tambor de Mina','#tradicao-tambor-de-mina'],['Nações do Candomblé','#nacoes'],['Encantados','#encantados']]},

{id:'inquices',nome:'Inquices',dado:'Inquices',tema:'Candomblé de nação Angola e Congo',cor:'#9ccc65',
resumo:'Divindades dos Candomblés de nação Angola e Congo, como Nkosi, Matamba, Kitembo e Dandalunda.',
abre:'Um caçador se perdeu na mata, e sua aldeia passava fome. Ergueram então uma bandeira bem alta, e o vento mostrou o caminho de volta. Assim um sacerdote angoleiro explicou o respeito por Tempo.',
partes:[
['Quem são',['botao40'],'Inquice, ou nkisi, é o nome das divindades nos Candomblés de nação Angola e Congo. Acima de todos está Nzambi, o criador, que quase nunca é chamado diretamente.','Os nomes têm várias grafias e mudam de casa para casa. Nem todos os inquices são conhecidos em todos os terreiros. Os que aparecem aqui vêm de uma pesquisa feita em São Paulo, em 2007.'],
['Caminho, ferro, folha e caça',['botao41'],'Pambu Njila, também chamado de Aluvaiá, protege os caminhos e os templos. Nkosi é ligado à guerra e à agricultura e protege os ferreiros.','Katendê é ligado às folhas e aos encantos. Mutakalambô é o caçador. Kabila, da mesma família, protege pastores e caçadores.'],
['Raio, vento e arco-íris',['botao42'],'Nzazi é o raio e o trovão. Matamba é guerreira, senhora dos ventos e das tempestades, e guia os espíritos dos mortos. Hongolo, ou Angorô, é o arco-íris.','Kitembo, ou Tempo, é ligado aos ventos e à cura. Há quem diga que é o inquice mais reverenciado pelo povo de Angola.'],
['Terra, água e paz',['botao43','barros58'],'Kavungo é ligado à terra e protege contra pestes e doenças. Numa casa de Angola estudada pela USP, as divindades da terra são festejadas em agosto, com uma mesa farta para todos.','Kissimbi é das águas doces, e Kaiaiá é do encontro do rio com o mar. O nome Dandalunda aparece no estudo ligado às duas. Zumbá é das águas do pântano. Lembá é ligado à fecundidade e ao casamento, e uma saudação o chama de Senhor da Paz.'],
['Inquice e orixá',['botao44','previ6'],'Muita gente aproxima os dois: Nkosi de Ogum, Matamba de Iansã. A pesquisadora Ivete Previtalli mostra que, no dia a dia, até pessoas da nação trocam os nomes.','Mas a comparação falha. Estudiosos já ligaram Dandalunda a Iemanjá, enquanto a maioria dos sacerdotes a aproxima de Oxum. Em São Paulo, parte dos pais e mães de santo de Angola se preocupa em mostrar a diferença entre inquice e orixá.']],
leia:[['Nações do Candomblé','#nacoes'],['Candomblé de Caboclo','#tradicao-candomble-de-caboclo'],['Candomblé','#tradicao-candomble']]},

{id:'mestres-da-jurema',nome:'Mestres e mestras da Jurema',dado:'Mestres e mestras da Jurema',tema:'Paraíba, Pernambuco e Rio Grande do Norte',cor:'#ffcc80',
resumo:'Espíritos de homens e mulheres que viveram na terra e voltam para aconselhar e curar. Conheça Maria do Acais, mestre Carlos e Zé Pilintra.',
abre:'O orixá costuma falar pelos búzios. O mestre fala em português, direto com a pessoa. Conversa, dá conselho e receita remédio.',
partes:[
['Gente que viveu',['lima3','lima10'],'Mestres e mestras são espíritos de homens e mulheres que viveram na terra. Os juremeiros dizem que, ao morrer, eles se encantaram e voltam para trabalhar.','São procurados para curar doenças, conseguir emprego, resolver casos de amor e abrir caminhos. O cuidado espiritual não substitui o médico. Um dos juremeiros ouvidos na pesquisa se tratou dos dois lados.'],
['Alguns nomes',['lima3','lima4'],'Entre as mestras, o estudo cita Ritinha, Paulina, Maria Cabaré, Aninha e Maria do Acais. Entre os mestres, Carlos, José Sibamba, Zé Bebinho, Major do Dias, Junqueiro e Zé Pilintra.','A lista não termina aí. Alguns juremeiros chamam mestre Carlos de rei da Jurema. Outros dão esse lugar a Malunguinho.'],
['Maria do Acais, de mulher a mestra',['acais36','acais5','assun3'],'Maria Eugênia Gonçalves Guimarães morou no Recife e se mudou para o Acais, em Alhandra, por volta de 1910. Sua fama correu longe. Gente de muitos lugares ia pedir sua ajuda.','Ela morreu em 1937. Hoje é chamada nos terreiros como mestra. O pesquisador Luiz Assunção acredita que foi essa fama entre o povo que manteve viva a sua memória.'],
['Zé Pilintra, mestre e malandro',['paes3','lima3'],'Conta-se que Zé Pilintra nasceu em Pernambuco. Na Jurema, ele é mestre. No Rio de Janeiro, ficou conhecido como o malandro da Lapa, de terno branco e chapéu.','É uma entidade que atravessa religiões. Na Umbanda, ele costuma ser visto com os malandros. Uma casa não precisa contar a história dele igual à outra.'],
['As cidades encantadas',['cidades49','lima3'],'Os mestres moram em cidades encantadas. Na tradição do Acais, são sete: Vajucá, Junça, Catucá, Manacá, Angico, Aroeira e Jurema. No Recife, a lista de reinos é outra.','Por isso, a lista muda conforme a casa e a região. A mesa, com copos e taças de água, representa a cidade da Jurema dentro da casa.']],
leia:[['Jurema Sagrada','#tradicao-jurema-sagrada'],['Catimbó','#tradicao-catimbo'],['Zé Pilintra','#entidade-ze-pilintra'],['Malunguinho','#entidade-malunguinho'],['Malandros','#entidade-malandros']]},

{id:'encantados',nome:'Encantados',dado:'Encantados',tema:'Maranhão e Amazônia',cor:'#80deea',
resumo:'Seres que viveram na terra, desapareceram e foram morar na encantaria. De lá, vêm para dançar, aconselhar e curar.',
abre:'Nas noites de lua, dizem que um touro aparece nas dunas da Ilha dos Lençóis. É o rei Dom Sebastião, encantado.',
partes:[
['Entre os mundos',['ahlert4','lima3','maues'],'Encantados são seres que viveram na terra e um dia desapareceram. Passaram a morar na encantaria, um lugar entre os mundos. De lá, vêm para dançar, aconselhar e curar.','Em cada região se explica de um jeito. Na Jurema, fala-se em pessoas que morreram e se encantaram. No litoral do Pará, eles são pessoas que não morreram.'],
['Água doce, água salgada e mata',['ahlert4'],'No Maranhão, costuma-se falar em três grupos. Os de água doce são fortes na Baixada, terra da pajelança. Os de água salgada são os do Tambor de Mina, na capital.','Os da mata são de Codó, terra do Terecô. A maior família deles é a de Légua Boji Buá da Trindade, ligada ao tempo da escravidão, à mata e à lida com os animais.'],
['O rei que virou touro',['touro1','lencois2'],'Dom Sebastião, rei de Portugal, sumiu numa batalha no norte da África, em 1578. No Maranhão, conta-se que ele se encantou com toda a corte na Ilha dos Lençóis.','Em alguns terreiros, ele chega como um touro, e quem o recebe dança de joelhos. Uma toada diz que, no dia em que ele for desencantado, o Maranhão vai abaixo.'],
['A família da Turquia',['touro5'],'O Rei da Turquia chefia uma das famílias mais conhecidas da Mina. Ele surgiu em São Luís no século 19. Anastácia Lúcia dos Santos, filha de negros de uma fazenda de Codó, abriu o terreiro que virou o berço dessa família.','A antropóloga Mundicarmo Ferretti encontrou personagens dela num livro antigo sobre o imperador Carlos Magno, muito lido no Brasil. A maioria dos filhos do rei, porém, tem nome indígena ou de outras origens.'],
['A princesa do porto',['touro10'],'Nas obras do porto do Itaqui, em São Luís, mergulhadores morreram em acidentes. Pais de santo avisaram que ali ficava o palácio da princesa Iná, filha de Dom Sebastião.','Em 1970, vários terreiros se reuniram numa praia próxima e fizeram uma grande festa para ela. Sergio Ferretti estava lá e conta que os acidentes pararam.']],
leia:[['Tambor de Mina','#tradicao-tambor-de-mina'],['Terecô','#tradicao-tereco'],['Pajelança','#tradicao-pajelanca'],['Voduns','#voduns']]}
]
return {fontes,paginas}
})()
if(typeof module!=='undefined')module.exports=Tradicoes
