// Menu, rodapé e montagem das páginas
const zap = (msg) => `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(msg)}`;
const pagina = document.body.dataset.pagina;
const $ = (id) => document.getElementById(id);
const menu = [["servicos","Serviços"],["autores","Autores"],["kits","Kits prontos"],["noticias","Notícias"]];
const links = menu.map(([p,n]) => `<a href="${p}.html"${p===pagina?' aria-current="page"':''}>${n}</a>`).join("");
const contato = `<a href="${zap("Olá! Quero saber mais sobre os serviços.")}" target="_blank" rel="noopener">Contato</a>`;
const logo = `<a class="logo" href="index.html"><img src="img/logo.png" alt="${SITE.nome}" onerror="this.replaceWith('${SITE.nome}')"></a>`;

$("topo").innerHTML = `<div class="area barra">${logo}<button aria-expanded="false">Menu</button><nav>${links}${contato}</nav></div>`;
$("topo").querySelector("button").onclick = (e) => e.target.setAttribute("aria-expanded", $("topo").classList.toggle("aberto"));
$("rodape").innerHTML = `<div class="area barra">${logo}<nav>${links}${contato}${SITE.instagram?`<a href="${SITE.instagram}">Instagram</a>`:""}</nav></div><p class="area">© ${new Date().getFullYear()} ${SITE.nome}</p>`;
document.title += " | " + SITE.nome;

const secao = (titulo, corpo, classe="") => `<section class="${classe}"><div class="area"><h2>${titulo}</h2>${corpo}</div></section>`;
const botao = (link, texto) => link ? `<a class="botao" href="${link}" target="_blank" rel="noopener">${texto}</a>` : "";
const foto = (src, alt, c="") => `<img class="${c}" src="${src}" alt="${alt}" onerror="this.style.visibility='hidden'">`;
const livros = () => `<div class="grade">${LIVROS.map(l=>`<article>${foto(l.capa,l.titulo,"capa")}<h3>${l.titulo}</h3><p>${l.autor}</p>${botao(l.link,"Ver livro")}</article>`).join("")}</div>`;
const autores = () => `<div class="grade">${AUTORES.map(a=>`<article>${foto(a.foto,a.nome,"retrato")}<h3>${a.nome}</h3><p>${a.bio}</p>${botao(a.link,"Conhecer o trabalho")}</article>`).join("")}</div>`;
const kits = () => `<div class="grade">${KITS.map(k=>`<article class="caixa"><h3>${k.titulo}</h3><p>${k.texto}</p>${k.link?botao(k.link,"Comprar"):"<p><strong>Em breve</strong></p>"}</article>`).join("")}</div>`;
const servicos = () => Object.entries(SERVICOS).map(([cat,itens])=>secao(cat, itens.map(([n,t,d])=>`<details><summary>${n}<span>${t}</span></summary><p>${d}</p>${botao(zap("Olá! Quero um orçamento de: "+n),"Pedir orçamento")}</details>`).join(""))).join("");
const cta = secao("Seu manuscrito merece virar livro", `<p>Conte em que etapa você está e montamos o orçamento.</p>${botao(zap("Olá! Quero publicar meu livro."),"Falar no WhatsApp")}`, "cta");
const abre = (t, p) => `<section class="abre"><div class="area"><h1>${t}</h1><p>${p}</p></div></section>`;

const paginas = {
  home: () => abre("Do manuscrito ao livro nas mãos do leitor", "Edição, revisão, diagramação, capa, publicação e divulgação para escritores.") +
    secao("Serviços que oferecemos", `<div class="grade">${Object.entries(SERVICOS).map(([c,i])=>`<article class="caixa"><h3>${c}</h3><p>${i.map(x=>x[0]).join(", ")}.</p></article>`).join("")}</div><p>${botao("servicos.html","Ver todos os serviços").replace(' target="_blank" rel="noopener"','')}</p>`) +
    secao("Como trabalhamos", `<ol>${ETAPAS.map(e=>`<li>${e}</li>`).join("")}</ol><p>Quer traduzir? A obra traduzida pode seguir o mesmo caminho. Livros de poesia têm prazo de conteúdo 50% menor e valor diferenciado.</p>`, "roxo") +
    secao("Livros que já lançamos", livros()) + secao("Nossos autores", autores()) + secao("Kits prontos", kits()) + cta,
  servicos: () => abre("Serviços", "Toque em um serviço para ver os detalhes. Os prazos variam com o tamanho da obra.") + servicos() + cta,
  autores: () => abre("Autores", "Quem publica com a gente.") + secao("Nossos autores", autores()) + secao("Livros lançados", livros()) + cta,
  kits: () => abre("Kits prontos", "Produtos digitais e guias práticos para resolver rápido.") + secao("Escolha o seu", kits()),
  noticias: () => abre("Notícias", "Novidades, lançamentos e dicas para escritores.") + secao("Últimas publicações", NOTICIAS.map(n=>`<details><summary>${n.titulo}<span>${n.data}</span></summary><p>${n.texto}</p></details>`).join(""))
};
$("conteudo").innerHTML = paginas[pagina]();
