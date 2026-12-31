// Entrega o site já com título, descrição, imagem e texto de cada jogo: o Google lê e o link fica bonito no WhatsApp.
import { readFileSync } from "node:fs";
import { join } from "node:path";
const API = "https://www.clientprospect.online/api/traco", CASA = "https://gamehivefrontend.vercel.app", SITE = "https://www.veigasoftwares.com.br/gamehive/";
const base = readFileSync(join(process.cwd(), "public/index.html"), "utf8");
const e = (t) => String(t ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const img = (i) => (i?.startsWith("/") ? CASA + i : `${API}?hive=img&s=${i}`);
const ler = async (x) => { const r = await fetch(`${API}?${x}`, { signal: AbortSignal.timeout(7000) }); if (r.status === 404) return null; if (!r.ok) throw new Error("api " + r.status); return r.json(); };
const TELAS = { desafio: ["Desafio do dia | Game Hive", "Um desafio novo por dia, igual para todo mundo. Jogue no navegador e mantenha a sequência."], jogar: ["Jogue agora, sem instalar | Game Hive", "Fliperama do Game Hive: jogos grátis que abrem no navegador, com ranking do dia."], ranking: ["Ranking do dia | Game Hive", "As maiores pontuações do fliperama do Game Hive, de hoje e de sempre."], estudios: ["Para estúdios | Game Hive", "Publique o seu jogo, converse direto com quem quer comprar e fique com a venda toda."], favoritos: ["Favoritos | Game Hive", ""], jogos: ["Todos os jogos independentes | Game Hive", "Procure jogos independentes por tipo, plataforma e preço."], publicar: ["Publique o seu jogo no Game Hive", "Coloque o seu jogo na vitrine do Game Hive. Quem gostar compra direto com você, sem comissão."], "meus-jogos": ["Meus jogos | Game Hive", ""], termos: ["Regras e privacidade | Game Hive", "Como funciona o Game Hive, o que pode ser publicado e quais dados guardamos."] };

export default async function handler(req, res) {
  const { s, tela, mapa } = req.query; let t = "Game Hive: jogos independentes", d = "Descubra jogos independentes e jogue, baixe ou compre direto com quem fez. Tem um jogo? Coloque ele na vitrine.", url = SITE, capa = CASA + "/assets/og.jpg", corpo = "", ld = "", dados = null, status = 200, falhou = false;
  try {
    if (mapa) {
      const l = await ler("hive=loja"); res.setHeader("Content-Type", "application/xml; charset=utf-8"); res.setHeader("Cache-Control", "public, s-maxage=3600");
      return res.send(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${["", "jogos/", "jogar/", "desafio/", "ranking/", "estudios/", "publicar/", "termos/", ...l.jogos.map((j) => "jogo/?s=" + j.slug)].map((x) => `<url><loc>${e(SITE + x)}</loc></url>`).join("")}</urlset>`);
    }
    if (s) {
      dados = await ler("hive=jogo&s=" + encodeURIComponent(String(s).slice(0, 90)));
      if (!dados) { status = 404; t = "Jogo não encontrado | Game Hive"; }
      else { const j = dados.jogo; t = `${j.titulo}, de ${j.estudio} | Game Hive`; d = j.frase; url = `${SITE}jogo/?s=${j.slug}`; capa = img(j.capa); corpo = `<div class="w"><h1>${e(j.titulo)}</h1><p>${e(j.frase)}</p>${j.texto.split("\n").filter(Boolean).map((x) => `<p>${e(x)}</p>`).join("")}</div>`;
        ld = { "@context": "https://schema.org", "@type": "VideoGame", name: j.titulo, description: j.frase, image: capa, url, author: { "@type": "Organization", name: j.estudio }, ...(j.preco !== null && j.links[0] ? { offers: { "@type": "Offer", price: (j.preco / 100).toFixed(2), priceCurrency: "BRL", url: j.links[0] } } : {}) }; }
    } else if (tela) { [t, d] = TELAS[tela] || [t, d]; url = `${SITE}${tela}/`; if (tela === "jogos") dados = await ler("hive=loja"); }
    else { dados = await ler("hive=loja"); }
    if (dados?.jogos) corpo = `<div class="w"><h1>Jogos que ainda não ficaram famosos</h1><ul>${dados.jogos.slice(0, 100).map((j) => `<li><a href="/jogo/${e(j.slug)}">${e(j.titulo)}</a>: ${e(j.frase)}</li>`).join("")}</ul></div>`;
  } catch (x) { console.error("pagina", x.message); falhou = true; }
  const seguro = (o) => JSON.stringify(o).replace(/</g, "\\u003c").replace(/\u2028|\u2029/g, " ");
  const topo = `<title>${e(t)}</title><meta name="description" content="${e(d)}">${status === 404 || ["meus-jogos", "favoritos"].includes(tela) ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${e(url)}">`}<meta property="og:site_name" content="Game Hive"><meta property="og:type" content="website"><meta property="og:title" content="${e(t)}"><meta property="og:description" content="${e(d)}"><meta property="og:url" content="${e(url)}"><meta property="og:image" content="${e(capa)}"><meta name="twitter:card" content="summary_large_image">${ld ? `<script type="application/ld+json">${seguro(ld)}</script>` : ""}`;
  const h = base.replace(/<!--topo-->[\s\S]*<!--\/topo-->/, () => topo).replace("<!--corpo--><!--/corpo-->", () => corpo).replace('<script src="/assets/app.js', () => (dados ? `<script id="dados" type="application/json">${seguro(dados)}</script>` : "") + '<script src="/assets/app.js');
  res.setHeader("Content-Type", "text/html; charset=utf-8"); res.setHeader("Cache-Control", falhou || status !== 200 ? "no-store" : "public, max-age=0, s-maxage=30, stale-while-revalidate=300"); res.status(status).send(h);
}
