// Glossário, quiz e página sobre racismo religioso. O index.html lê este arquivo.
// Nos links para PDF, a página é a do arquivo.
const Estudo=(()=>{
const UEA='https://web.archive.org/web/20240719190155/http://ppgla.uea.edu.br/wp-content/uploads/2021/06/Do-Candomble-de-Queto-consideracoes-acerca-da-tradicao-Brasileira-das-culturas-Afro-Americanas.pdf#page='
const UFMG='https://repositorio.ufmg.br/server/api/core/bitstreams/a6bd7656-0d2f-4a08-9dd3-8893eeae63a2/content#page='
const MAFRO='https://mafro.ceao.ufba.br/sites/mafro.ceao.ufba.br/files/material_do_professor_-_afro-brasileiro.pdf#page='
const UFF='https://www.periodicos.uff.br/sededeler/article/download/68755/40600/254030#page='
const PLANALTO='https://www.planalto.gov.br/ccivil_03/'
const GUIA='https://www.gov.br/igualdaderacial/pt-br/assuntos/programas-e-projetos/guia-denuncias-racismo-religioso/202606guiadenunciasracismoreligioso.pdf/@@display-file/file'
const RACISMO='#racismo-religioso'

// [palavra, explicação, endereço da fonte, nome da fonte]
const glossario=[
['Abebé','Leque com espelho, símbolo de Oxum. Também aparece nas mãos de Logunedé, como herança da mãe.',UEA+94,'UEA, cópia arquivada · Do Candomblé de Queto'],
['Assentamento','Lugar reservado a uma entidade ou divindade no terreiro. É entendido como ponto de ligação entre ela e as pessoas.',UFMG+193,'UFMG · Fábio da Silva Gonçalves'],
['Atabaque','Tambor sagrado. Seu toque chama as divindades para a cerimônia, e o próprio instrumento é saudado com respeito.',MAFRO+17,'MAFRO UFBA · Material do professor'],
['Axé','Força vital que sustenta a vida e circula entre pessoas, plantas, animais e objetos sagrados. A palavra também é usada como bênção e votos de boa sorte.','https://reginaldoprandi.fflch.usp.br/sites/reginaldoprandi.fflch.usp.br/files/inline-files/Deuses_africanos_no_Brasil_0.pdf#page=1','USP · Reginaldo Prandi'],
['Babalaô','Sacerdote de Ifá, responsável por consultar o oráculo. O título costuma ser traduzido como pai do segredo.',UEA+39,'UEA, cópia arquivada · Do Candomblé de Queto'],
['Babalorixá e ialorixá','Pai de santo e mãe de santo. São as pessoas que dirigem a vida religiosa de uma casa de orixá.',UEA+43,'UEA, cópia arquivada · Do Candomblé de Queto'],
['Calunga','Em casas de Umbanda, calunga pequena é o cemitério e calunga grande é o mar.','https://www.redalyc.org/journal/770/77075112011/77075112011.pdf#page=7','Afro-Ásia · Alexander Martins Vianna'],
['Cambone','Quem auxilia nas tarefas do terreiro. Muitas casas de Umbanda usam o nome para a pessoa que ajuda as entidades durante a gira.',UFMG+237,'UFMG · Fábio da Silva Gonçalves'],
['Caruana','Na pajelança do litoral do Pará, encantado do fundo das águas que vem curar por meio do pajé.','https://www.scielo.br/j/ea/a/WNMqZ8vbRk3khRh5nRsTtQz/?lang=pt','Estudos Avançados · Heraldo Maués'],
['Cidade da Jurema','Lugar sagrado onde moram os mestres. Os nomes e a quantidade de cidades mudam conforme a casa e a região.','https://repositorio.ufpb.br/jspui/bitstream/123456789/12208/1/Arquivototal.pdf#page=49','UFPB · Luís Felipe Cardoso Mont’mor, p. 49'],
['Congá','Altar da Umbanda, onde ficam imagens e objetos sagrados. Em algumas casas, a palavra nomeia também o cômodo em que eles são guardados.',UFMG+274,'UFMG · Fábio da Silva Gonçalves'],
['Doutrina','No Tambor de Mina, nome dado aos cânticos dos voduns.','https://www.reginaldoprandi.fflch.usp.br/sites/reginaldoprandi.fflch.usp.br/files/inline-files/Nas_pegadas_dos_voduns.pdf#page=9','USP · Reginaldo Prandi, p. 9'],
['Ebó','Oferenda feita em prece ou agradecimento a um ou mais orixás. O que entra nela e como é feita depende da orientação de cada casa.',UEA+45,'UEA, cópia arquivada · Do Candomblé de Queto'],
['Encantado','Ser que viveu na terra, desapareceu e passou a morar na encantaria, um lugar entre os mundos. Cada região explica de um jeito. Na Jurema, também se diz de quem morreu e se encantou.','https://www.redalyc.org/pdf/3723/372346340003.pdf#page=4','Etnográfica · Martina Ahlert, p. 4'],
['Equede','Cargo feminino do Candomblé. A equede cuida dos orixás e das pessoas em transe, e ela mesma não entra em transe. Também se escreve equedi ou ekedi.',UEA+43,'UEA, cópia arquivada · Do Candomblé de Queto'],
['Falange','Grupo de espíritos que atendem pelo mesmo nome e trabalham de modo parecido. Por isso podem existir muitas Marias Padilha, em casas diferentes.',UFF+4,'Sede de Ler · Entre palavras e pontos'],
['Inquice','Nome dado às divindades nos Candomblés de tradição banta. Nas casas de tradição jeje, fala-se em voduns, e nas de Queto, em orixás.',UEA+48,'UEA, cópia arquivada · Do Candomblé de Queto'],
['Itã','Narrativa sagrada sobre a vida dos orixás. O mesmo acontecimento pode ter várias versões.',UEA+49,'UEA, cópia arquivada · Do Candomblé de Queto'],
['Juremeiro e juremeira','Pessoa que pratica a Jurema Sagrada e trabalha com os mestres e as mestras.','https://fundaj.emnuvens.com.br/CAD/article/download/1338/1058/1402#page=3','Fundaj · Ivaldo Marciano, p. 3'],
['Linha Cruzada','No Rio Grande do Sul, expressão religiosa que junta Batuque e Umbanda e inclui Exus e Pombagiras.','https://seer.ufrgs.br/index.php/debatesdoner/article/download/5244/2975/16679#page=4','UFRGS · Ari Pedro Oro, p. 12'],
['Maracá','Chocalho sagrado. Marca as sessões da Jurema e também aparece na pajelança.','https://www.redalyc.org/pdf/770/77026210008.pdf#page=5','Afro-Ásia · Rodrigues e Campos, p. 5'],
['Mestre e mestra','Na Jurema, espírito de alguém que viveu na terra e volta para aconselhar e curar.','https://fundaj.emnuvens.com.br/CAD/article/download/1338/1058/1402#page=3','Fundaj · Ivaldo Marciano, p. 3'],
['Ofá','Arco e flecha. É o principal símbolo de Oxóssi e também aparece com Logunedé.',UEA+57,'UEA, cópia arquivada · Do Candomblé de Queto'],
['Ogã','Cargo masculino do Candomblé. Conforme a função, o ogã toca os atabaques ou zela por partes da casa. Ele não entra em transe.',UEA+43,'UEA, cópia arquivada · Do Candomblé de Queto'],
['Pajé','Na pajelança cabocla, quem recebe os caruanas para curar. Muitos preferem ser chamados de curadores. A palavra vem da cultura indígena.','https://www.scielo.br/j/ea/a/WNMqZ8vbRk3khRh5nRsTtQz/?lang=pt','Estudos Avançados · Heraldo Maués'],
['Ponto cantado','Cantiga que homenageia uma entidade e fala de sua história e de suas características.',UFMG+146,'UFMG · Fábio da Silva Gonçalves'],
['Racismo religioso','Violência ou discriminação contra as religiões de matriz africana, ligada à origem negra e africana dessas tradições.',RACISMO,'Entenda e saiba como denunciar'],
['Toada','Na Jurema, cantiga em português que conta a história da jurema e das suas entidades. Outras tradições, como o Xangô do Recife, também usam a palavra.','https://www.redalyc.org/pdf/770/77026210008.pdf#page=5','Afro-Ásia · Rodrigues e Campos, p. 5'],
['Tobóssi','Na Casa das Minas, princesa menina, considerada filha dos voduns. As tobóssis já não vêm à casa.','https://www.reginaldoprandi.fflch.usp.br/sites/reginaldoprandi.fflch.usp.br/files/inline-files/Nas_pegadas_dos_voduns.pdf#page=5','USP · Reginaldo Prandi, p. 5'],
['Toquém','Na Casa das Minas, vodum jovem que vem na frente e chama os outros.','https://www.reginaldoprandi.fflch.usp.br/sites/reginaldoprandi.fflch.usp.br/files/inline-files/Nas_pegadas_dos_voduns.pdf#page=5','USP · Reginaldo Prandi, p. 5'],
['Vodum','Divindade dos povos ewe-fon, chamados de jejes no Brasil. Pode ser força da natureza ou antepassado que se tornou divino.','https://www.reginaldoprandi.fflch.usp.br/sites/reginaldoprandi.fflch.usp.br/files/inline-files/Nas_pegadas_dos_voduns.pdf#page=5','USP · Reginaldo Prandi, p. 5'],
['Xirê','No Candomblé, a parte da cerimônia em que os orixás são celebrados com cantos e danças.',UEA+45,'UEA, cópia arquivada · Do Candomblé de Queto']
]

// [pergunta, resposta certa, outra, outra, explicação, página para ler mais]
const perguntas=[
['Qual tradição tem forte presença no Rio Grande do Sul?','Batuque','Tambor de Mina','Xangô do Nordeste','No Rio Grande do Sul, Batuque é o nome de uma tradição de culto aos orixás.',''],
['Como se chama um encontro ritual em muitas casas de Umbanda?','Gira','Nação','Vodum','Gira é o encontro ritual da Umbanda. A organização e os cantos variam de casa para casa.',''],
['Que tradição tem a Casa das Minas como referência em São Luís?','Tambor de Mina','Umbanda','Batuque','A Casa das Minas é uma referência da tradição jeje e do culto aos voduns no Maranhão.',''],
['Que palavra nomeia tanto a comunidade quanto seu espaço religioso?','Terreiro','Orixá','Atabaque','Terreiro é o lugar da prática religiosa e também a comunidade que o mantém.',''],
['Qual tradição leva também o nome de um orixá?','Xangô do Nordeste','Umbanda','Candomblé','Xangô é um orixá e também dá nome a uma tradição religiosa de Pernambuco e Alagoas.','#orixa-xango'],
['Que objetos Logunedé recebeu dos pais?','O arco e flecha e o espelho','A espada e o escudo','O machado e a coroa','O ofá vem do pai caçador. O abebé vem de Oxum.','#orixa-logunede'],
['Numa narrativa, em que Euá se transforma para matar a sede dos filhos?','Numa nascente','Numa árvore','Numa pedra','A água da nascente forma uma lagoa e depois o rio Euá.','#orixa-ewa'],
['Que parte do corpo Obá cobre com a mão em sua dança?','A orelha esquerda','Os olhos','A boca','O gesto lembra a narrativa em que Oxum a engana com uma receita.','#orixa-oba'],
['Que orixá mora numa árvore sagrada, a gameleira-branca no Brasil?','Iroko','Ogum','Nanã','Na África, a árvore também se chama iroko. Ele é ligado ao tempo e aos ancestrais.','#orixa-iroko'],
['Como os gêmeos Ibeji venceram a Morte?','Tocando tambor sem parar','Fugindo para o mar','Lutando com espadas','Eles se revezaram no tambor até a Morte se cansar de dançar.','#orixa-ibeji'],
['O que a nação de um terreiro indica hoje?','A tradição religiosa que predomina na casa','O país onde a pessoa nasceu','O tamanho da comunidade','Pessoas de qualquer origem podem pertencer a uma nação.','#nacoes'],
['O que foi o Quebra de 1912?','A destruição de terreiros em Maceió','Uma festa de São Luís','Um congresso de Umbanda','Depois do ataque, muita gente passou a rezar baixo, sem tambor.','#tradicao-xango-do-nordeste'],
['No Batuque gaúcho, que orixá se aproxima de Exu?','Bará','Averequete','Taiwo','Averequete é um vodum da Mina, e Taiwo é um dos gêmeos Ibeji.','#tradicao-batuque'],
['Qual orixá é ligado ao conhecimento das folhas?','Ossaim','Ogum','Iemanjá','Ossaim conhece as folhas e seus segredos.','#orixa-ossaim'],
['O que é uma falange?','Um grupo de espíritos que atendem pelo mesmo nome','Uma dança de abertura','Um tipo de tambor','Por isso existem várias Marias Padilha e vários Tranca Ruas, cada um com seu jeito.','#entidade-falanges-de-tranca-ruas'],
['O que é a calunga grande?','O mar','O cemitério','A encruzilhada','A calunga pequena é o cemitério, e a calunga grande é o mar.','#entidade-rosa-caveira'],
['O que é um itã?','Uma narrativa sagrada','Um instrumento','Uma roupa de festa','Os itãs contam a vida dos orixás e podem ter várias versões.',''],
['Como são chamadas as divindades nos Candomblés de tradição banta?','Inquices','Voduns','Ogãs','Voduns são divindades da tradição jeje, e ogã é um cargo masculino.',''],
['O que ogãs e equedes têm em comum?','Não entram em transe','São sempre os mais velhos','Dirigem o terreiro','Eles permanecem despertos para cuidar da cerimônia e das pessoas.',''],
['De onde veio o nome Maria Padilha?','Da Península Ibérica','Da Nigéria','Do Maranhão','Conjuros com esse nome chegaram ao Brasil colonial com mulheres degredadas de Portugal.','#entidade-maria-padilha'],
['O que muitos Exus Mirins contam sobre a própria vida?','Que foram crianças de rua','Que foram reis','Que foram marinheiros','Os relatos falam de abandono e violência, e pedem que se olhe para as crianças reais.','#entidade-exu-mirim'],
['De onde vem a associação entre Exu e o diabo?','De uma leitura feita com ideias cristãs','Dos itãs iorubás','Das cantigas de Oxalá','A comparação criou uma imagem hostil que ainda alimenta o racismo religioso.','#orixa-exu'],
['Que número recebe denúncias de violações de direitos humanos?','Disque 100','Disque 188','Disque 192','O Disque 100 é gratuito e atende todos os dias, 24 horas.',RACISMO],
['O que a Constituição protege?','A crença, os cultos e os locais de culto','Só as religiões com mais fiéis','Só o culto feito em casa','O artigo 5º garante a liberdade de crença e a proteção aos locais de culto e às liturgias.',RACISMO],
['O que se lembra em 21 de janeiro?','O combate à intolerância religiosa','A abolição da escravidão','A independência da Bahia','A data homenageia a ialorixá baiana Mãe Gilda de Ogum, morta em janeiro de 2000.',RACISMO],
['O que kimbanda quer dizer em quimbundo, língua de Angola?','O sacerdote que também cura','Quem faz o mal','O tambor da festa','Para quem faz o mal, a língua tem outra palavra: muloji.','#tradicao-quimbanda'],
['De que cidade do Maranhão o Terecô é a religião tradicional?','Codó','São Luís','Alcântara','O Terecô também é chamado de Tambor da Mata e parece ter se formado em povoados negros da região.','#tradicao-tereco'],
['Como o povo do terreiro de Satiro, em Belém, chamava o próprio culto?','Batuque de Santa Bárbara','Babassuê','Tambor da Mata','Babassuê era o nome usado por gente de fora.','#tradicao-babassue'],
['Na pajelança cabocla, quem se acredita que cura?','Os caruanas','Os orixás','Os pretos-velhos','Os caruanas são encantados do fundo das águas, e o pajé empresta o corpo a eles.','#tradicao-pajelanca'],
['O que a palavra jurema pode nomear?','Uma árvore, uma bebida ritual e uma religião','Só uma árvore','Só uma festa','A árvore é do Nordeste e dá nome à bebida e aos cultos em que ela aparece.','#tradicao-jurema-sagrada'],
['Que cidade da Paraíba é chamada de berço da Jurema?','Alhandra','Campina Grande','Cabedelo','Ali ficava o Sítio do Acais, da família de Maria do Acais.','#tradicao-jurema-sagrada'],
['Por que o nome Catimbó pede cuidado?','Porque foi muito usado para ofender','Porque é segredo','Porque é o nome de uma pessoa','Hoje a religião é mais conhecida como Jurema Sagrada. Vale ouvir como cada casa prefere ser chamada.','#tradicao-catimbo'],
['No Candomblé de Caboclo, como o caboclo costuma ser lembrado?','Como dono da terra','Como rei do mar','Como mensageiro da morte','Uma explicação conhecida diz que povos de origem banto passaram a honrar os ancestrais indígenas daqui.','#tradicao-candomble-de-caboclo'],
['O que Tancredo da Silva Pinto defendia sobre a Umbanda?','Que ela vinha da África','Que ela nasceu em Portugal','Que ela devia deixar os tambores','Ele foi a voz mais conhecida do Omolocô e se opôs a quem queria afastar a Umbanda do que era africano.','#tradicao-omoloco'],
['Que palavra da Cabula continua viva na Umbanda?','Cambone','Abebé','Toquém','Na Cabula, o cambone era o ajudante do chefe da mesa.','#tradicao-cabula'],
['Que rei, no Maranhão, aparece encantado em touro?','Dom Sebastião','O Rei da Turquia','Xangô','Conta-se que ele vive encantado, com toda a corte, na Ilha dos Lençóis.','#encantados'],
['Quem são os mestres e as mestras da Jurema?','Pessoas que viveram e voltam para ajudar','Os donos do terreiro','Santos católicos','Os juremeiros dizem que eles se encantaram ao morrer. Mestre Carlos e Maria do Acais são exemplos.','#mestres-da-jurema']
]

const racismo={
titulo:'Racismo religioso',
abre:'Uma pedra jogada no telhado do terreiro. Um colar de contas que vira motivo de piada na escola. Uma oferta de emprego que some quando a pessoa diz qual é sua religião.',
conferido:'31 de dezembro de 2026',
// ações: [texto, endereço, detalhe]
acoes:[
['Ligar 190','tel:190','Está acontecendo agora ou há risco'],
['Ligar 100','tel:100','Denúncia gratuita, 24 horas, todos os dias'],
['WhatsApp do Disque 100','https://wa.me/5561996110100','(61) 99611-0100']],
// partes: [título, [parágrafos], [[fonte, endereço]]]
partes:[
['O que é',[
'Racismo religioso é a violência ou a discriminação dirigida às religiões de matriz africana e a quem as pratica. O guia do Ministério da Igualdade Racial explica que o ataque não mira só a fé. Ele atinge também a origem africana, a ancestralidade, os símbolos e os territórios sagrados.',
'Pode ser uma ofensa, uma agressão, a destruição de um espaço ou a recusa de um serviço. Chamar essas religiões de coisa do diabo faz parte do mesmo problema.',
'O Disque 100 registrou 131 denúncias ligadas a religiões de matriz africana em 2023 e 325 em 2024. O próprio guia lembra que muitos casos nunca são registrados.'],
[['Ministério da Igualdade Racial · Guia de denúncias',GUIA]]],
['O que diz a lei',[
'A Constituição garante a liberdade de crença, o livre exercício dos cultos e a proteção aos locais de culto e às suas liturgias.',
'A Lei 7.716, de 1989, trata como crime praticar, induzir ou incitar a discriminação por religião. A pena é de um a três anos de reclusão e multa. Quando o crime é cometido em redes sociais ou outros meios de comunicação, vai de dois a cinco anos e multa.',
'Desde 2023, a mesma lei pune quem impede ou usa violência contra manifestações e práticas religiosas. O Código Penal também pune quem zomba de alguém em público por causa da crença, perturba um culto ou ofende publicamente um objeto sagrado.',
'O Estatuto da Igualdade Racial menciona diretamente as religiões de matriz africana. Ele garante, entre outros direitos, celebrar cerimônias, manter lugares de culto e usar artigos religiosos.',
'E os rituais com animais? Em 2019, o Supremo Tribunal Federal decidiu, por unanimidade, que uma lei gaúcha pode permitir o sacrifício ritual nos cultos de matriz africana.'],
[['Constituição · artigo 5º, inciso VI',PLANALTO+'constituicao/constituicao.htm'],['Lei 7.716/1989 · artigo 20',PLANALTO+'leis/l7716.htm'],['Código Penal · artigo 208',PLANALTO+'decreto-lei/del2848compilado.htm'],['Estatuto da Igualdade Racial · artigos 24 a 26',PLANALTO+'_ato2007-2010/2010/lei/l12288.htm'],['STF · Decisão de 28 de março de 2019','https://noticias.stf.jus.br/postsnoticias/stf-declara-constitucionalidade-de-lei-gaucha-que-permite-sacrificio-de-animais-em-rituais-religiosos/']]],
['Se está acontecendo agora',[
'Ligue 190 e peça a Polícia Militar. Tente não revidar, e fique no local só se estiver em segurança.',
'Se for possível, peça o contato de duas pessoas que viram o que aconteceu. Elas podem ajudar como testemunhas na delegacia.'],
[['Ministério da Igualdade Racial · Guia de denúncias',GUIA]]],
['Depois do ocorrido',[
'Guarde fotos, vídeos, mensagens e áudios. Anote o dia, a hora, o lugar e tudo o que ajude a identificar quem fez.',
'Se foi na internet, copie o link e faça uma captura da tela antes que a publicação seja apagada.',
'Registre um boletim de ocorrência. Algumas cidades têm delegacia especializada em crimes raciais. Onde não há, vale a delegacia mais próxima do local. Peça uma cópia do boletim.',
'Você também pode denunciar pelo Disque 100 ou pela plataforma Fala.BR. Qualquer pessoa pode denunciar, mesmo que não seja a vítima. Guarde o número do protocolo.',
'Ao contar o caso nas redes, não mostre nome, endereço, telefone nem documentos da vítima.'],
[['Gov.br · Como funciona o Disque 100','https://www.gov.br/pt-br/servicos/denunciar-violacao-de-direitos-humanos'],['Fala.BR','https://falabr.cgu.gov.br/'],['Ministério da Igualdade Racial · Guia de denúncias',GUIA]]],
['Duas datas',[
'Em 21 de janeiro, o Brasil lembra o combate à intolerância religiosa. O guia do governo relaciona a data a Mãe Gilda de Ogum, ialorixá baiana que morreu em janeiro de 2000, com a saúde abalada pelos ataques que sofreu.',
'Em 21 de março, celebra-se o Dia Nacional das Tradições das Raízes de Matrizes Africanas e Nações do Candomblé, criado por lei em 2023.'],
[['Lei 11.635/2007',PLANALTO+'_ato2007-2010/2007/lei/l11635.htm'],['Lei 14.519/2023',PLANALTO+'_ato2023-2026/2023/lei/L14519.htm']]]
]}

const embaralhar=(lista,sorte=Math.random)=>lista.map(x=>[sorte(),x]).sort((a,b)=>a[0]-b[0]).map(x=>x[1])
// Sorteia uma rodada. Cada pergunta sai com as opções misturadas.
const rodada=(quantas,sorte=Math.random)=>embaralhar(perguntas,sorte).slice(0,quantas).map(([pergunta,certa,b,c,explica,ler])=>({pergunta,certa,opcoes:embaralhar([certa,b,c],sorte),explica,ler}))
// Primeira visita: cinco leituras curtas para quem nunca teve contato.
// partes: [título, [parágrafos ou lista], [[texto, endereço ou número da aba do guia]], [chave da fonte em tradicoes.js ou [nome, endereço]]]
const CORREIO='https://www.correio24horas.com.br/salvador/de-trajes-a-servicos-saiba-quais-sao-as-regras-para-frequentar-um-terreiro-0825'
const visita={
titulo:'Primeira visita',
abre:'Nunca teve contato? Comece por aqui. Cinco leituras curtas.',
conferido:'1 de janeiro de 2027',
partes:[
['São várias religiões',[
'Povos africanos diferentes foram trazidos à força para o Brasil. Aqui, recriaram suas formas de crer, e muitas vezes elas se encontraram com saberes indígenas e com o catolicismo popular.',
'Por isso não existe uma religião afro-brasileira só. Há o Candomblé, a Umbanda, o Batuque no Rio Grande do Sul, o Tambor de Mina no Maranhão, a Jurema Sagrada no Nordeste e outras. Dentro de cada uma, as casas também têm seu próprio jeito.'],
[['Ver todas as tradições',0]],['mafro10','mafro12','oro4','voduns3','jurema1']],
['Candomblé e Umbanda',[
'As duas têm terreiros, cantos e uma vida em comunidade. E as duas podem cultuar orixás.',
'No Candomblé, as casas seguem nações, como Ketu, Jeje e Angola, com línguas e cantos próprios. O aprendizado vem aos poucos, com a iniciação e a convivência.',
'A Umbanda se formou no Brasil e reúne heranças africanas, indígenas, católicas e espíritas. Os cantos costumam ser em português. Nas giras, guias como caboclos e pretos-velhos conversam com as pessoas e dão orientação.',
'Uma não é melhor nem mais verdadeira que a outra.'],
[['Candomblé','#tradicao-candomble'],['Umbanda','#tradicao-umbanda'],['Nações do Candomblé','#nacoes']],['prandi3','prandi7','oro4',['Correio · Regras para frequentar um terreiro',CORREIO]]],
['Orixás e entidades',[
'Orixás são divindades de origem iorubá, como Oxum, Ogum e Iemanjá. Em casas de outras tradições, as divindades podem ser voduns ou inquices.',
'Entidades são espíritos que trabalham nos terreiros, como caboclos, pretos-velhos, boiadeiros e marinheiros. Muitas têm nome e uma história de vida para contar.',
'Um nome pode aparecer nos dois lados. Exu é um orixá, e também é como se chamam várias entidades da Umbanda e da Quimbanda. Não são a mesma coisa, e nenhum deles é o diabo.'],
[['Ver os orixás',3],['Ver as entidades',4],['Exu, o orixá','#orixa-exu'],['Exus, as entidades','#entidade-exus'],['Voduns','#voduns'],['Inquices','#inquices']],['prandi3','prandi7','mafro12']],
['Antes de visitar um terreiro',[
'O terreiro é um lugar sagrado. Chegue com o respeito que teria em qualquer templo.',
['<b>Antes de ir:</b> confirme o dia e pergunte se a atividade é aberta a visitantes.',
'<b>Roupa:</b> evite peças muito curtas. Muitas casas preferem branco ou roupa clara. Na dúvida, pergunte.',
'<b>Ao chegar:</b> diga que é sua primeira vez e pergunte onde ficar.',
'<b>Celular:</b> deixe no silencioso. Só fotografe ou grave se a casa permitir.',
'<b>Durante:</b> não entre onde não foi chamado. Algumas coisas são reservadas, e a resposta pode ser “isso não se conta”.'],
'Cada casa tem suas regras. A palavra de quem cuida dela vale mais que esta lista.'],
[],[['Correio · Regras para frequentar um terreiro, 21 de agosto de 2025',CORREIO]]],
['Respeito também é lei',[
'Terreiros são invadidos, e pessoas são ofendidas por causa da sua fé. Quando o alvo são as religiões de matriz africana, isso se chama racismo religioso.',
'A Constituição protege a liberdade de crença e os locais de culto. Discriminar alguém por causa da religião é crime.',
'Se acontecer agora, ligue 190. Para denunciar, ligue 100, de graça, a qualquer hora. Quem presenciou também pode denunciar.'],
[['Racismo religioso: entenda e saiba como denunciar',RACISMO]],
[['Ministério da Igualdade Racial · Guia de denúncias',GUIA],['Constituição · artigo 5º, inciso VI',PLANALTO+'constituicao/constituicao.htm'],['Lei 7.716/1989 · artigo 20',PLANALTO+'leis/l7716.htm']]]]}
// Palavras do glossário explicadas dentro dos textos: [palavra do glossário, formas que aparecem no texto].
// A inicial minúscula conta: "axé" entra, "Ilê Axé Opô Afonjá" não. Ficam de fora palavras com outro sentido
// em algumas páginas, como "doutrina", "mestre" e "assentamento".
const termos=[
['Abebé','abebé'],['Atabaque','atabaque','atabaques'],['Axé','axé'],['Babalaô','babalaô','babalaôs'],
['Babalorixá e ialorixá','babalorixá','babalorixás','ialorixá','ialorixás'],['Calunga','calunga'],['Cambone','cambone','cambones','cambono','cambonos'],
['Caruana','caruana','caruanas'],['Cidade da Jurema','cidade da Jurema'],['Congá','congá'],['Ebó','ebó','ebós'],
['Encantado','encantado','encantados'],['Equede','equede','equedes','ekedi','equedi'],['Falange','falange','falanges'],
['Gira','gira','giras'],['Inquice','inquice','inquices'],['Itã','itã','itãs'],['Linha Cruzada','Linha Cruzada'],
['Maracá','maracá','maracás'],['Nação','nação','nações'],['Ofá','ofá'],['Ogã','ogã','ogãs'],['Orixá','orixá','orixás'],
['Pajé','pajé','pajés'],['Ponto cantado','ponto cantado','pontos cantados'],['Racismo religioso','racismo religioso'],
['Terreiro','terreiro','terreiros'],['Toada','toada','toadas'],['Tobóssi','tobóssi','tobóssis'],['Vodum','vodum','voduns'],['Xirê','xirê']]
const palavraDaForma=new Map(termos.flatMap(([palavra,...formas])=>formas.map(f=>[f,palavra])))
// Separa o texto em pedaços: texto comum, ou {forma,palavra} na primeira vez de cada palavra ainda não vista.
function separarTermos(texto,vistas=[]){
 const busca=new RegExp('(^|[^\\p{L}-])('+[...palavraDaForma.keys()].join('|')+')(?![\\p{L}-])','gu')
 const novas=new Set(vistas),pedacos=[]
 let fim=0
 for(const achado of texto.matchAll(busca)){
  const forma=achado[2],palavra=palavraDaForma.get(forma),inicio=achado.index+achado[1].length
  // Em "o corpo se inclina e gira", gira é verbo.
  if(novas.has(palavra)||forma==='gira'&&texto.slice(0,inicio).endsWith(' e '))continue
  novas.add(palavra);pedacos.push(texto.slice(fim,inicio),{forma,palavra});fim=inicio+forma.length
 }
 return [...pedacos,texto.slice(fim)].filter(Boolean)
}
return {glossario,perguntas,racismo,visita,termos,separarTermos,rodada}
})()
if(typeof module!=='undefined')module.exports=Estudo
