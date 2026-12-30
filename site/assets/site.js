/* ICTDF · comportamento e animações (sem dependências) */
(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const calmo = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const larga = matchMedia('(min-width:960px)');

  /* menu */
  const topo = $('.topo');
  $('.menu').onclick = (e) => {
    const a = topo.classList.toggle('aberto');
    e.currentTarget.setAttribute('aria-expanded', a);
    document.body.style.overflow = a ? 'hidden' : '';
  };
  $$('.nav button').forEach((b) => (b.onclick = () => {
    const li = b.parentElement, v = !li.classList.contains('ab');
    $$('.nav .ab').forEach((x) => { x.classList.remove('ab'); $('button', x).setAttribute('aria-expanded', false); });
    li.classList.toggle('ab', v); b.setAttribute('aria-expanded', v);
  }));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') $$('.nav .ab').forEach((x) => { x.classList.remove('ab'); $('button', x).setAttribute('aria-expanded', false); }); });
  document.addEventListener('click', (e) => { if (!e.target.closest('.nav')) $$('.nav .ab').forEach((x) => { x.classList.remove('ab'); $('button', x).setAttribute('aria-expanded', false); }); });

  /* entradas */
  const conta = (el) => {
    const alvo = +el.dataset.n, t0 = performance.now(), dur = 1700, f = (n) => Math.round(n).toLocaleString('pt-BR');
    if (calmo) { el.textContent = f(alvo); return; }
    const passo = (t) => { const p = Math.min(1, Math.max(0, (t - t0) / dur)); el.textContent = f(alvo * (1 - (1 - p) ** 4)); if (p < 1) requestAnimationFrame(passo); };
    requestAnimationFrame(passo);
    setTimeout(() => (el.textContent = f(alvo)), dur + 400);
  };
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    if (!e.isIntersecting && e.boundingClientRect.top > 0) return; // quem rola rápido também vê tudo
    e.target.classList.add('on'); io.unobserve(e.target);
    if (e.target.dataset.n) conta(e.target);
  }), { threshold: 0, rootMargin: '0px 0px -10% 0px' });
  $$('[data-r],.tit,.ecg,.mos,.mold,.fx,.li,[data-n]').forEach((el) => io.observe(el));

  /* letreiro parado: mostra cada nome uma vez só */
  if (calmo) $$('.mq div').forEach((d) => { const v = new Set(); $$('span', d).forEach((s) => (v.has(s.textContent) ? s.remove() : v.add(s.textContent))); });

  /* mosaico vivo: peças giram sozinhas e sob o cursor */
  if (!calmo) {
    const gira = (t) => { const s = t.firstElementChild; const a = (+(s.dataset.a || parseInt(s.style.getPropertyValue('--a')) || 0)) + 90; s.dataset.a = a; s.style.setProperty('--a', a + 'deg'); };
    $$('.mos').forEach((m) => {
      const ts = $$('.t', m); if (!ts.length) return; let vis = false;
      new IntersectionObserver(([e]) => (vis = e.isIntersecting)).observe(m);
      setInterval(() => vis && !document.hidden && gira(ts[Math.random() * ts.length | 0]), 900);
      m.addEventListener('pointerover', (e) => { const t = e.target.closest('.t'); if (t) gira(t); });
    });
  }

  /* rolagem: progresso, jornada horizontal, história */
  const prog = $('.prog'), jor = $$('.jor'), hist = $$('.hist'), barra = $('.barra'), hero = $('.chero,.bhero'), insc = $('#inscricao');
  const rola = () => {
    const y = scrollY, H = document.documentElement.scrollHeight - innerHeight;
    prog.style.setProperty('--p', H > 0 ? y / H : 0);
    jor.forEach((j) => {
      const t = $('.trilho', j); if (!larga.matches || calmo) { t.style.transform = ''; return; }
      const r = j.getBoundingClientRect(), p = Math.min(1, Math.max(0, (topo.offsetHeight - r.top) / (r.height - innerHeight)));
      t.style.transform = `translate3d(${-p * (t.scrollWidth - innerWidth)}px,0,0)`;
    });
    hist.forEach((h) => {
      const a = $$('article', h), im = $$('.fig img', h), ref = innerHeight * .55; let k = 0;
      a.forEach((x, i) => { if (x.getBoundingClientRect().top < ref) k = i; });
      a.forEach((x, i) => x.classList.toggle('v', i === k)); im.forEach((x, i) => x.classList.toggle('v', i <= k));
    });
    if (barra) { const f = insc.getBoundingClientRect(); barra.classList.toggle('v', hero.getBoundingClientRect().bottom < 80 && !(f.top < innerHeight * .8 && f.bottom > 0)); }
  };
  let tk = 0; const pede = () => { if (!tk) tk = requestAnimationFrame(() => { tk = 0; rola(); }); };
  addEventListener('scroll', pede, { passive: true }); addEventListener('resize', pede); rola();

  /* abas */
  $$('.tabs').forEach((c) => {
    const ts = $$('[role=tab]', c);
    const abre = (t, foco) => { ts.forEach((x) => { const s = x === t; x.setAttribute('aria-selected', s); x.tabIndex = s ? 0 : -1; $('#' + x.getAttribute('aria-controls')).hidden = !s; }); if (foco) t.focus(); $$('[data-r],.li,.fx', c).forEach((x) => x.classList.add('on')); };
    ts.forEach((t, i) => { t.onclick = () => abre(t); t.onkeydown = (e) => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) abre(ts[(i + d + ts.length) % ts.length], true); }; });
    const h = ts.find((t) => '#' + t.getAttribute('aria-controls') === location.hash); if (h) abre(h);
  });

  /* busca em listas (exames e convênios) */
  const limpo = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  $$('[data-busca]').forEach((i) => {
    const l = $$(i.dataset.busca), v = $('#' + i.id + '-v');
    i.oninput = () => { let n = 0; l.forEach((x) => { const ok = limpo(x.textContent).includes(limpo(i.value.trim())); x.hidden = !ok; n += ok; }); v.textContent = n ? '' : 'Nenhum resultado. Ligue para (61) 3451-1000 para confirmar.'; };
  });

  /* formulários: montam a mensagem e abrem o canal oficial; nada é gravado aqui */
  $$('form[data-canal]').forEach((f) => (f.onsubmit = (e) => {
    e.preventDefault();
    const l = [f.dataset.titulo, ''];
    $$('input,select,textarea', f).forEach((c) => { if (c.value.trim()) l.push(`${c.dataset.rot}: ${c.type === 'date' ? c.value.split('-').reverse().join('/') : c.value.trim()}`); });
    const txt = encodeURIComponent(l.join('\n')), mail = f.dataset.canal === 'mail';
    const url = mail ? `mailto:${f.dataset.para}?subject=${encodeURIComponent(f.dataset.titulo)}&body=${txt}` : `https://wa.me/${f.dataset.para}?text=${txt}`;
    if (mail) location.href = url; else window.open(url, '_blank', 'noopener');
    $('.retorno', f).textContent = mail ? 'Abrimos seu e-mail com a mensagem pronta. Anexe os documentos e toque em enviar para concluir.' : 'Abrimos o WhatsApp com a mensagem pronta. Toque em enviar por lá para concluir.';
  }));
  $$('[data-perfil]').forEach((b) => b.addEventListener('click', () => { const s = $('#inscricao select'); if (s) s.value = b.dataset.perfil; }));

  /* ---------- monitor de ECG ---------- */
  const g = (x, m, s, a) => a * Math.exp(-((x - m) ** 2) / (2 * s * s));
  const qrs = (p) => g(p, .16, .025, .13) + g(p, .27, .009, -.14) + g(p, .3, .011, 1) + g(p, .335, .011, -.3) + g(p, .55, .045, .24);
  const R = {
    sinusal: (t) => qrs((t * 1.2) % 1),
    aesp: (t) => qrs((t * 1.05) % 1) * .72,
    fv: (t) => .42 * Math.sin(t * 27 + 2 * Math.sin(t * 2.3)) * (0.75 + .5 * Math.sin(t * 1.7)) + .26 * Math.sin(t * 39 + 1.6 * Math.sin(t * 3.1)) + .14 * Math.sin(t * 61),
    tv: (t) => { const p = (t * 3) % 1; return p < .42 ? -.75 + 1.65 * Math.sin(p / .42 * Math.PI / 2) : .9 - 1.65 * Math.sin((p - .42) / .58 * Math.PI / 2); },
    assistolia: (t) => .02 * Math.sin(t * 1.3) + .012 * Math.sin(t * 5),
  };
  class Monitor {
    constructor(c) {
      this.c = c; this.x = c.getContext('2d'); this.r = c.dataset.ritmo || 'sinusal'; this.cy = +(c.dataset.cy || .5); this.cor = c.dataset.cor || '#ECE3D1'; this.vis = false; this.off = 0;
      new ResizeObserver(() => { const d = Math.min(devicePixelRatio || 1, 2), b = c.getBoundingClientRect(); this.w = b.width; this.h = b.height; c.width = b.width * d; c.height = b.height * d; this.x.setTransform(d, 0, 0, d, 0, 0);
        const ch = c.closest('.chero'); // na abertura, o traçado ocupa só o vão entre título e texto
        if (ch) { const a = $('h1', ch).getBoundingClientRect().bottom, z = $('.pe', ch).getBoundingClientRect().top; this.amp = (z - a) * .62; this.cy = (a + (z - a) * .76 - b.top) / b.height; } this.des(3); }).observe(c);
      new IntersectionObserver(([e]) => { const v = this.vis; this.vis = e.isIntersecting; if (this.vis && !v && !calmo) requestAnimationFrame(this.q); }).observe(c);
      this.q = (t) => { if (!this.vis) return; this.des(t / 1000 - this.off); requestAnimationFrame(this.q); };
    }
    muda(r) { this.r = r; this.off = performance.now() / 1000; if (calmo) this.des(6); }
    des(t) {
      const { x, w, h } = this; if (!w) return; const vel = 150, span = w / vel, amp = this.amp || Math.min(h * +(this.c.dataset.amp || .3), 150), y0 = h * this.cy, cab = (t % span) * vel, base = Math.floor(t / span) * span, f = R[this.r];
      x.clearRect(0, 0, w, h); x.lineWidth = 4; x.lineJoin = 'miter'; x.miterLimit = 3; x.strokeStyle = this.cor;
      const tr = (a, b, o) => { x.beginPath(); for (let i = a; i <= b; i += 1.5) { const y = y0 - f(Math.max(0, i / vel + o)) * amp; i === a ? x.moveTo(i, y) : x.lineTo(i, y); } x.stroke(); };
      if (calmo) { tr(0, w, 0); return; }
      tr(0, cab, base); if (base > 0 && cab + 46 < w) tr(cab + 46, w, base - span);
      x.fillStyle = '#fff'; x.fillRect(cab - 6, y0 - f(t) * amp - 6, 12, 12);
    }
  }
  const mons = new Map($$('.mon canvas').map((c) => [c, new Monitor(c)]));

  /* desafio dos ritmos (ACLS) */
  const qz = $('.quiz');
  if (qz) {
    const P = [
      ['fv', true, 'Fibrilação ventricular', 'Traçado caótico, sem QRS definido. É ritmo chocável.'],
      ['assistolia', false, 'Assistolia', 'Sem atividade elétrica organizada. O choque não é indicado.'],
      ['tv', true, 'Taquicardia ventricular sem pulso', 'QRS largo, rápido e regular em paciente sem pulso. É ritmo chocável.'],
      ['aesp', false, 'Atividade elétrica sem pulso', 'Há ritmo organizado na tela, mas não há pulso. O choque não é indicado.'],
    ];
    const m = mons.get($('canvas', qz)), l = $('.lado', qz), car = $('.carimbo', qz); let i = 0, ac = 0; const rs = [];
    const pts = () => `<div class="pts" aria-hidden="true">${P.map((_, k) => `<i class="${rs[k] === undefined ? '' : rs[k] ? 'ok' : 'no'}"></i>`).join('')}</div>`;
    const perg = () => {
      car.hidden = true; m.muda(P[i][0]);
      l.innerHTML = `${pts()}<h3>Ritmo ${i + 1} de ${P.length}: chocável ou não?</h3><p>Paciente sem resposta e <b>sem pulso</b>. Olhe o traçado e decida.</p><div class="ops"><button type="button" data-v="1">Chocável</button><button type="button" data-v="0">Não chocável</button></div>`;
      $$('.ops button', l).forEach((b) => (b.onclick = () => resp(b.dataset.v === '1')));
    };
    const resp = (v) => {
      const [, ch, nome, txt] = P[i], ok = v === ch; rs[i] = ok; ac += ok;
      car.textContent = ch ? 'Chocável' : 'Não chocável'; car.hidden = false;
      l.innerHTML = `${pts()}<h3 tabindex="-1">${ok ? 'Isso mesmo.' : 'Ainda não.'} ${nome}.</h3><p>${txt}</p><button type="button" class="btn"><span>${i < P.length - 1 ? 'Próximo ritmo' : 'Ver meu resultado'}</span><i><svg viewBox="0 0 24 24"><path d="M3 12h18M14 5l7 7-7 7"/></svg></i></button>`;
      $('h3', l).focus({ preventScroll: true }); $('.btn', l).onclick = () => { i++; i < P.length ? perg() : fim(); };
    };
    const fim = () => {
      car.hidden = true; m.muda('sinusal');
      l.innerHTML = `${pts()}<h3 tabindex="-1">Você acertou ${ac} de ${P.length}.</h3><p>${ac === P.length ? 'Reconhecer o ritmo é o começo. No curso você treina o que vem depois: conduzir a equipe, desfibrilar, medicar e reavaliar.' : 'É para isso que existe o treino. No curso você repete o reconhecimento de ritmos e a conduta em simulação, com instrutor ao lado.'}</p><a class="btn" href="#inscricao"><span>Quero treinar no ACLS</span><i><svg viewBox="0 0 24 24"><path d="M3 12h18M14 5l7 7-7 7"/></svg></i></a><button type="button" class="lk" style="border:0;align-self:start">Refazer o desafio</button>`;
      $('h3', l).focus({ preventScroll: true }); $('button.lk', l).onclick = () => { i = 0; ac = 0; rs.length = 0; perg(); };
    };
    perg();
  }

  /* ritmo das compressões (BLS) */
  const tq = $('.toque');
  if (tq) {
    let ts = []; const bpm = $('.bpm', tq), leg = $('.leg', tq), ag = $('.medidor i'), dica = $('.dica');
    const bate = () => {
      const n = performance.now(); if (ts.length && n - ts[ts.length - 1] > 2000) ts = []; ts.push(n); if (ts.length > 9) ts.shift();
      tq.classList.add('ap'); setTimeout(() => tq.classList.remove('ap'), 120);
      if (ts.length < 4) { bpm.textContent = '···'; leg.textContent = 'continue'; return; }
      const v = Math.round(60000 * (ts.length - 1) / (n - ts[0])); bpm.textContent = v; leg.textContent = 'por minuto';
      ag.style.left = Math.min(99, Math.max(0, v - 60)) + '%';
      dica.innerHTML = v < 100 ? 'Um pouco mais rápido. A faixa certa começa em 100.' : v > 120 ? 'Rápido demais. Acima de 120, o tórax não tem tempo de voltar.' : '<b>Esse é o ritmo.</b> Agora imagine manter isso com profundidade e retorno completos. É o que você treina no curso.';
    };
    tq.addEventListener('pointerdown', (e) => { e.preventDefault(); tq.focus({ preventScroll: true }); bate(); });
    tq.addEventListener('keydown', (e) => { if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) { e.preventDefault(); bate(); } });
    const som = $('.som'); let ctx, id;
    som.onclick = () => {
      const on = som.getAttribute('aria-pressed') !== 'true'; som.setAttribute('aria-pressed', on); som.textContent = on ? 'Parar o som' : 'Ouvir 110 por minuto'; clearInterval(id);
      if (!on) return; ctx ||= new AudioContext(); ctx.resume();
      const bip = () => { const o = ctx.createOscillator(), v = ctx.createGain(); o.frequency.value = 660; v.gain.setValueAtTime(.18, ctx.currentTime); v.gain.exponentialRampToValueAtTime(.001, ctx.currentTime + .08); o.connect(v).connect(ctx.destination); o.start(); o.stop(ctx.currentTime + .09); };
      bip(); id = setInterval(bip, 60000 / 110);
    };
  }

  /* qual curso */
  const esc = $('[data-escolha]');
  if (esc) esc.onsubmit = (e) => {
    e.preventDefault(); const p = esc.perfil.value, o = esc.objetivo.value, r = $('.retorno', esc);
    const acls = p === 'sim' && o === 'avancado';
    r.innerHTML = acls ? 'O <b>ACLS</b> é o seu curso: ritmos, medicação, via aérea e condução da equipe. <a href="acls.html">Conhecer o ACLS</a>' : p !== 'sim' && o === 'avancado' ? 'O ACLS é aberto a médicos, enfermeiros, fisioterapeutas e estudantes do último ano. Comece pelo <b>BLS</b>, aberto a toda a área da saúde. <a href="bls.html">Conhecer o BLS</a>' : 'O <b>BLS</b> é o seu curso: RCP de alta qualidade, DEA e ventilação em um dia. <a href="bls.html">Conhecer o BLS</a>';
  };

  /* prazos do edital */
  $$('[data-de]').forEach((l) => { const h = Date.now(), a = new Date(l.dataset.de + ':00-03:00'), b = new Date(l.dataset.ate + ':00-03:00'), s = h > b ? 'Concluído' : h >= a ? 'Em andamento' : 'Previsto'; if (s === 'Concluído') l.classList.add('feito'); const e = $('.etq', l); e.textContent = s; if (s === 'Em andamento') e.classList.add('v'); if (s === 'Previsto') e.classList.add('b'); });
  $$('[data-expira]').forEach((x) => { if (Date.now() > new Date(x.dataset.expira + ':00-03:00')) x.hidden = true; });
})();
