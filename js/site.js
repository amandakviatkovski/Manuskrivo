// Menu, rodapé e montagem das páginas
const zap = (m) => `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(m)}`;
const pagina = document.body.dataset.pagina;
const $ = (id) => document.getElementById(id);
const cats = Object.entries(SERVICOS);
const atual = (p) => p===pagina ? ' aria-current="page"' : "";
const bt = (link, txt, fora=true) => `<a class="botao" href="${link}"${fora?' target="_blank" rel="noopener"':""}>${txt}<i>→</i></a>`;
const marca = (arq) => `<a class="logo" href="index.html"><img src="img/${arq}" alt="${SITE.nome}" onerror="this.replaceWith('${SITE.nome}')"></a>`;
const foto = (src, alt, c) => `<img class="${c}" src="${src}" alt="${alt}" onerror="this.style.visibility='hidden'">`;

// desenhos simples dos cartões
const linhas = (x,y,n,w) => Array.from({length:n},(_,i)=>`<rect x="${x}" y="${y+i*9}" width="${i===n-1?w*.6:w}" height="3" fill="#7e078f" opacity=".3"/>`).join("");
const arte = (i) => `<svg class="arte" viewBox="0 0 200 90" aria-hidden="true">${[
 `<rect x="55" y="12" width="90" height="66" fill="#fff"/>${linhas(65,23,5,70)}<rect x="95" y="40" width="34" height="7" fill="#d934f7"/>`,
 `<rect x="50" y="12" width="46" height="66" fill="#7e078f"/><rect x="104" y="12" width="46" height="66" fill="#fff"/>${linhas(111,24,5,32)}<rect x="58" y="24" width="30" height="6" fill="#bcf429"/>`,
 `<rect x="34" y="20" width="44" height="54" fill="#fff"/>${linhas(41,30,4,30)}<path d="M88 47h28m-8-8 8 8-8 8" stroke="#7e078f" stroke-width="3" fill="none"/><circle cx="148" cy="47" r="24" fill="#bcf429"/><path d="m137 47 8 8 14-16" stroke="#09030E" stroke-width="4" fill="none"/>`,
 `<rect x="45" y="18" width="80" height="34" rx="6" fill="#fff"/>${linhas(55,28,2,56)}<rect x="90" y="46" width="72" height="30" rx="6" fill="#d934f7"/><rect x="100" y="56" width="48" height="4" fill="#fff"/>`][i%4]}</svg>`;

const linkServ = (n) => `servicos.html#${encodeURIComponent(n)}`;
const colunas = (comArte) => cats.map(([c,itens],i)=>`<div>${comArte?arte(i):""}<h4>${c}</h4>${itens.map(s=>`<a href="${linkServ(c)}">${s[0]}</a>`).join("")}</div>`).join("");
const contato = `<a href="${zap("Olá! Quero saber mais.")}" target="_blank" rel="noopener">Contato</a>`;

$("topo").innerHTML = `<div class="area barra">${marca("logo.png")}<button aria-expanded="false">Menu</button><nav>
<a href="index.html"${atual("home")}>Início</a><div class="drop"><a href="servicos.html"${atual("servicos")}>Serviços ▾</a><div class="mega"><div class="area">${colunas(true)}</div></div></div>
<a href="autores.html"${atual("autores")}>Autores</a><a href="kits.html"${atual("kits")}>Kits prontos</a><a href="noticias.html"${atual("noticias")}>Notícias</a>${contato}${bt(zap("Olá! Quero um orçamento."),"Orçamento")}</nav></div>`;
$("topo").querySelector("button").onclick = (e) => e.target.setAttribute("aria-expanded", $("topo").classList.toggle("aberto"));
$("rodape").innerHTML = `<div class="area cols"><div>${marca("logo-claro.png")}<p>Ajudamos autores a transformar manuscritos em livros publicados.</p></div><div><h4>Links</h4><a href="index.html">Início</a><a href="autores.html">Autores</a><a href="kits.html">Kits prontos</a><a href="noticias.html">Notícias</a>${contato}${SITE.instagram?`<a href="${SITE.instagram}">Instagram</a>`:""}</div></div><div class="area cols">${colunas(false)}</div><p class="area">© ${new Date().getFullYear()} ${SITE.nome}</p>`;
document.title += " | " + SITE.nome;

const secao = (t, corpo, c="", sub="") => `<section class="${c}"><div class="area"><h2>${t}</h2>${sub?`<p>${sub}</p>`:""}${corpo}</div></section>`;
const resumo = (t) => t.split(/[.:]/)[0] + ".";
const cartoes = (filtro) => `<div class="grade">${cats.flatMap(([c,l],i)=>l.map((s,j)=>[c,s,i+j])).filter(x=>!filtro||x[0]===filtro).map(([c,[n,t,d],k])=>`<article class="card">${arte(k)}<h3>${n}</h3><p>${filtro===undefined?resumo(d):d}</p><small>${c}, ${t}</small>${filtro===undefined?`<a class="mais" href="${linkServ(c)}">Ver detalhes</a>`:bt(zap("Olá! Quero um orçamento de: "+n),"Pedir orçamento")}</article>`).join("")}</div>`;
const livros = () => `<div class="grade">${LIVROS.map(l=>`<article class="card">${foto(l.capa,l.titulo,"capa")}<h3>${l.titulo}</h3><p>${l.autor}</p>${l.link?`<a class="mais" href="${l.link}">Ver livro</a>`:""}</article>`).join("")}</div>`;
const autores = () => `<div class="grade autores">${AUTORES.map(a=>`<a ${a.link?`href="${a.link}"`:""} title="${a.bio}">${foto(a.foto,a.nome,"retrato")}<span>${a.nome}</span></a>`).join("")}</div>`;
const capaKit = (k) => k.imagem ? foto(k.imagem,k.titulo,"arte") : arte(KITS.indexOf(k));
const kits = () => `<div class="grade">${KITS.map((k,i)=>`<article class="card">${capaKit(k)}<h3>${k.titulo}</h3><p>${k.texto}</p>${k.link?bt(k.link,"Comprar"):"<small>Em breve</small>"}<a class="mais" href="kits.html#${i}">Detalhes</a></article>`).join("")}</div>`;
const etapas = () => `<section><div class="area passos"><div><h2>Como trabalhamos</h2><p>Você não precisa entender de publicação: cuidamos do caminho. Poesia tem prazo de conteúdo 50% menor e valor diferenciado, e a obra traduzida pode seguir as mesmas etapas.</p></div><ol>${ETAPAS.map((e,i)=>`<li class="card"><b>${i+1}</b><h3>${e}</h3>${arte(i)}</li>`).join("")}</ol></div></section>`;
const completo = `<section><div class="area"><div class="plano"><div><h2>Plano completo</h2><p>Edição, capa, publicação, tradução e divulgação em um só atendimento.</p>${bt(zap("Olá! Quero saber o valor do plano completo."),"Descobrir o valor")}</div><ul>${["Edição profissional","Diagramação e capa","Publicação","Tradução","Site do autor","Tráfego pago"].map(x=>`<li>${x}</li>`).join("")}</ul></div></div></section>`;
const abre = (t,p) => `<section class="abre"><div class="area"><h1>${t}</h1><p>${p}</p></div></section>`;

const paginas = {
 home: () => abre("Do manuscrito ao livro nas mãos do leitor","Edição, design, publicação e divulgação para escritores.") +
  secao("O que fazemos pelo seu livro", cartoes()) + secao("Livros que já lançamos", livros(),"suave") + etapas() +
  secao("Nossos autores", autores()) + secao("Compre kits prontos", kits()+`<p>${bt("kits.html","Ver todos os kits",false)}</p>`,"suave","Prefere fazer você mesmo? Guias e modelos para usar hoje.") + completo,
 servicos: () => { const f = decodeURIComponent(location.hash.slice(1)); const sel = SERVICOS[f] ? f : "";
  return secao("Todos os serviços", `<p class="chips">${["",...Object.keys(SERVICOS)].map(c=>`<a href="#${encodeURIComponent(c)}"${c===sel?' aria-current="true"':""}>${c||"Todos"}</a>`).join("")}</p>${cartoes(sel)}`) + completo; },
 autores: () => secao("Nossos autores", autores()) + secao("Livros lançados", livros(),"suave"),
 kits: () => { const h = location.hash.slice(1), k = h && KITS[h];
  return k ? secao(k.titulo, `<div class="detalhe">${capaKit(k)}<div><p>${k.texto}</p>${k.incluso?`<h3>O que está incluso</h3><ul>${k.incluso.map(x=>`<li>${x}</li>`).join("")}</ul>`:""}${k.link?bt(k.link,"Comprar agora"):"<p>Em breve</p>"}<p><a href="kits.html#">Ver todos os kits</a></p></div></div>`)
   : secao("Kits e guias para publicar o seu livro", kits(),"","Para baixar e usar."); },
 noticias: () => secao("Notícias", NOTICIAS.map(n=>`<details class="card"><summary>${n.titulo} <small>${n.data}</small></summary><p>${n.texto}</p></details>`).join(""))
};
const montar = () => $("conteudo").innerHTML = paginas[pagina]();
montar();
window.onhashchange = () => { montar(); scrollTo(0,0); };
