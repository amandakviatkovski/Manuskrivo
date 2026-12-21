// EDITE AQUI: nome, contatos e conteúdo do site
const SITE = {
  nome: "Nome da Editora",
  whatsapp: "5500000000000", // 55 + DDD + número, só dígitos
  instagram: "" // link completo (opcional)
};

// [nome, prazo, descrição]
const SERVICOS = {
  "Texto": [
    ["Avaliação do enredo (leitura crítica)", "5 min por página", "Um leitor especializado entrega um parecer sobre o que funciona e o que precisa ser reescrito, sem alterar o seu texto."],
    ["Edição de texto", "20 min por página", "O editor mexe direto no texto, sugerindo cortes e reescritas para deixá-lo envolvente e bem amarrado, respeitando a sua voz."],
    ["Revisão gramatical", "10 min por página", "Correção de desvios da norma culta e problemas mecânicos, sem mudar o estilo ou a estrutura das frases."]
  ],
  "Projeto do livro": [
    ["Diagramação", "5 min por página", "Formato e margens, tipografia e espaçamento, folha de rosto, sumário, capítulos e numeração, além do ajuste de viúvas, órfãs, imagens e notas."],
    ["ISBN, ficha catalográfica e código de barras", "3 a 5 dias", "Registros feitos depois da diagramação, quando a contagem de páginas está fechada."],
    ["Design da capa", "5 a 10 dias", "Capa para e-book ou livro físico, com 3 opções e 1 rodada de ajustes. Ajustes extras são cobrados à parte."]
  ],
  "Publicação e divulgação": [
    ["Publicação", "5 a 8 dias", "E-book ou físico na Amazon, ou físico na UICLAP, com descrição e tudo o que precisa."],
    ["Arte para redes sociais", "2 a 3 dias", "Peças para divulgar o seu livro."],
    ["Site do escritor (opcional)", "10 a 15 dias", "Essencial: uma página com o livro, o autor, links da Amazon e redes, e SEO básico. Site + blog: blog com categorias, fácil de escrever, e SEO avançado. Premium: tudo do Essencial e uma página para cada livro (a partir de 2 livros há custo adicional)."],
    ["Tráfego pago (opcional)", "Anúncio no ar em 2 a 4 dias", "Anúncios personalizados no Meta Ads e Pinterest Ads para ampliar o alcance. Taxas dos anúncios à parte."]
  ],
  "Tradução": [
    ["Tradução para inglês ou espanhol", "20 min por página", "Depois de traduzida, a obra pode passar por todo o processo editorial."]
  ]
};

const ETAPAS = ["Avaliação do enredo","Edição de texto","Revisão gramatical","Diagramação","Cadastro do livro","Capa","Publicação","Arte de divulgação","Site (opcional)","Tráfego pago (opcional)"];

// Troque os exemplos. Para adicionar, copie uma linha.
const LIVROS = [ {titulo:"Título do livro", autor:"Nome do autor", capa:"img/livro-1.jpg", link:""} ];
const AUTORES = [ {nome:"Nome do autor", bio:"Uma breve biografia.", foto:"img/autor-1.jpg", link:""} ];
const KITS = [ {titulo:"Guia: como fazer X", texto:"Descreva o que a pessoa vai aprender.", link:""} ];
const NOTICIAS = [ {titulo:"Primeira notícia", data:"21/12/2026", texto:"Escreva o texto aqui."} ];
