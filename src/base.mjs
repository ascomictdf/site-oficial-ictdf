// Peças compartilhadas por todas as páginas
import { readFileSync } from 'node:fs';
import { identificacao as ID, contato as C } from './dados.mjs';
const IMG = JSON.parse(readFileSync(new URL('./imagens.json', import.meta.url)));

export const seta = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12h18M14 5l7 7-7 7"/></svg>';
export const diag = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 19 19 5M8 5h11v11"/></svg>';
const ext = (h) => (/^https?:/.test(h) ? ' target="_blank" rel="noopener"' : '');
export const btn = (h, t, c = '', x = '') => `<a class="btn ${c}" href="${h}"${ext(h)} ${x}><span>${t}</span><i>${seta}</i></a>`;
export const lk = (h, t) => `<a class="lk" href="${h}"${ext(h)}>${t} ${diag}</a>`;

// título com palavras que sobem; [[palavra]] vira etiqueta da marca
export const tit = (n, t, c = '') => {
  let i = 0;
  const h = t.split(/(\[\[.+?\]\]| |<br>)/).filter(Boolean).map((p) => (p === ' ' || p === '<br>' ? p : `<span class="w"><i style="--i:${i++}"${p.startsWith('[[') ? ' class="tag"' : ''}>${p.replace(/\[\[|\]\]/g, '')}</i></span>`)).join('');
  return `<h${n} class="tit ${c}">${h}</h${n}>`;
};
export const ecg = (d = 1) => `<div class="ecg" style="--d:${d}" aria-hidden="true"><svg viewBox="0 0 150 70"><path d="M0 35H28L44 8 62 62 80 20 92 44 100 35H150"/></svg></div>`;

export const foto = (n, alt, { ar, lazy = true, sz = '(min-width:900px) 50vw, 100vw' } = {}) => {
  const [w, h] = IMG[n]; const p = Math.round(760 * Math.min(1, w / h));
  return `<img src="assets/img/${n}.webp" srcset="assets/img/${n}-p.webp ${p}w, assets/img/${n}.webp ${w}w" sizes="${sz}" width="${w}" height="${h}" alt="${alt}"${lazy ? ' loading="lazy"' : ' fetchpriority="high"'}${ar ? ` style="aspect-ratio:${ar}"` : ''}>`;
};
export const mold = (n, alt, ar = '4/3', o) => `<figure class="mold" style="--ar:${ar}">${foto(n, alt, o)}</figure>`;

// foto de abertura, limpa, sem moldura
export const figura = (n, alt, ar = '4/3') => `<figure class="figura" style="--ar:${ar}">${foto(n, alt, { lazy: false })}</figure>`;

// mosaico: recortes geométricos nas cores da marca, inspirados no símbolo sem reproduzi-lo
const F = ['<path d="M0 0H10A10 10 0 0 1 0 10Z"/>', '<path d="M0 0H10L0 10Z"/>', '<path d="M0 5A5 5 0 0 1 10 5Z"/>', '<circle cx="5" cy="5" r="3.4"/>', '<path d="M0 0H10A10 10 0 0 1 0 10Z"/>'];
// f1 vermelho, f2 marrom, f3 coral, f4 bege, f5 branco, f7 coral claro
const TONS = { cor: [[4, 3], [7, 1], [3, 4], [4, 2], [5, 3], [7, 2], [4, 1], [3, 7], [5, 4], [1, 4]], verm: [[1, 2], [2, 1], [1, 1], [1, 2]] };
export const mos = (c, l, sem = 1, { tom = 'cor', est = '' } = {}) => {
  let s = sem * 7919 + 13; const r = () => (s = (s * 16807) % 2147483647) / 2147483647; let o = '', i = 0; r(); r();
  for (let y = 0; y < l; y++) for (let x = 0; x < c; x++) {
    const [a, b] = TONS[tom][r() * TONS[tom].length | 0], k = F[r() * F.length | 0], g = (r() * 4 | 0) * 90;
    o += `<div class="t" style="--i:${i++};grid-area:${y + 1}/${x + 1}"><svg viewBox="0 0 10 10" style="--a:${g}deg"><path class="f${a}" d="M0 0H10V10H0Z"/><g class="f${b}">${k}</g></svg></div>`;
  }
  return `<div class="mos" style="--c:${c};--l:${l};${est}" aria-hidden="true">${o}</div>`;
};
export const mini = (i = 0) => { const P = [[7, 1, 0], [7, 3, 1], [4, 3, 2], [7, 2, 3], [4, 2, 0], [3, 7, 1]][i % 6]; return `<svg viewBox="0 0 10 10" aria-hidden="true"><path class="f${P[0]}" d="M0 0H10V10H0Z"/><g class="f${P[1]}">${F[P[2]]}</g></svg>`; };

export const sec = (c, h, id = '') => `<section class="sec ${c}"${id ? ` id="${id}"` : ''}><div class="wrap">${h}</div></section>`;
export const lista = (a, c = 'li') => `<ul class="${c}">${a.map((x, i) => `<li style="--i:${i}">${c === 'ms' ? mini(i) : ''}<span>${x}</span></li>`).join('')}</ul>`;
export const faq = (a) => `<div data-r>${a.map(([q, r, s]) => `<details name="faq"><summary>${q}${s ? `<small>${s}</small>` : ''}</summary><div>${r}</div></details>`).join('')}</div>`;
// etapas numeradas: a linha avança e acende cada quadro
export const etapas = (titulo, a, extra = '') => `<section class="sec jor bg-bege"${extra}><div class="wrap">${tit(2, titulo)}<ol class="trilho">${a.map(([t, p, k], i) => `<li style="${k};--i:${i}"><span class="n" aria-hidden="true">${i + 1}</span><div><h3>${t}</h3><p>${p}</p></div></li>`).join('')}</ol></div></section>`;
export const abas = (id, a) => `<div class="tabs"><div role="tablist">${a.map(([k, t], i) => `<button role="tab" type="button" id="t-${k}" aria-controls="${k}" aria-selected="${!i}" tabindex="${i ? -1 : 0}">${t}</button>`).join('')}</div>${a.map(([k, , h], i) => `<div role="tabpanel" id="${k}" aria-labelledby="t-${k}"${i ? ' hidden' : ''}>${h}</div>`).join('')}</div>`;

// campos: [rótulo, tipo|opções[], obrigatório, atributos extras]
let nf = 0;
export const form = ({ titulo, canal = 'whats', para = C.whats, botao, campos, nota, grade = true }) => {
  const f = ++nf;
  return `<form class="${grade ? 'g' : ''}" data-canal="${canal}" data-para="${para}" data-titulo="${titulo}">${campos.map(([r, t, ob = true, x = ''], i) => {
    const a = `id="c${f}-${i}" data-rot="${r}" ${ob ? 'required' : ''} ${x}`;
    const c = Array.isArray(t) ? `<select ${a}><option value="">Selecione</option>${t.map((o) => `<option>${o}</option>`).join('')}</select>` : t === 'area' ? `<textarea rows="3" ${a}></textarea>` : `<input type="${t}" ${a}>`;
    return `<label class="${t === 'area' ? 'full' : ''}" for="c${f}-${i}">${r}${ob ? '' : ' (opcional)'}${c}</label>`;
  }).join('')}<div class="full"><button class="btn" type="submit"><span>${botao}</span><i>${seta}</i></button></div><p class="nota full">${nota}</p><p class="retorno full" role="status"></p></form>`;
};

const coracao = `<div class="cor" aria-hidden="true"><svg viewBox="0 0 400 340"><defs><pattern id="hc" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0V9" stroke="#EB5D48" stroke-width="4"/></pattern></defs><g class="bate"><path d="M200 320 52 172A84 84 0 0 1 200 82 84 84 0 0 1 348 172Z" fill="url(#hc)"/></g><path class="lin" d="M10 190H138L160 130 188 262 214 156 230 206 240 190H390"/></svg></div>`;
export const fim = (t, p, a, cor = 'bg-rosa') => `<section class="sec fim ${cor}"><div class="wrap"><div>${tit(2, t)}<p class="lead" style="margin-top:22px" data-r>${p}</p><div class="acoes" data-r>${a}</div></div>${coracao}</div></section>`;
export const capa = (t, p, { sem = 3, a = '', cor = 'bg-bege', tom, f } = {}) => `<section class="capa sec ${cor}"><div class="wrap"><div>${tit(1, t)}<p class="lead" data-r>${p}</p>${a ? `<div class="acoes" data-r style="--i:2">${a}</div>` : ''}</div>${f ? figura(f.n, f.alt) : mos(4, 4, sem, { tom })}</div></section>`;

const NAV = [
  ['Sobre o ICTDF', [['Quem Somos', 'quem-somos'], ['Transparência', 'transparencia']]],
  ['Serviços', [['Consultas e Exames', 'pre-marcacao-de-consultas-e-exames'], ['Solicitação de Prontuário', 'solicitacao-de-prontuario'], ['Transplantes e Cardiologia', 'transplantes-e-cardiologia'], ['Convênio', 'convenio'], ['Agendamento SUS', 'agendamento-sus']]],
  ['Ensino', [['Nossos Cursos', 'nossos-cursos'], ['ACLS: Suporte Avançado', 'acls'], ['BLS: Suporte Básico', 'bls'], ['Complementação Médica 2027', 'edital']]],
  ['Pesquisa', 'pesquisa'], ['Imprensa', 'imprensa'], ['Simpósio', 'simposio'],
];
const nav = (at) => `<nav class="nav" id="nav" aria-label="Principal"><ul>${NAV.map(([t, x]) => Array.isArray(x)
  ? `<li class="${x.some(([, h]) => h === at) ? 'at' : ''}"><button type="button" aria-expanded="false">${t}<svg viewBox="0 0 10 10" aria-hidden="true"><path d="M1 3l4 4 4-4"/></svg></button><ul class="sub">${x.map(([n, h]) => `<li><a href="${h}.html"${h === at ? ' aria-current="page"' : ''}>${n}</a></li>`).join('')}</ul></li>`
  : `<li class="${x === at ? 'at' : ''}"><a href="${x}.html"${x === at ? ' aria-current="page"' : ''}>${t}</a></li>`).join('')}<li><a class="cta" href="contato.html">Fale Conosco</a></li></ul></nav>`;

const rodape = () => `<footer class="rod"><div class="wrap"><div class="g"><div><img class="logo" src="assets/img/logo-ictdf.webp" width="980" height="321" alt="Instituto de Cardiologia e Transplantes do Distrito Federal, Fundação Universitária de Cardiologia" loading="lazy"><p>St. Sudoeste, Cruzeiro<br>Brasília, DF, 70673-900</p><p style="margin-top:14px" class="nota">Endereço postal: Caixa Postal nº 16.675, SHCES QD. 401, Bloco C, Loja 08, Cruzeiro Novo, Brasília/DF, CEP 70650-980</p></div>
<div><h2>Atendimento</h2><ul><li><a href="tel:${C.tel}">${C.telTxt}</a></li><li><a href="https://wa.me/${C.whats}" target="_blank" rel="noopener">WhatsApp ${C.whatsTxt}</a></li><li><a href="mailto:ouvidoria@ictdf.org.br">ouvidoria@ictdf.org.br</a></li><li><a href="contato.html">Fale com um setor</a></li></ul></div>
<div><h2>Instituição</h2><ul><li><a href="transparencia.html">Transparência</a></li><li><a href="https://icdf.empregare.com/pt-br/vagas" target="_blank" rel="noopener">Trabalhe conosco</a></li><li><a href="http://rh.cardiologia.org.br/WebCenter2/" target="_blank" rel="noopener">Espaço do colaborador</a></li><li><a href="politica-de-privacidade.html">Política de Privacidade</a></li><li><a href="termos-de-uso.html">Termos de Uso</a></li></ul></div>
<div><h2>Acompanhe</h2><ul><li><a href="https://www.instagram.com/ictdf_" target="_blank" rel="noopener">Instagram @ictdf_</a></li><li><a href="https://www.facebook.com/ICTDF.FUC/" target="_blank" rel="noopener">Facebook</a></li><li><a href="https://youtube.com/@ictdf" target="_blank" rel="noopener">YouTube</a></li><li><a href="https://linkedin.com/company/ictdf" target="_blank" rel="noopener">LinkedIn</a></li></ul></div></div>
<div class="id"><p>Instituto de Cardiologia e Transplantes do Distrito Federal.${ID.registroHospital ? ` ${ID.registroHospital}` : ''}</p>${ID.diretorTecnico ? `<p>Diretor técnico médico: ${[ID.diretorTecnico, ID.crm, ID.rqe].filter(Boolean).join(' · ')}</p>` : ''}<p>As informações deste site têm caráter educativo e não substituem a consulta médica.</p></div></div></footer>`;

export const pagina = ({ slug, titulo, desc, corpo, barra = '', ld, tema = '' }) => `<!doctype html>
<html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${titulo}</title><meta name="description" content="${desc}">
<link rel="canonical" href="https://ictdf.org.br/${slug === 'index' ? '' : slug}"><meta property="og:type" content="website"><meta property="og:locale" content="pt_BR"><meta property="og:site_name" content="ICTDF"><meta property="og:title" content="${titulo}"><meta property="og:description" content="${desc}"><meta property="og:image" content="https://ictdf.org.br/assets/img/og.jpg"><meta name="theme-color" content="#FFFFFF">
<link rel="icon" href="assets/img/favicon.svg" type="image/svg+xml"><link rel="preload" href="assets/fonts/archivo-roman.woff2" as="font" type="font/woff2" crossorigin><link rel="stylesheet" href="assets/site.css"><script>document.documentElement.classList.add('js')</script>${ld ? `<script type="application/ld+json">${JSON.stringify(ld)}</script>` : ''}</head>
<body class="${barra ? 'tem-barra' : ''}"><a class="pular" href="#conteudo">Ir para o conteúdo</a>
<header class="topo"><div class="wrap"><a class="logo" href="index.html"><img src="assets/img/logo-ictdf.webp" width="980" height="321" alt="ICTDF, página inicial"></a>${nav(slug)}<button class="menu" type="button" aria-label="Menu" aria-controls="nav" aria-expanded="false"><span></span></button></div><div class="prog"></div></header>
<main id="conteudo"${tema ? ` class="${tema}"` : ''}>${corpo}</main>${rodape()}${barra}
<a class="zap" href="https://wa.me/${C.whats}" target="_blank" rel="noopener" aria-label="Fale conosco no WhatsApp"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15L2 22l5.2-1.4A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-3-.2-.3A8.2 8.2 0 1 1 12 20.200Zm4.500-6.100c-.2-.1-1.500-.7-1.700-.8s-.4-.1-.6.100-.6.8-.8 1-.3.2-.5.100a6.700 6.700 0 0 1-3.300-2.900c-.3-.4.2-.4.700-1.300a.5.5 0 0 0 0-.4l-.8-1.800c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.300 3 3 0 0 0-.9 2.200 5.200 5.200 0 0 0 1.100 2.700 11.800 11.800 0 0 0 4.500 4c1.700.7 2.300.8 3.200.6a2.700 2.700 0 0 0 1.800-1.200 2.200 2.200 0 0 0 .1-1.200c0-.2-.2-.2-.5-.4Z"/></svg></a>
<script src="assets/site.js" defer></script></body></html>`;
