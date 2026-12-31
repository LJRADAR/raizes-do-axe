// Páginas das tradições e das nações do Candomblé. O index.html lê este arquivo.
// Cada parte é [título, [chaves das fontes], ...parágrafos]. A página no link é a do PDF.
const Tradicoes=(()=>{
const PRANDI='https://reginaldoprandi.fflch.usp.br/sites/reginaldoprandi.fflch.usp.br/files/inline-files/Deuses_africanos_no_Brasil_0.pdf#page='
const VODUNS='https://www.reginaldoprandi.fflch.usp.br/sites/reginaldoprandi.fflch.usp.br/files/inline-files/Nas_pegadas_dos_voduns.pdf#page='
const MAFRO='https://mafro.ceao.ufba.br/sites/mafro.ceao.ufba.br/files/material_do_professor_-_afro-brasileiro.pdf#page='
const MINA='https://www.gpmina.ufma.br/wp-content/uploads/2017/04/LP-CFA.pdf#page='
const ORO='https://seer.ufrgs.br/index.php/debatesdoner/article/download/5244/2975/16679#page='
const ADAO='https://periodicos.unb.br/index.php/ciga/article/download/33654/30041#page='
const QUEBRA='https://www.redalyc.org/pdf/3723/372339165004.pdf#page='
const CALIA='https://periodicos.unb.br/index.php/revistacalundu/article/download/54033/42113/204301#page='
const REGIS='https://periodicos.unb.br/index.php/revistacalundu/article/download/54533/42088/203890#page='
const ENIGMA='https://revistas.usp.br/ra/article/download/186652/173571/500520#page='
const TERECO='https://www.gpmina.ufma.br/wp-content/uploads/2017/03/Encantaria-de-Barba-Soeira.pdf#page='
const BABASSUE='https://www.repositorio.ufpa.br/bitstream/2011/17250/1/Dissertacao_DivinaSantaBarbara.pdf#page='
const CURA='https://www.redalyc.org/pdf/4056/405641281003.pdf#page='

const fontes={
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
 numen15:['https://periodicos.ufjf.br/index.php/numen/article/download/48516/29305/220186#page=15','UFJF · João Victor Guidotti, estudo sobre um templo, p. 15'],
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
 maues:['https://www.scielo.br/j/ea/a/WNMqZ8vbRk3khRh5nRsTtQz/?lang=pt','Estudos Avançados · Raymundo Heraldo Maués, a religião do caboclo amazônico']
}

// dado: palavra ou tradição da lista do guia que abre a página. leia: [texto, endereço].
// resumo: só nas tradições que entram no fim da lista do guia. É o texto que aparece antes de abrir a página.
const paginas=[
{id:'tradicao-candomble',nome:'Candomblé',dado:'Candomblé',tema:'Bahia e outros estados',cor:'#ffca24',
abre:'Pessoas arrancadas de povos diferentes, que muitas vezes nem falavam a mesma língua, criaram no Brasil uma nova família. Ela tem mãe, pai, irmãos e uma casa.',
partes:[
['Uma família refeita',['mafro10','mafro11'],'As tradições que formaram o Candomblé vieram de lugares distantes entre si. O Museu Afro-Brasileiro da UFBA cita povos de Angola e do Congo, os fon, também chamados jejes, do Benin, e os iorubás da Nigéria e do Benin.','A escravidão separou famílias e quebrou o laço com a terra dos ancestrais. Nas cidades, africanos criaram irmandades, grupos de trabalho e formas de ajuda mútua. As comunidades religiosas nasceram nesse esforço de voltar a pertencer.'],
['Orixás, voduns e inquices',['mafro12'],'Existem vários Candomblés. Casas de tradição ketu ou nagô cultuam orixás. As de tradição jeje cultuam voduns, e as de tradição congo e angola cultuam inquices.','Essas tradições também têm muito em comum. Em todas há um Deus criador distante, e divindades que fazem a ligação entre ele e as pessoas.'],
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
leia:[['Caboclos','#entidade-caboclos'],['Pretos-velhos','#entidade-pretos-velhos']]},

{id:'tradicao-tambor-de-mina',nome:'Tambor de Mina',dado:'Tambor de Mina',tema:'Maranhão',cor:'#ff8f7a',
abre:'Conta-se que uma rainha do Daomé foi vendida como escrava e atravessou o mar. Em São Luís, uma casa de voduns ainda guarda a memória dela.',
partes:[
['A rainha e a casa',['mdh'],'Uma das histórias sobre a Casa das Minas a liga a Nan Agontime, viúva do rei Agonglô. Vendida como escrava pelo rei Adandozan, ela teria fundado a casa no Maranhão.','A sede da rua de São Pantaleão teria sido aberta em 1847, num terreno comprado por libertos. A tradição oral lembra Maria Jesuína como a primeira chefe. Hoje a casa é patrimônio tombado pelo Iphan.'],
['Duas casas antigas',['voduns3','voduns4'],'A Casa das Minas é dedicada aos voduns, as divindades jejes, e não cultua caboclos nem encantados. Seus voduns se organizam em famílias.','A Casa de Nagô, também fundada por africanas, recebe voduns, orixás e encantados. Foi ela que deu origem a muitos outros terreiros do Maranhão.'],
['Reis, turcos e caboclos',['mina2'],'Os encantados são outra marca da Mina. Há fidalgos como Dom Luís e Rei Sebastião, e há o Rei da Turquia, chefe de uma grande família de caboclos.','Dom Sebastião foi um rei de Portugal que desapareceu numa batalha. Na Mina, ele continua presente como encantado.'],
['A porta aberta por Averequete',['mina4'],'Na Casa Fanti-Ashanti, estudada pela antropóloga Mundicarmo Ferretti, os cantos seguem uma ordem. Primeiro vêm voduns e orixás. Depois, os fidalgos, já em português.','Então se canta para o vodum Averequete, que abre as portas para os caboclos. A noite passa de um mundo ao outro pela música.']],
leia:[['As nações do Candomblé','#nacoes']]},

{id:'tradicao-batuque',nome:'Batuque',dado:'Batuque',tema:'Rio Grande do Sul',cor:'#7fd6a4',
abre:'Muita gente pensa no Rio Grande do Sul e não se lembra dos terreiros. No Censo de 2000, quase uma em cada quatro pessoas de Umbanda e Candomblé do país morava lá.',
partes:[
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
['Uma palavra virada do avesso',['mafro11'],'Os traficantes usavam nação para marcar a procedência das pessoas escravizadas. O nome indicava o porto de embarque, e não o povo. Quem saía de Luanda virava angola, mesmo vindo de um lugar distante dali.','Com o tempo, os próprios africanos adotaram esses nomes para criar laços e se ajudar. No século XIX, eles já identificavam comunidades religiosas.'],
['Nação não é exame de origem',['mafro12'],'Hoje, a nação indica a tradição religiosa que predomina numa casa. Uma pessoa de qualquer origem pode pertencer a ela.','Mudam as divindades, a língua dos cantos, as cores das contas, os cargos e as comidas. Uma nação não é a tradução da outra. Cada uma tem suas próprias regras.'],
['Ketu',['prandi6','prandi7'],'Na nação Ketu, também escrita Queto, predominam os orixás e os ritos de origem iorubá. É a mais conhecida fora dos terreiros.','Dela vieram mães de santo famosas em todo o país, como Menininha do Gantois, Olga do Alaketo e Stella de Oxóssi, do Opô Afonjá.'],
['Jeje',['prandi8','voduns5'],'A nação Jeje tem raízes entre os povos de língua ewe-fon, do atual Benin. Suas divindades são os voduns, ligados às forças da natureza e a antepassados.','Há casas jejes na Bahia e no Maranhão. Seus ritos ajudaram a formar também os terreiros de base iorubá.'],
['Angola e Congo',['prandi7','mafro12'],'Essas nações vêm dos povos bantos, do centro e do sul da África. Os caboclos, lembrados como os primeiros donos da terra, têm um lugar importante em muitas dessas casas.','Durante décadas, pesquisadores deram mais valor aos terreiros iorubás e estudaram pouco os de Angola. O museu da UFBA reconhece essa falha no próprio acervo.'],
['Outras nações pelo Brasil',['prandi7'],'Há ainda Efã e Ijexá, na Bahia, e Nagô, em Pernambuco. A nação Xambá está ligada a Alagoas e Pernambuco. No Rio Grande do Sul, Oyó e Ijexá estão entre as nações do Batuque.','Se você visitar uma casa, pergunte com respeito qual é a nação dela. É uma boa maneira de começar a conversa.']],
leia:[['Candomblé','#tradicao-candomble'],['Tambor de Mina','#tradicao-tambor-de-mina'],['Batuque','#tradicao-batuque']]},

{id:'tradicao-quimbanda',nome:'Quimbanda',dado:'Quimbanda',tema:'Sudeste e Rio Grande do Sul',cor:'#ff8a80',
resumo:'Tradição religiosa com organização própria, voltada sobretudo ao trabalho com Exus e Pombagiras. Muitas vezes é julgada sem ser conhecida.',
abre:'Em Angola, kimbanda era quem cuidava da saúde do povo. No Brasil, a mesma palavra virou acusação. Esta página conta o que aconteceu no caminho.',
partes:[
['A palavra quer dizer curador',['calia1'],'O nome vem do quimbundo, uma língua banto de Angola. Kimbanda é o sacerdote que também cura. Para quem faz o mal, a língua tem outra palavra: muloji.','O pesquisador Ararê Calia defende que a Quimbanda seja entendida como sacerdócio e prática de cura. Ele propõe deixar de ligá-la ao diabo.'],
['Como virou acusação',['calia2'],'Nas décadas de 1930 e 1940, os terreiros sofriam perseguição da polícia. Parte dos umbandistas buscou ser aceita e se afastou do que era visto como africano demais.','Em 1941 houve no Rio de Janeiro o primeiro congresso de Umbanda. Na mesma época se espalhou a ideia de uma Umbanda do bem e uma Quimbanda do mal. Para Calia, essa divisão nasceu dentro da própria Umbanda, como acusação.'],
['Exus e Pombagiras no centro',['regis1','enigma7','uff3'],'Hoje a Quimbanda é, de modo geral, a religiosidade dedicada a Exus e Pombagiras. Em muitas casas de Umbanda, eles são vistos como subordinados a caboclos e pretos-velhos. Na Quimbanda gaúcha, essa subordinação acaba.','Ali eles são tratados com nobreza, com roupas de festa, tronos e cortejos. Também se espera deles responsabilidade: o trabalho depende de merecimento e esforço dos dois lados.'],
['A força no Rio Grande do Sul',['enigma2','regis2'],'Um levantamento de 2010 ouviu 1.342 casas em Porto Alegre e arredores. A Quimbanda foi a terceira religião mais citada, com 28% das respostas, perto do Batuque e da Umbanda.','Uma das grandes referências é Mãe Ieda de Ogum, de Porto Alegre, que recebe o Exu Rei das Sete Encruzilhadas. O trabalho dela começou entre os anos 1950 e 1960.'],
['Uma palavra, muitas casas',['regis1','numen15'],'Os pesquisadores Eduardo Regis e Sônia Lages falam em dois grandes grupos, que parecem ter surgido separados: o do Sudeste e o gaúcho. O segundo teria vindo da Linha Cruzada, que une Umbanda e culto aos orixás.','Há casas que usam outros nomes, como Quimbanda Nagô e Luciferiana. Um estudo de 2025 visitou um templo com as duas. O próprio dirigente contou que a Nagô é a principal e que a Luciferiana é um caminho pessoal dele. Uma casa não fala por toda a Quimbanda.']],
leia:[['Sr. Tranca Ruas das Almas','#entidade-tranca-ruas-das-almas'],['As falanges de Tranca Ruas','#entidade-falanges-de-tranca-ruas'],['Umbanda','#tradicao-umbanda'],['Batuque','#tradicao-batuque']]},

{id:'tradicao-tereco',nome:'Terecô',dado:'Terecô',tema:'Codó, Maranhão',cor:'#9fd67f',
resumo:'O Terecô é a religião afro-brasileira tradicional de Codó. Também é chamado de Mata ou Tambor da Mata, e nele se celebram os encantados.',
abre:'À noite, um por um e por caminhos diferentes, os negros saíam para o mato. Lá se encontravam para dançar. É assim que um zelador de Codó contou o começo do Terecô.',
partes:[
['A religião da mata',['terec18'],'O Terecô é a religião afro-brasileira tradicional de Codó, no Maranhão. Também é chamado de Mata, Tambor da Mata e Barba Soeira.','Ele parece ter se formado em povoados negros da região, praticado às escondidas por causa da polícia. Moradores de Codó apontam o Terecô de Santo Antônio dos Pretos como mais antigo que o da cidade.'],
['Uma noite em Santo Antônio',['terec59'],'O pesquisador Octávio da Costa Eduardo esteve no povoado entre 1943 e 1944. Os encontros aconteciam a cada um ou dois meses, num sábado, da noite até o amanhecer.','Dançava-se em volta do poste central do salão. Tocavam um tambor de cano longo, berimbaus e maracás. Os cantos misturavam o português com palavras africanas.'],
['Os encantados',['terec61'],'Em Santo Antônio, os encantados eram vistos como enviados de Santa Bárbara e de outros chefes. Podiam curar, proteger a colheita, ajudar num parto e achar o que se perdeu.','Santa Bárbara, chamada também de Barba Soeira, é a patrona do Terecô. Averequete, vodum ligado a São Benedito, costuma ser chamado na abertura do toque.'],
['Quem é Légua Bogi',['terec105'],'Légua Bogi Buá é o chefe da linha da mata de Codó. Contam que entrava na cidade montado ao contrário num burro, provocando os brancos e quem tinha dinheiro.','Sobre a origem dele, há mais de uma resposta. Para Dona Antoninha, mãe de santo de Codó, era um preto-velho angolano. Para Dona Deni, da Casa das Minas, é um vodum cambinda. O pai de santo Jorge Itaci via nele a união de dois voduns jejes, Legba e Polibogi.'],
['Mais do que a fama',['terec16'],'Em 1994, um programa de televisão chamou Codó de capital da magia negra. Entidades negras de São Luís protestaram contra essa imagem.','Ferretti responde com o que viu em campo: o Terecô é uma religião, com tradição própria. Ele também chegou a outros lugares, pela linha da Mata de Codó, presente em terreiros de Mina, Umbanda e Jurema.']],
leia:[['Tambor de Mina','#tradicao-tambor-de-mina'],['Babassuê','#tradicao-babassue']]},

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
leia:[['Tambor de Mina','#tradicao-tambor-de-mina'],['Babassuê','#tradicao-babassue'],['Terecô','#tradicao-tereco']]}
]
return {fontes,paginas}
})()
if(typeof module!=='undefined')module.exports=Tradicoes
