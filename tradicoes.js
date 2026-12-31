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
 perdao3:['https://www.redalyc.org/journal/2433/243364810012/243364810012.pdf#page=3','Revista del CESLA · Ulisses Neves Rafael, o centenário']
}

// dado: palavra ou tradição da lista do guia que abre a página. leia: [texto, endereço].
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
leia:[['Candomblé','#tradicao-candomble'],['Tambor de Mina','#tradicao-tambor-de-mina'],['Batuque','#tradicao-batuque']]}
]
return {fontes,paginas}
})()
if(typeof module!=='undefined')module.exports=Tradicoes
