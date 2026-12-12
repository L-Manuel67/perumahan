const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const WA = '6281234567890';
const waLink = t => `https://wa.me/${WA}?text=${encodeURIComponent(t)}`;
$('#wa').href = waLink('Halo, saya tertarik dengan Griya Hijau Residence.');
$('#konsul').href = waLink('Halo, saya ingin konsultasi mengenai unit di Griya Hijau Residence.');

const FOTO = {
  front: ['foto/1.jpg', 'foto/2.jpg', 'foto/3.jpg'],
  interior: ['foto/1.jpg', 'foto/2.jpg'],
  env: ['foto/1.jpg', 'foto/2.jpg'],
  build: ['foto/3.jpg', 'foto/2.jpg']
};

function scene(kind, v = 0) {
  const f = FOTO[kind]?.[v];
  if (f) return `<img src="${f}" alt="Foto ${kind}" style="width:100%;height:100%;object-fit:cover">`;
  const walls = ['#f1e4cf', '#e8eee6', '#efe6dc'], roofs = ['#6b3f2a', '#355e45', '#4a4f5a'], w = walls[v % 3], r = roofs[v % 3];
  const sky = `<defs><linearGradient id="s${kind}${v}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8ec5ee"/><stop offset="1" stop-color="#e6f4fb"/></linearGradient></defs><rect width="400" height="300" fill="url(#s${kind}${v})"/>`;
  const tree = (x, s = 1) => `<rect x="${x - 4 * s}" y="${215 - 30 * s}" width="${8 * s}" height="${40 * s}" fill="#6b4a2f"/><circle cx="${x}" cy="${190 - 20 * s}" r="${28 * s}" fill="#2f7a46"/><circle cx="${x + 14 * s}" cy="${200 - 15 * s}" r="${20 * s}" fill="#3a9158"/>`;
  let b = '';
  if (kind == 'front') {
    b = sky + `<rect y="230" width="400" height="70" fill="#7cb86b"/><rect y="262" width="400" height="38" fill="#9aa39d"/>
 ${tree(40, 1.1)}${tree(366, 1)}
 <rect x="90" y="120" width="220" height="125" fill="${w}"/><path d="M70 125L200 50l130 75z" fill="${r}"/>
 <rect x="175" y="165" width="50" height="80" rx="4" fill="#5a3a24"/><circle cx="216" cy="206" r="3" fill="${'#c9a24b'}"/>
 <rect x="110" y="150" width="45" height="45" rx="3" fill="#bfe3f5" stroke="#fff" stroke-width="4"/><rect x="245" y="150" width="45" height="45" rx="3" fill="#bfe3f5" stroke="#fff" stroke-width="4"/>
 <rect x="170" y="238" width="60" height="8" fill="#d8d4c8"/>`}
  else if (kind == 'interior') {
    b = `<rect width="400" height="300" fill="${v % 2 ? '#f3ece0' : '#ece9e1'}"/><rect y="215" width="400" height="85" fill="#b98f62"/>
 <rect x="230" y="40" width="130" height="120" rx="6" fill="#bfe3f5" stroke="#fff" stroke-width="7"/><path d="M295 40v120M230 100h130" stroke="#fff" stroke-width="4"/>
 <rect x="40" y="150" width="170" height="70" rx="14" fill="#3f6b50"/><rect x="30" y="170" width="30" height="55" rx="10" fill="#355e45"/><rect x="190" y="170" width="30" height="55" rx="10" fill="#355e45"/>
 <rect x="70" y="140" width="50" height="35" rx="8" fill="#c9a24b"/><rect x="240" y="190" width="100" height="30" rx="6" fill="#8a6540"/><rect x="258" y="220" width="6" height="22" fill="#6b4a2f"/><rect x="316" y="220" width="6" height="22" fill="#6b4a2f"/>
 <rect x="70" y="50" width="90" height="60" fill="#fff" stroke="#c9a24b" stroke-width="5"/><path d="M80 100l25-30 20 20 15-15 15 25z" fill="#6aa97a"/>`}
  else if (kind == 'env') {
    b = sky + `<rect y="200" width="400" height="100" fill="#7cb86b"/><path d="M0 270Q200 220 400 270V300H0z" fill="#9aa39d"/><path d="M0 285Q200 237 400 285" stroke="#fff" stroke-width="3" stroke-dasharray="14 12" fill="none"/>
 ${tree(40, 1.2)}${tree(120, .9)}${tree(290, 1)}${tree(360, 1.25)}
 <rect x="165" y="150" width="70" height="55" fill="${w}"/><path d="M155 153l45-35 45 35z" fill="${r}"/><circle cx="330" cy="40" r="22" fill="#ffe27a"/>`
  }
  else {
    b = sky + `<rect y="235" width="400" height="65" fill="#c9b68f"/>
 <rect x="100" y="130" width="200" height="110" fill="#d8d2c4" stroke="#8a8275" stroke-width="3"/><path d="M100 130h200M100 170h200M100 205h200" stroke="#a79f8e" stroke-width="2"/>
 <path d="M90 130L200 62l110 68" stroke="#8a5a32" stroke-width="7" fill="none"/><path d="M130 112v118M200 62v168M270 112v118" stroke="#8a5a32" stroke-width="4"/>
 <path d="M60 240V90h8M60 90h90" stroke="#e8a317" stroke-width="6" fill="none"/><rect x="330" y="205" width="40" height="30" fill="#e8a317"/><circle cx="342" cy="238" r="7" fill="#333"/><circle cx="362" cy="238" r="7" fill="#333"/>`}
  return `<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Ilustrasi ${kind}">${b}</svg>`;
}

const hd = $('#hd'), menu = $('#menu'), bg = $('#bg');
addEventListener('scroll', () => hd.classList.toggle('sc', scrollY > 20));
const toggleMenu = f => { const on = f ?? !menu.classList.contains('on'); menu.classList.toggle('on', on); bg.classList.toggle('on', on); hd.classList.toggle('open', on) };
bg.onclick = () => toggleMenu(); $$('a', menu).forEach(a => a.onclick = () => toggleMenu(false));

const sl = $('#slides'), dots = $('#dots'); let cur = 0, timer;
[['front', 0], ['front', 1], ['env', 0]].forEach((s, i) => { sl.insertAdjacentHTML('beforeend', `<div>${scene(...s)}</div>`); const d = document.createElement('button'); d.setAttribute('aria-label', 'Slide ' + (i + 1)); d.onclick = () => go(i); dots.append(d) });
function go(i) { cur = (i + 3) % 3; sl.style.transform = `translateX(-${cur * 100}%)`; $$('button', dots).forEach((d, k) => d.classList.toggle('on', k == cur)); clearInterval(timer); timer = setInterval(() => go(cur + 1), 5000) }
$('.pr').onclick = () => go(cur - 1); $('.nx').onclick = () => go(cur + 1); go(0);

const units = [
  { t: '36', n: 'Tipe 36 Cozy', lt: 72, lb: 36, k: '2 KT · 1 KM', p: 'Rp 450 jt', c: '± Rp 2,3 jt/bln', v: 0, pill: 'Terlaris' },
  { t: '36', n: 'Tipe 36 Corner', lt: 84, lb: 36, k: '2 KT · 1 KM', p: 'Rp 485 jt', c: '± Rp 2,5 jt/bln', v: 2 },
  { t: '45', n: 'Tipe 45 Modern', lt: 84, lb: 45, k: '2 KT · 1 KM', p: 'Rp 590 jt', c: '± Rp 3,0 jt/bln', v: 1, pill: 'Promo' },
  { t: '45', n: 'Tipe 45 Minimalis', lt: 96, lb: 45, k: '3 KT · 2 KM', p: 'Rp 640 jt', c: '± Rp 3,3 jt/bln', v: 0 },
  { t: '60', n: 'Tipe 60 Family', lt: 105, lb: 60, k: '3 KT · 2 KM', p: 'Rp 780 jt', c: '± Rp 4,0 jt/bln', v: 2 },
  { t: '60', n: 'Tipe 60 Signature', lt: 120, lb: 60, k: '3 KT · 2 KM · Carport 2', p: 'Rp 880 jt', c: '± Rp 4,5 jt/bln', v: 1, pill: 'Premium' }];
$('#units').innerHTML = units.map(u => `<article class="card unit rv" data-t="${u.t}"><div class="im">${scene('front', u.v)}${u.pill ? `<span class="pill">${u.pill}</span>` : ''}</div><div class="bd"><h3>${u.n}</h3><div class="spec"><span>LT ${u.lt} m²</span><span>LB ${u.lb} m²</span><span>${u.k}</span></div><div class="row"><div class="price">${u.p}<small>${u.c}</small></div><a class="btn btn-o" href="${waLink('Halo, saya ingin detail ' + u.n)}" target="_blank" rel="noopener">Detail</a></div></div></article>`).join('');
$$('.fb').forEach(b => b.onclick = () => { $$('.fb').forEach(x => x.classList.toggle('on', x == b)); $$('.unit').forEach(c => c.classList.toggle('hide', b.dataset.f != 'all' && c.dataset.t != b.dataset.f)) });

const gl = [['front', 0, 'Tampak Depan'], ['interior', 0, 'Ruang Keluarga'], ['env', 0, 'Lingkungan'], ['build', 0, 'Proses Pembangunan'], ['front', 2, 'Tampak Depan Tipe 45'], ['interior', 1, 'Interior Modern'], ['env', 1, 'Taman Perumahan'], ['build', 1, 'Progres Konstruksi']];
$('#gal').innerHTML = gl.map((g, i) => `<button class="gi rv" data-i="${i}" aria-label="${g[2]}">${scene(g[0], g[1])}<span>${g[2]}</span></button>`).join('');
const lb = $('#lb'); let li = 0;
const show = i => { li = (i + gl.length) % gl.length; $('#lbv').innerHTML = scene(gl[li][0], gl[li][1]); $('#lbc').textContent = gl[li][2]; lb.classList.add('on') };
$$('.gi').forEach(g => g.onclick = () => show(+g.dataset.i));
$('.x', lb).onclick = () => lb.classList.remove('on'); $('.l', lb).onclick = () => show(li - 1); $('.r', lb).onclick = () => show(li + 1);
lb.onclick = e => { if (e.target == lb) lb.classList.remove('on') };
addEventListener('keydown', e => { if (!lb.classList.contains('on')) return; if (e.key == 'Escape') lb.classList.remove('on'); if (e.key == 'ArrowLeft') show(li - 1); if (e.key == 'ArrowRight') show(li + 1) });

$$('.q button').forEach(b => b.onclick = () => {
  const q = b.parentElement, a = $('.a', q), open = q.classList.contains('on');
  $$('.q').forEach(x => { x.classList.remove('on'); $('.a', x).style.maxHeight = 0 });
  if (!open) { q.classList.add('on'); a.style.maxHeight = a.scrollHeight + 30 + 'px' }
});

$('#fm').addEventListener('submit', e => {
  e.preventDefault();
  const n = $('#n'), p = $('#p'); let ok = true;
  const bad = (el, m) => { el.nextElementSibling.textContent = m; ok = false };
  n.nextElementSibling.textContent = p.nextElementSibling.textContent = '';
  if (n.value.trim().length < 3) bad(n, 'Masukkan nama minimal 3 huruf.');
  if (!/^(\+62|62|0)8\d{7,12}$/.test(p.value.replace(/[\s-]/g, ''))) bad(p, 'Nomor WhatsApp tidak valid (contoh 0812xxxxxxx).');
  if (!ok) return;
  const msg = `Halo, saya ${n.value.trim()} (${p.value.trim()}). Saya tertarik dengan ${$('#t').value}.${$('#m').value.trim() ? ' Pesan: ' + $('#m').value.trim() : ''}`;
  $('#ok').style.display = 'block'; open(waLink(msg), '_blank'); e.target.reset()
});

const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target) } }), { threshold: .12 });
$$('.rv').forEach((el, i) => { el.style.transitionDelay = (i % 4) * 80 + 'ms'; io.observe(el) });