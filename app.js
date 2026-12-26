import { works, manifesto, resume } from './works.js?v=d3307828';
import { createStage, grainTile } from './stage.js?v=d3307828';

// ---------- language: /zh/ is the same site with the words from works-zh.js ----------
const zh = document.documentElement.lang.startsWith('zh') && await import('./works-zh.js?v=d3307828');
if (zh) zh.translate({ works, manifesto, resume });
const say = t => zh ? zh.words[t] ?? t : t;
const file_ = f => new URL(f, import.meta.url).href; // files sit next to this script, not next to /zh/
for (const a of document.querySelectorAll('a[data-lang]')) {
  const to = a.getAttribute('href');
  a.addEventListener('click', () => {
    try { localStorage.setItem('lang', a.dataset.lang); } catch {}
    a.href = to + location.hash; // the same page in the other language
  });
}

// ---------- the passage from one page to the next, in milliseconds ----------
export const PASSAGE = {
  leave: [0, 200],     // the old page loses focus and darkens
  title: [100, 400],   // the title surfaces, the next picture showing through its letters
  open: [560, 1080],   // the letters spread like water until the next picture fills the window
  arrive: [900, 1240], // the new page comes into focus
};
const HOVER = 900;    // cross dissolve behind the index
const TOUR = 4200;    // on touch screens the index shows each world by itself, this long each

const $ = s => document.querySelector(s);
const make = (tag, text) => { const e = document.createElement(tag); if (text !== undefined) e.textContent = text; return e; };
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const touch = matchMedia('(hover: none)').matches;
const views = { home: $('#home'), work: $('#work'), about: $('#about'), project: $('#project') }, header = $('header'), title = $('#title');

const real = works.filter(w => !w.draft);
const stage = await createStage({
  pictures: [{ name: 'beach', video: true, home: true }, ...real.map(w => ({ name: w.cover, video: w.video, place: w.place, keep: w.keep, tone: w.tone })), { name: 'lake', video: true }, { name: manifesto.cover, tone: manifesto.tone, later: true }],
  hover: HOVER,
  // on tall screens the subject sits under the index
  indexBottom: () => views.work.hidden ? .6 : $('table').getBoundingClientRect().bottom / innerHeight,
});
const LAKE = real.length + 1; // the lake is behind About Me
const extra = { manifesto, resume }; // pages under About Me, at #about/name
const pictureOf = w => w === resume ? LAKE : w === manifesto ? LAKE + 1 : real.indexOf(w) + 1;

document.documentElement.style.setProperty('--grain', grainTile());

// ---------- index ----------
const rows = works.map(w => {
  const tr = make('tr');
  const name = make('td'), a = make(w.draft ? 'span' : 'a', w.name);
  if (w.draft) tr.dataset.draft = ''; else a.href = '#work/' + w.id;
  name.append(a);
  tr.append(name, ...[w.typology, w.year].map(t => { const td = make('td'); td.append(make('span', t || '\u00a0')); return td; }));
  if (!w.draft) {
    tr.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') light(w); });
    a.addEventListener('focus', () => light(w));
    tr.addEventListener('click', e => { if (!e.target.closest('a') && !getSelection().toString()) location.hash = a.hash; });
  }
  $('tbody').append(tr);
  return tr;
});
let lit = real[0];
function light(w) {
  lit = w;
  rows.forEach((tr, i) => tr.toggleAttribute('data-on', works[i] === w));
  if (page.view === 'work') stage.dissolve(pictureOf(w));
}
if (touch && !calm) setInterval(() => {
  if (page.view === 'work' && !moving && !document.hidden) light(real[(real.indexOf(lit) + 1) % real.length]);
}, TOUR);

// ---------- one project ----------
const side = real.map(w => { const a = make('a', w.name); a.href = '#work/' + w.id; $('aside nav').append(a); return a; });
const watch = new IntersectionObserver(list => {
  for (const { target, isIntersecting } of list) isIntersecting && !calm ? target.play().catch(() => {}) : target.pause();
}, { rootMargin: '10%' });
function fill(w) {
  $('#project h1').textContent = w.name;
  const [what, how] = document.querySelectorAll('.facts p');
  what.textContent = w.text || w.typology;
  how.textContent = [w.made, w.year].filter(Boolean).join('\n');
  for (const [label, href] of w.links ?? []) {
    const a = make('a', label); a.href = file_(href);
    if (href.endsWith('.pdf')) { a.target = '_blank'; a.rel = 'noopener'; }
    how.append(a);
  }
  side.forEach((a, i) => real[i] === w ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  watch.disconnect();
  $('.media').replaceChildren(...w.media.map(row => {
    if (typeof row === 'string') return make('h2', row);
    const div = make('div');
    for (const item of row) {
      const [file, label, alt] = [item].flat(), fig = make('figure');
      const isVideo = file.endsWith('.mp4'), src = file_('media/' + file), el = make(isVideo ? 'video' : 'img');
      fig.style.setProperty('--ar', 16 / 9);
      const measure = new Image();
      measure.onload = () => {
        const ar = measure.naturalWidth / measure.naturalHeight;
        fig.style.setProperty('--ar', ar);
        fig.classList.toggle('tall', ar < 1);
      };
      measure.src = isVideo ? src.replace('.mp4', '.jpg') : src;
      if (isVideo) {
        Object.assign(el, { muted: true, loop: true, playsInline: true, preload: 'none', poster: measure.src, controls: calm });
        el.setAttribute('aria-label', w.name);
        watch.observe(el);
      } else el.alt = alt || (label ? `${w.name}, ${label}` : w.name);
      el.src = src;
      fig.append(el);
      if (file === w.sound && !calm) { // with reduced motion the video has its own controls
        const b = make('button', say('Play sound'));
        b.onclick = () => { el.muted = !el.muted; b.textContent = say(el.muted ? 'Play sound' : 'Mute'); };
        fig.append(b);
      }
      if (file === w.live?.file) { const a = make('a', w.live.label); a.href = file_(w.live.page); fig.append(a); }
      if (label) fig.append(make('figcaption', label));
      div.append(fig);
    }
    return div;
  }), ...(w.sections ?? []).map(section));
}
// one part of the resume
function section([name, items]) {
  const part = make('section'), list = make('div');
  for (const i of items) {
    const item = make('div');
    if (i.title) {
      const h = make('h3'), what = make('span'), title = make(i.id ? 'a' : 'span', i.title);
      if (i.id) title.href = '#work/' + i.id;
      what.append(title, i.rest ? (zh ? '，' : ', ') + i.rest : '');
      h.append(what, make('span', i.when));
      item.append(h);
    }
    item.append(...i.lines.map(t => make('p', t)));
    list.append(item);
  }
  part.append(make('h2', name), list);
  return part;
}

// ---------- moving between pages ----------
// page = what is on screen, aim = where we are heading (they differ during a passage), moving = number of the running passage, 0 = still
let page = {}, aim = null, moving = 0, turns = 0, indexScroll = 0, outs = [];
function read() {
  const [, id] = location.hash.split('/');
  const w = real.find(w => w.id === id);
  if (w) return { view: 'project', work: w, title: w.name, picture: pictureOf(w) };
  const e = location.hash.startsWith('#about/') && Object.hasOwn(extra, id) && extra[id];
  if (e) return { view: 'project', work: e, title: e.name, picture: pictureOf(e) };
  if (location.hash.startsWith('#work')) return { view: 'work', title: zh ? say('Work') : 'WORK', picture: pictureOf(lit) };
  if (location.hash === '#about') return { view: 'about', title: say('About Me'), picture: LAKE };
  return { view: 'home', title: 'Ray', picture: 0 };
}
function put(next) {
  if (page.view === 'work') indexScroll = scrollY;
  if (next.work) { fill(next.work); if (real.includes(next.work)) lit = next.work; }
  page = next;
  if (next.work || next.view === 'about') stage.tone(next.picture).then(c => { if (page === next) document.documentElement.style.setProperty('--tone', `rgb(${c.map(v => Math.round(v * 255))})`); });
  for (const k in views) views[k].hidden = k !== next.view;
  header.hidden = next.view === 'home';
  header.classList.toggle('over', next.view === 'project' || (next.view !== 'home' && views[next.view].offsetHeight > innerHeight));
  document.title = next.view === 'home' ? 'Ray' : `${next.work ? next.work.name : say(next.view === 'about' ? 'About Me' : 'Work')}, Ray`;
  if (next.view === 'about') stage.tone(pictureOf(manifesto)); // its picture is only needed from here
  scrollTo(0, next.view === 'work' ? indexScroll : 0);
  if (next.view === 'work') light(lit);
}
const hush = () => { for (const v of document.querySelectorAll('.media video')) { v.muted = true; watch.unobserve(v); v.pause(); } }; // no sound follows you out
const wait = ms => new Promise(r => setTimeout(r, ms));
async function go() {
  const next = read();
  if (aim && next.view === aim.view && next.work === aim.work) return;
  aim = next;
  if (next.view === 'about') for (const i of document.querySelectorAll('.photos img')) i.loading = 'eager'; // start now, ready when the page is
  hush();
  const turn = moving = ++turns;
  const mine = () => turn === moving;
  const { leave, title: rise, arrive } = PASSAGE, ease = 'cubic-bezier(.4,0,.2,1)';
  const old = views[page.view], oldBar = page.view !== 'home' && next.view === 'home' ? header : null;
  stage.travel(next.view, next.picture, calm ? null : PASSAGE, next.title);
  if (calm) { put(next); stage.print(); moving = 0; return; }

  title.textContent = next.title;
  for (const a of title.getAnimations()) a.cancel();
  const span = arrive[1] - rise[0], at = ms => (ms - rise[0]) / span;
  if (!stage.titles) title.animate([ // without WebGL: plain words
    { opacity: 0, filter: 'blur(16px)', transform: 'scale(.97)', easing: 'ease-out' },
    { offset: at(rise[1]), opacity: 1, filter: 'blur(0)', transform: 'scale(1)' },
    { offset: at(arrive[0]), opacity: 1, filter: 'blur(0)', transform: 'scale(1.005)', easing: 'ease-in' },
    { opacity: 0, filter: 'blur(12px)', transform: 'scale(1.08)' },
  ], { delay: rise[0], duration: span, fill: 'backwards' });
  // start from what is visible now: a passage may begin while another is still running
  const fading = [old, oldBar].filter(Boolean).map(e => [e, getComputedStyle(e).opacity]);
  outs.splice(0).forEach(a => a.cancel());
  outs = fading.map(([e, o]) => e.animate(
    { opacity: [o, 0], filter: [`blur(${8 * (1 - o)}px)`, 'blur(8px)'] },
    { delay: leave[0], duration: leave[1] - leave[0], easing: ease, fill: 'forwards' }));

  await wait(arrive[0]);
  if (!mine()) return;
  [...gone.splice(0), ...outs.splice(0)].forEach(a => a.cancel());
  const barWasHidden = header.hidden;
  put(next);
  stage.print();
  for (const e of [views[next.view], barWasHidden && !header.hidden ? header : null]) {
    e?.animate({ opacity: [0, 1], filter: ['blur(8px)', 'blur(0)'] }, { duration: arrive[1] - arrive[0], easing: ease });
  }
  views[next.view].querySelector('h1').tabIndex = -1;
  views[next.view].querySelector('h1').focus({ preventScroll: true });
  await wait(arrive[1] - arrive[0]);
  if (mine()) moving = 0;
}
// ---------- leaving for another site: the same title first, over the beach without its cloth ----------
const gone = [];
function comeBack() {
  if (!gone.length) return;
  [...gone.splice(0), ...outs.splice(0)].forEach(a => a.cancel());
  moving = 0;
  if (page.work) fill(page.work);
  stage.back(page.view, pictureNow());
  aim = page;
  go(); // the address may have moved on meanwhile
}
const pictureNow = () => page.view === 'work' ? pictureOf(lit) : page.picture;
if (stage.titles && !calm) for (const a of document.querySelectorAll('a[href^="http"]')) a.addEventListener('click', async e => {
  if (e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return; // new tab or window: leave it to the browser
  e.preventDefault();
  if (gone.length) return;
  const turn = moving = ++turns;
  aim = null;
  hush();
  stage.travel('away', 0, PASSAGE, a.textContent);
  gone.push(...[views[page.view], header].map(el => el.animate({ opacity: [1, 0], filter: ['blur(0)', 'blur(8px)'] }, { duration: PASSAGE.leave[1], fill: 'forwards' })));
  await wait(PASSAGE.open[1]);
  if (turn !== moving) return;
  location.href = a.href;
  await wait(5000); // the other site never opened
  if (turn === moving) comeBack();
});
addEventListener('pageshow', e => { if (e.persisted) comeBack(); });
addEventListener('hashchange', go);
history.scrollRestoration = 'manual';
const first = aim = read();
put(first);
stage.place(first.view, first.picture);
