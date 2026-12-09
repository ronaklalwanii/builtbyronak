/* Learnet app prototype: plain JS, hash routes, demo data only. */
const $ = (s, r = document) => r.querySelector(s)
const app = $('#app')
const I = {
  home: '<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
  grid: '<rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/>',
  spark: '<path d="M12 3c.5 4.5 2.5 6.5 7 7-4.5.5-6.5 2.5-7 7-.5-4.5-2.5-6.5-7-7 4.5-.5 6.5-2.5 7-7z"/>',
  chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/>',
  bell: '<path d="M6 16V11a6 6 0 1 1 12 0v5l2 2H4zM10 21h4"/>',
  play: '<path d="M8 5v14l11-7z" fill="currentColor" stroke="none"/>',
  pause: '<path d="M8 5h3v14H8zM13 5h3v14h-3z" fill="currentColor" stroke="none"/>',
  back: '<path d="M15 5l-7 7 7 7"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  book: '<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zM4 5v16"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>',
  mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
  send: '<path d="M4 12l16-8-6 16-2.5-6.5z"/>',
  lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
  live: '<circle cx="12" cy="12" r="3"/><path d="M6.3 6.3a8 8 0 0 0 0 11.4M17.7 6.3a8 8 0 0 1 0 11.4"/>',
  down: '<path d="M12 4v12M6 11l6 6 6-6M4 21h16"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 3 2.5 15 0 18M12 3c-2.5 3-2.5 15 0 18"/>',
  flame: '<path d="M12 3c1 4 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-4-1-6 1-9z"/>',
  star: '<path d="M12 3l2.7 5.6 6.3.9-4.5 4.4 1 6.1L12 17l-5.5 3 1-6.1L3 9.5l6.3-.9z"/>',
  cert: '<circle cx="12" cy="9" r="6"/><path d="M9 14l-2 7 5-3 5 3-2-7"/>',
  note: '<path d="M5 4h14v16H5zM9 9h6M9 13h6M9 17h3"/>',
  cc: '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M10 10.5a2 2 0 1 0 0 3M17 10.5a2 2 0 1 0 0 3"/>',
  wifi: '<path d="M2 9a15 15 0 0 1 20 0M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0M12 19.5h.01"/>',
  moon: '<path d="M20 14A8 8 0 1 1 10 4a7 7 0 0 0 10 10z"/>',
  help: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.3-1 .8-1 1.7M12 17h.01"/>',
  out: '<path d="M15 4h4v16h-4M10 8l-4 4 4 4M6 12h11"/>',
  users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c1-3.5 3.5-5 6.5-5s5.5 1.5 6.5 5M16 4.5a3.5 3.5 0 0 1 0 7M18 15c2 .6 3 2 3.5 5"/>',
  cal: '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  bolt: '<path d="M13 3L5 14h6l-1 7 8-11h-6z"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
}
const ic = (n, c = 'ic') => `<svg class="${c}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${I[n]}</svg>`

const COURSES = [
  { id: 'english', t: 'Spoken English for work', s: 'Speak with confidence in interviews and at work', big: 'Aa', bg: '#6B4EFF', fg: '#D4F75A', cat: 'Career skills', mods: 12, hrs: '6h 20m', lvl: 'Beginner', p: 42, by: ['TG', 'Tanushree Ghosh'], rating: 4.8, learners: '3.2k' },
  { id: 'algebra', t: 'Class 10 Maths: Algebra', s: 'Quadratics, linear pairs and AP, with worked examples', big: 'x²', bg: '#D4F75A', fg: '#14111F', cat: 'School · Class 10', mods: 14, hrs: '9h 05m', lvl: 'Board prep', p: 68, by: ['AD', 'Arindam Das'], rating: 4.9, learners: '5.6k' },
  { id: 'digital', t: 'Digital marketing basics', s: 'SEO, social ads and analytics for small businesses', big: '↗', bg: '#FF7A59', fg: '#14111F', cat: 'Career skills', mods: 10, hrs: '5h 40m', lvl: 'Beginner', p: 0, by: ['RS', 'Riya Sen'], rating: 4.7, learners: '1.9k' },
  { id: 'excel', t: 'Excel for office jobs', s: 'Formulas, pivot tables and reports employers ask for', big: 'fx', bg: '#14111F', fg: '#D4F75A', cat: 'Career skills', mods: 9, hrs: '4h 30m', lvl: 'Beginner', p: 0, by: ['SB', 'Sourav Basu'], rating: 4.8, learners: '4.1k' },
  { id: 'physics', t: 'Class 10 Physics: Light', s: 'Reflection, refraction and lenses, made visual', big: '◐', bg: '#7CC7FF', fg: '#14111F', cat: 'School · Class 10', mods: 8, hrs: '4h 10m', lvl: 'Board prep', p: 15, by: ['MP', 'Moumita Paul'], rating: 4.8, learners: '2.7k' },
  { id: 'interview', t: 'Crack your first interview', s: 'HR rounds, group discussion and your CV', big: '“', bg: '#EAE3D6', fg: '#6B4EFF', cat: 'Career skills', mods: 7, hrs: '3h 15m', lvl: 'All levels', p: 0, by: ['LF', 'Learnet faculty'], rating: 4.9, learners: '2.2k' },
]
const C = (id) => COURSES.find((c) => c.id === id)
const MODS = {
  english: ['Introducing yourself', 'Small talk at work', 'Phone and video calls', 'Talking about your experience', 'Answering “Tell me about yourself”', 'Email English', 'Meetings and opinions', 'Presenting an idea'],
  algebra: ['Polynomials refresher', 'Pair of linear equations', 'Graphing two lines', 'Quadratic equations', 'Factorisation method', 'Quadratic formula', 'Nature of roots', 'Arithmetic progressions'],
}
const state = { goal: new Set(['career']), lang: 'EN', dark: false, plan: new Set([0]), playing: true, quiz: { i: 0, score: 0, picked: null }, xp: 1240 }

/* ---------- shell ---------- */
const nav = (on) => `<nav class="nav">
  ${[['home', 'home'], ['explore', 'grid'], ['tutor', 'spark'], ['progress', 'chart'], ['profile', 'user']].map(([r, i]) => `<button class="${r === 'tutor' ? 'mid ' : ''}${on === r ? 'on' : ''}" onclick="go('${r}')" aria-label="${r}">${ic(i)}</button>`).join('')}
</nav>`
const topbar = (right = '') => `<div class="top up"><div class="logo"><i></i>learnet</div><div class="row">${right}</div></div>`
const bar = (p) => `<div class="bar"><i style="--w:${p}%"></i></div>`
const cover = (c, h = 128) => `<div class="cover" style="height:${h}px;background:${c.bg};color:${c.fg}"><span class="big">${c.big}</span><span class="tag" style="background:rgba(255,255,255,.25);color:${c.fg};backdrop-filter:blur(6px)">${c.cat}</span></div>`

function toast(html) {
  const t = document.createElement('div'); t.className = 'toast'; t.innerHTML = html; app.appendChild(t); setTimeout(() => t.remove(), 2700)
}
function sheet(html) {
  const bg = document.createElement('div'); bg.className = 'sheet-bg'
  const s = document.createElement('div'); s.className = 'sheet'; s.innerHTML = html
  const close = () => { bg.remove(); s.remove() }
  bg.onclick = close; s.querySelectorAll('[data-close]').forEach((b) => (b.onclick = () => { close(); b.dataset.toast && toast(ic('check')+' '+b.dataset.toast) }))
  app.append(bg, s)
}

/* ---------- screens ---------- */
const S = {}
S.splash = () => `<div class="splash">
  <span class="orb o1"></span><span class="orb o2"></span>
  <div class="logo up" style="position:relative;color:#fff"><i></i>learnet</div>
  <div style="position:relative">
    <h1><span><i>Learn</i></span><span><i><em>anything,</em></i></span><span><i>anytime.</i></span></h1>
    <p class="p up d3">Your own AI teacher for school subjects and job skills. In English, বাংলা or हिन्दी, online or offline.</p>
  </div>
  <div style="position:relative">
    <div class="marquee up d4"><div>${['AI teacher', 'Class 6 to 12', 'Spoken English', 'Job-ready skills', 'Live classes', 'Certificates', 'Works offline'].concat(['AI teacher', 'Class 6 to 12', 'Spoken English', 'Job-ready skills', 'Live classes', 'Certificates', 'Works offline']).map((x) => `<span>${x}</span>`).join('')}</div></div>
    <button class="btn lime full up d5" style="margin-top:22px" onclick="go('goals')">Get started ${ic('arrow')}</button>
    <button class="btn full up d6" style="color:#B7B1C9;height:44px;margin-top:6px" onclick="go('home')">I already have an account</button>
  </div>
</div>`

const GOALS = [
  ['school', 'School subjects', 'Class 6 to 12, all boards', '#D4F75A', 'book'],
  ['career', 'Job-ready skills', 'English, Excel, marketing, interviews', '#8F7BFF', 'bolt'],
  ['exam', 'Exam prep', 'Boards, entrance and competitive exams', '#FF7A59', 'star'],
  ['business', 'Start a business', 'Basics of selling, money and marketing', '#7CC7FF', 'globe'],
]
S.goals = () => `<div class="scr dark">
  <div class="between up"><button class="iconbtn" onclick="go('splash')">${ic('back')}</button><span class="eyebrow">Step 1 of 3</span></div>
  <h1 class="h1 up d1" style="margin-top:28px;color:#fff">What do you want<br>to <em style="color:var(--lime)">learn</em> for?</h1>
  <p class="p up d2" style="margin-top:12px">Pick one or more. Your AI teacher builds a plan around it.</p>
  <div style="display:grid;gap:10px;margin-top:26px">
    ${GOALS.map(([k, t, s, c, i], n) => `<button class="goal up d${n + 2} ${state.goal.has(k) ? 'on' : ''}" onclick="toggleGoal('${k}',this)">
      <span class="gi" style="background:${c};color:#14111F">${ic(i)}</span>
      <span><b class="h3" style="display:block;color:#fff">${t}</b><span class="p" style="font-size:13px">${s}</span></span>
      <span class="tick">${ic('check', 'ic s')}</span></button>`).join('')}
  </div>
  <div class="sec up d6"><span class="eyebrow">Learn in</span>
    <div class="row" style="margin-top:10px">${['English', 'বাংলা', 'हिन्दी'].map((l, i) => `<button class="chip ${i === 0 ? 'on' : ''}" style="background:${i === 0 ? 'var(--lime)' : 'var(--ink-2)'};color:${i === 0 ? 'var(--ink)' : '#fff'};border-color:transparent" onclick="this.parentNode.querySelectorAll('.chip').forEach(b=>{b.style.background='var(--ink-2)';b.style.color='#fff'});this.style.background='var(--lime)';this.style.color='var(--ink)'">${l}</button>`).join('')}</div>
  </div>
  <button class="btn lime full up d6" style="margin-top:30px" onclick="go('login')">Build my plan ${ic('arrow')}</button>
</div>`

const PLAN = [
  ['Watch: Answering “Tell me about yourself”', '8 min · Spoken English', 'lesson'],
  ['Practice quiz: Quadratic equations', '5 questions · Algebra', 'quiz'],
  ['Ask your AI teacher one doubt', '2 min · Any subject', 'tutor'],
]
S.home = () => `<div class="scr">
  ${topbar(`<button class="iconbtn" onclick="go('live')">${ic('live')}</button><button class="iconbtn" onclick="sheet(notifs())">${ic('bell')}<span class="dot"></span></button>`)}
  <p class="eyebrow up d1">Tuesday, 9 December</p>
  <h1 class="hello up d1" style="margin-top:8px">Good morning,<br><em>Ananya</em></h1>
  <div class="streak up d2">${['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d, i) => `<span class="${i < 1 ? 'on' : i === 1 ? 'today' : ''}"><b></b>${d}</span>`).join('')}</div>
  <div class="between up d2" style="margin-top:10px;font-size:13px"><span class="row" style="gap:5px;font-weight:600">${ic('flame', 'ic s')} 12-day streak</span><button class="link" onclick="go('board')">${state.xp.toLocaleString('en-IN')} XP · #4 in class</button></div>

  <button class="card ink cont press up d3" style="width:100%;text-align:left;margin-top:18px;display:block" onclick="go('lesson')">
    <span class="blob"></span>
    <div style="position:relative">
      <span class="eyebrow" style="color:#A39DB5">Continue learning</span>
      <h2 class="h2" style="margin-top:10px;max-width:230px;color:#fff">Answering <em>“Tell me about yourself”</em></h2>
      <p class="p" style="font-size:13px;margin-top:6px">Spoken English for work · Module 5</p>
      <div class="between" style="margin-top:18px"><div style="flex:1;margin-right:16px">${bar(42)}<p class="p" style="font-size:12px;margin-top:6px">42% · 3 min left</p></div><span class="play">${ic('play')}</span></div>
    </div>
  </button>

  <button class="card tutor press up d4" style="width:100%;text-align:left;margin-top:12px" onclick="go('tutor')">
    <span class="neo"></span>
    <span style="flex:1"><b class="h3" style="display:block">Stuck on something?</b><span class="p" style="font-size:13px">Ask your AI teacher. Type, talk or snap a photo of the question.</span></span>
    ${ic('arrow')}
  </button>

  <div class="sec up d5"><div class="sec-h"><h2 class="h2">Today's <em>plan</em></h2><span class="p" style="font-size:13px">${state.plan.size}/3 done</span></div>
    <div class="card" style="padding:8px 16px">${PLAN.map(([t, s, r], i) => `<div class="plan ${state.plan.has(i) ? 'done' : ''}"><button class="ck" onclick="togglePlan(${i},this)">${ic('check', 'ic s')}</button><button style="flex:1;text-align:left" onclick="go('${r}')"><div class="t" style="font-weight:600;font-size:14px">${t}</div><div class="p" style="font-size:12px;margin-top:2px">${s}</div></button></div>`).join('')}</div>
  </div>

  <div class="sec up d6"><div class="sec-h"><h2 class="h2">Your courses</h2><button class="link" onclick="go('explore')">See all</button></div>
    <div class="hscroll">${COURSES.filter((c) => c.p).map((c) => `<button class="ccard press" style="text-align:left" onclick="go('course/${c.id}')">${cover(c)}<div class="b"><b class="h3">${c.t}</b><div style="margin-top:12px">${bar(c.p)}</div><div class="meta"><span>${c.p}% done</span><span>${ic('book', 'ic s')} ${c.mods} modules</span></div></div></button>`).join('')}</div>
  </div>

  <div class="sec"><button class="card violet press" style="width:100%;text-align:left;display:flex;gap:14px;align-items:center" onclick="go('live')">
    <span class="ava lime">${ic('live')}</span><span style="flex:1"><span class="rec" style="color:var(--lime)">LIVE AT 6 PM</span><b class="h3" style="display:block;margin-top:4px">Mock interview workshop</b><span style="font-size:13px;opacity:.8">With Learnet faculty · 214 joined</span></span>${ic('arrow')}</button></div>
</div>${nav('home')}`

const notifs = () => `<h2 class="h2">Updates</h2>
  ${[['lime', 'spark', 'Your AI teacher made a revision set from yesterday’s mistakes', '2m'], ['violet', 'live', 'Mock interview workshop starts at 6 PM today', '1h'], ['coral', 'cert', 'Certificate unlocked: Excel essentials', 'Yesterday']].map(([c, i, t, w]) => `<div class="row" style="padding:14px 0;border-top:1px solid var(--line);align-items:flex-start"><span class="ava sm ${c}">${ic(i, 'ic s')}</span><span style="flex:1;font-size:14px;line-height:1.4">${t}</span><span class="p" style="font-size:12px">${w}</span></div>`).join('')}
  <button class="btn ink full" style="margin-top:14px" data-close>Done</button>`

S.explore = () => `<div class="scr">
  ${topbar(`<button class="iconbtn" onclick="go('profile')"><span class="ava sm ink" style="width:42px;height:42px;border-radius:14px">AS</span></button>`)}
  <h1 class="h1 up d1">Explore<br><em>courses</em></h1>
  <div class="search up d2" style="margin-top:18px">${ic('search')} Search courses, topics or a doubt <kbd>⌘K</kbd></div>
  <div class="chips up d3" style="margin-top:14px">${['For you', 'Career skills', 'Class 10', 'Class 12', 'Spoken English', 'Exam prep', 'Business'].map((c, i) => `<button class="chip ${i === 0 ? 'on' : ''}" onclick="this.parentNode.querySelectorAll('.chip').forEach(b=>b.classList.remove('on'));this.classList.add('on')">${c}</button>`).join('')}</div>
  <div class="bento sec up d4">
    <button class="card lime press" style="text-align:left" onclick="go('course/english')"><span class="tag" style="background:var(--ink);color:var(--lime);align-self:flex-start">Most loved</span><b class="h3">Speak English at work</b></button>
    <button class="card ink press" style="text-align:left" onclick="go('course/algebra')"><span class="tag" style="background:var(--lime);color:var(--ink);align-self:flex-start">Board prep</span><b class="h3" style="color:#fff">Class 10 crash course</b></button>
    <button class="card violet wide press" style="text-align:left" onclick="go('tutor')"><div class="between"><b class="h3">Not sure where to start?<br><span class="serif" style="font-size:20px">Ask your AI teacher</span></b><span class="neo" style="width:46px;height:46px"></span></div></button>
  </div>
  <div class="sec up d5"><div class="sec-h"><h2 class="h2">Popular <em>now</em></h2></div>
    ${COURSES.map((c) => `<button class="list-c press" style="width:100%;text-align:left" onclick="go('course/${c.id}')"><span class="cv" style="background:${c.bg};color:${c.fg}">${c.big}</span><span style="flex:1;min-width:0"><span class="tag ${c.cat.startsWith('School') ? 'violet' : 'coral'}">${c.cat}</span><b class="h3" style="display:block;margin-top:7px">${c.t}</b><span class="meta"><span>${ic('star', 'ic s')} ${c.rating}</span><span>${ic('clock', 'ic s')} ${c.hrs}</span><span>${c.learners}</span></span></span></button>`).join('')}
  </div>
</div>${nav('explore')}`

S.course = (id) => {
  const c = C(id) || COURSES[0]
  const mods = MODS[id] || MODS.english
  const doneN = Math.round((c.p / 100) * mods.length)
  return `<div class="scr" style="padding-bottom:140px">
  <div class="hero" style="background:${c.bg};color:${c.fg}">
    <span class="big">${c.big}</span>
    <div class="between up" style="position:relative"><button class="iconbtn" style="background:rgba(255,255,255,.3);border:0;color:${c.fg}" onclick="history.back()">${ic('back')}</button><button class="iconbtn" style="background:rgba(255,255,255,.3);border:0;color:${c.fg}" onclick="toast(ic('down')+' Saved for offline. 312 MB')">${ic('down')}</button></div>
    <div style="position:relative;margin-top:70px">
      <span class="tag up d1" style="background:rgba(255,255,255,.3);color:${c.fg}">${c.cat}</span>
      <h1 class="h1 up d2" style="max-width:290px">${c.t}</h1>
      <p class="up d3" style="margin:10px 0 0;opacity:.8;max-width:280px;line-height:1.45">${c.s}</p>
    </div>
  </div>
  <div class="row up d3" style="margin-top:18px;justify-content:space-between">
    ${[[c.rating + ' ★', 'Rating'], [c.hrs, 'Total'], [c.mods, 'Modules'], [c.learners, 'Learners']].map(([v, l]) => `<div><b class="h3">${v}</b><div class="p" style="font-size:12px;margin-top:2px">${l}</div></div>`).join('')}
  </div>
  <div class="card row up d4" style="margin-top:18px"><span class="ava">${c.by[0]}</span><span style="flex:1"><b style="font-size:14px">${c.by[1]}</b><div class="p" style="font-size:12px">Lessons voiced by your AI teacher, reviewed by faculty</div></span></div>
  ${c.p ? `<div class="card ink up d4" style="margin-top:10px"><div class="between" style="font-size:13px"><span>Your progress</span><b>${c.p}%</b></div><div style="margin-top:10px">${bar(c.p)}</div></div>` : ''}
  <div class="sec up d5"><div class="sec-h"><h2 class="h2">Modules</h2><span class="p" style="font-size:13px">${doneN}/${mods.length} done</span></div>
    ${mods.map((m, i) => { const st = i < doneN ? 'done' : i === doneN ? 'now' : i > doneN + 2 ? 'lock' : ''; return `<button class="mod ${st} press" onclick="${st === 'lock' ? `toast(ic('lock')+' Finish module ${i} to unlock this')` : "go('lesson')"}"><span class="n">${st === 'done' ? ic('check', 'ic s') : st === 'lock' ? ic('lock', 'ic s') : String(i + 1).padStart(2, '0')}</span><span style="flex:1"><b style="font-size:14.5px">${m}</b><div class="p" style="font-size:12px;margin-top:2px">${6 + ((i * 3) % 7)} min video · quiz</div></span>${st === 'now' ? `<span class="tag lime">Up next</span>` : ''}</button>` }).join('')}
  </div>
  <div class="sticky"><button class="btn ink full" onclick="go('lesson')">${ic('play')} ${c.p ? 'Continue module ' + (doneN + 1) : 'Start free lesson'}</button></div>
</div>`
}

const TRANS = [
  ['0:00', 'When an interviewer says “Tell me about yourself”, they are not asking for your life story.'],
  ['0:09', 'They want three things: who you are now, what you have done, and why this job.'],
  ['0:18', 'Try the Present, Past, Future pattern. Start with what you do today.'],
  ['0:27', 'Then one achievement from your past, with a number if you can.'],
  ['0:36', 'End with why this role is the next step for you. Keep it under one minute.'],
]
S.lesson = () => `<div class="scr" style="padding-bottom:40px">
  <div class="stage"><span class="glow"></span>
    <div class="ctrls"><button class="iconbtn" onclick="history.back()">${ic('back')}</button><div class="row"><button class="iconbtn" onclick="cycleLang(this)"><b style="font-size:12px">${state.lang}</b></button><button class="iconbtn">${ic('cc')}</button></div></div>
    <div class="avatar"><span class="face"></span></div>
    <div class="wave ${state.playing ? '' : 'paused'}">${Array.from({ length: 22 }, (_, i) => `<i style="animation-delay:${(i * 0.07) % 1}s"></i>`).join('')}</div>
    <p class="caption">Try the <b>Present, Past, Future</b> pattern.</p>
  </div>
  <div class="up d1" style="margin-top:18px"><span class="tag violet">Module 5 · Spoken English for work</span>
    <h1 class="h2" style="margin-top:10px">Answering <em>“Tell me about yourself”</em></h1></div>
  <div class="scrub up d2"><i></i><b></b></div>
  <div class="between p up d2" style="font-size:12px"><span>3:02</span><span>8:00</span></div>
  <div class="row up d3" style="justify-content:center;gap:18px;margin-top:8px">
    <button class="iconbtn" onclick="toast('Back 10 seconds')"><b style="font-size:12px">-10</b></button>
    <button class="btn ink" style="width:64px;height:64px;border-radius:22px;padding:0" onclick="state.playing=!state.playing;go('lesson',true)">${ic(state.playing ? 'pause' : 'play')}</button>
    <button class="iconbtn" onclick="toast('Speed 1.25x')"><b style="font-size:12px">1x</b></button>
  </div>
  <div class="tabs up d4"><button class="on" onclick="lessonTab(this,0)">Transcript</button><button onclick="lessonTab(this,1)">Notes</button><button onclick="lessonTab(this,2)">Ask</button></div>
  <div id="ltab" class="up d5">${TRANS.map(([t, x], i) => `<div class="tr ${i === 2 ? 'on' : ''}"><time>${t}</time><p>${x}</p></div>`).join('')}</div>
  <button class="btn lime full up d6" style="margin-top:18px" onclick="go('quiz')">${ic('bolt')} Take the 5-question quiz</button>
</div>`
window.lessonTab = (b, n) => {
  b.parentNode.querySelectorAll('button').forEach((x) => x.classList.remove('on')); b.classList.add('on')
  $('#ltab').innerHTML = [
    TRANS.map(([t, x], i) => `<div class="tr ${i === 2 ? 'on' : ''}"><time>${t}</time><p>${x}</p></div>`).join(''),
    `<div class="card"><b class="h3">Your notes</b><p class="p" style="margin-top:8px;font-size:14px">Present: “I'm a B.Com graduate who manages accounts for my family's shop.”<br>Past: “Last year I moved our billing to Tally and cut month-end work from 3 days to 1.”<br>Future: “I want to grow that into an accounts role at a bigger company.”</p><p class="p" style="font-size:12px;margin-top:10px">Saved at 2:48 · synced</p></div>`,
    `<div class="card tutor"><span class="neo"></span><span style="flex:1"><b class="h3">Ask about this lesson</b><div class="p" style="font-size:13px">Your AI teacher knows exactly where you paused.</div></span><button class="btn ink" style="height:40px;padding:0 14px" onclick="go('tutor')">Ask</button></div>`,
  ][n]
}
window.cycleLang = (b) => { const L = ['EN', 'বাং', 'हिं']; state.lang = L[(L.indexOf(state.lang) + 1) % 3]; b.innerHTML = `<b style="font-size:12px">${state.lang}</b>`; toast(`${ic('globe')} Lesson audio: ${{ EN: 'English', 'বাং': 'Bengali', 'हिं': 'Hindi' }[state.lang]}`) }

const CHAT = [
  ['me', 'Can you explain the quadratic formula like I\'m seeing it for the first time?'],
  ['ai', `Sure, Ananya. Any equation like <b>ax² + bx + c = 0</b> can be solved with one formula:<div class="step"><i>1</i><span><b>x = (−b ± √(b² − 4ac)) / 2a</b></span></div><div class="step"><i>2</i><span>The part under the root, <b>b² − 4ac</b>, is the <b>discriminant</b>. It tells you how many answers there are before you solve.</span></div><div class="step"><i>3</i><span>Try it on <b>x² − 5x + 6 = 0</b>. Here a = 1, b = −5, c = 6.</span></div>`],
  ['me', 'So the discriminant is 25 − 24 = 1?'],
  ['ai', `Exactly right. 1 is positive, so there are <b>two answers</b>: x = (5 ± 1) / 2, which gives <b>x = 3</b> and <b>x = 2</b>. Want 3 practice questions at this level? I'll add them to tomorrow's plan.`],
]
S.tutor = () => `<div class="scr" style="padding-bottom:150px">
  <div class="between up"><button class="iconbtn" onclick="history.back()">${ic('back')}</button><div class="row" style="gap:10px"><span class="neo" style="width:40px;height:40px;border-radius:14px"></span><div><b class="h3">AI teacher</b><div class="p" style="font-size:12px;display:flex;align-items:center;gap:5px"><span style="width:7px;height:7px;border-radius:50%;background:#7BC74D;display:inline-block"></span>Class 10 · Maths</div></div></div><button class="iconbtn" onclick="go('voice')">${ic('mic')}</button></div>
  <p class="eyebrow up d1" style="text-align:center;margin:22px 0 14px">Today</p>
  <div class="chat" id="chat"></div>
  <div class="composer"><div class="sugg">${['Explain with a diagram', 'Give me a harder one', 'In Bengali please', 'Quiz me'].map((s) => `<button onclick="ask('${s}')">${s}</button>`).join('')}</div>
    <div class="box"><button onclick="go('snap')" style="display:grid">${ic('plus')}</button><span>Ask anything, or snap your question</span><button class="send" onclick="go('voice')">${ic('mic')}</button></div></div>
</div>${nav('tutor')}`
function playChat() {
  const box = $('#chat'); if (!box) return
  let i = 0
  const next = () => {
    if (!$('#chat') || i >= CHAT.length) return
    const [who, html] = CHAT[i++]
    if (who === 'ai') {
      const t = document.createElement('div'); t.className = 'msg ai typing'; t.innerHTML = '<i></i><i></i><i></i>'; box.appendChild(t)
      setTimeout(() => { t.remove(); add(who, html); setTimeout(next, 900) }, 900)
    } else { add(who, html); setTimeout(next, 700) }
  }
  const add = (who, html) => { const m = document.createElement('div'); m.className = 'msg ' + who; m.innerHTML = html; box.appendChild(m); box.closest('.scr').scrollTo({ top: 9999, behavior: 'smooth' }) }
  next()
}
window.ask = (q) => {
  const box = $('#chat'); const m = document.createElement('div'); m.className = 'msg me'; m.textContent = q; box.appendChild(m)
  const t = document.createElement('div'); t.className = 'msg ai typing'; t.innerHTML = '<i></i><i></i><i></i>'; box.appendChild(t)
  box.closest('.scr').scrollTo({ top: 9999, behavior: 'smooth' })
  setTimeout(() => {
    t.remove(); const a = document.createElement('div'); a.className = 'msg ai'
    a.innerHTML = q.includes('Bengali') ? 'নিশ্চয়ই! দ্বিঘাত সমীকরণ <b>ax² + bx + c = 0</b>-এর সমাধান: <b>x = (−b ± √(b² − 4ac)) / 2a</b>। ভাজক <b>b² − 4ac</b> বলে দেয় কতগুলো উত্তর হবে।' : q.includes('Quiz') ? 'Great, starting a 5-question quiz on quadratics. Good luck!' : 'Here is a slightly harder one: <b>2x² + 3x − 2 = 0</b>. Find the discriminant first, then tell me how many roots it has.'
    box.appendChild(a); box.closest('.scr').scrollTo({ top: 9999, behavior: 'smooth' })
    if (q.includes('Quiz')) setTimeout(() => go('quiz'), 1200)
  }, 1100)
}

S.voice = () => `<div class="scr dark" style="display:flex;flex-direction:column;justify-content:space-between;padding-bottom:50px">
  <div class="between up"><button class="iconbtn" onclick="history.back()">${ic('back')}</button><span class="eyebrow">Voice practice</span><button class="iconbtn" onclick="cycleLang(this)"><b style="font-size:12px">${state.lang}</b></button></div>
  <div style="display:grid;place-items:center;position:relative">
    <span class="glow" style="position:absolute;width:320px;height:320px;border-radius:50%;background:radial-gradient(circle,rgba(212,247,90,.35),transparent 65%);animation:breathe 3s ease-in-out infinite"></span>
    <div class="avatar" style="width:180px;height:180px"><span class="face" style="width:100px;height:100px"></span></div>
    <div class="wave" style="position:relative;bottom:auto;margin-top:34px">${Array.from({ length: 28 }, (_, i) => `<i style="animation-delay:${(i * 0.09) % 1}s"></i>`).join('')}</div>
  </div>
  <div class="up d2" style="text-align:center">
    <p class="eyebrow" style="color:var(--lime)">Mock interview · Question 2 of 5</p>
    <h2 class="h2" style="color:#fff;margin-top:12px;font-size:26px">“Why do you want to work <em>with us?</em>”</h2>
    <p class="p" style="margin-top:12px;font-size:14px">Answer out loud. You'll get feedback on clarity, grammar and confidence.</p>
    <div class="row" style="justify-content:center;gap:14px;margin-top:26px">
      <button class="iconbtn" onclick="history.back()">${ic('out')}</button>
      <button class="btn lime" style="width:76px;height:76px;border-radius:50%;padding:0" onclick="sheet(feedbackSheet())">${ic('mic')}</button>
      <button class="iconbtn" onclick="toast('Skipped to question 3')">${ic('arrow')}</button>
    </div>
  </div>
</div>`
const feedbackSheet = () => `<span class="eyebrow">Feedback on your answer</span><h2 class="h2" style="margin-top:8px">Good answer. <em>Two quick fixes.</em></h2>
  <div class="row" style="gap:10px;margin-top:16px">${[['Clarity', 82], ['Grammar', 74], ['Confidence', 68]].map(([l, v]) => `<div class="card" style="flex:1;padding:12px;text-align:center"><b class="h2">${v}</b><div class="p" style="font-size:12px">${l}</div></div>`).join('')}</div>
  <div class="card" style="margin-top:10px;font-size:14px;line-height:1.5">Say <b>“I have worked on”</b> instead of “I am working on” for finished work, and name one thing about the company you liked.</div>
  <button class="btn ink full" style="margin-top:14px" data-close data-toast="Saved to your speaking report">Next question</button>`

const QUIZ = [
  ['What does the discriminant b² − 4ac tell you?', ['The value of x', 'How many real roots there are', 'The sum of the roots', 'The highest power'], 1],
  ['Roots of x² − 5x + 6 = 0 are…', ['1 and 6', '−2 and −3', '2 and 3', '5 and 6'], 2],
  ['If b² − 4ac < 0, the equation has…', ['Two equal roots', 'Two real roots', 'No real roots', 'One root'], 2],
]
S.quiz = () => {
  const q = QUIZ[state.quiz.i]
  return `<div class="scr dark" style="padding-bottom:40px">
  <div class="between up"><button class="iconbtn" onclick="state.quiz={i:0,score:0,picked:null};history.back()">${ic('back')}</button><span class="row" style="gap:6px;font-weight:600;font-size:13px;color:var(--lime)">${ic('bolt', 'ic s')} ${state.xp} XP</span></div>
  <div class="qprog up d1" style="margin-top:20px">${QUIZ.map((_, i) => `<i class="${i <= state.quiz.i ? 'on' : ''}"></i>`).join('')}<i></i><i></i></div>
  <span class="eyebrow up d1">Question ${state.quiz.i + 1} of 5 · Quadratic equations</span>
  <h1 class="h1 up d2" style="color:#fff;font-size:31px;margin:14px 0 26px">${q[0]}</h1>
  <div id="opts">${q[1].map((o, i) => `<button class="opt up d${i + 2}" onclick="pick(${i})"><span class="k">${'ABCD'[i]}</span>${o}</button>`).join('')}</div>
  <div id="fb"></div>
</div>`
}
window.pick = (i) => {
  if (state.quiz.picked !== null) return
  state.quiz.picked = i
  const q = QUIZ[state.quiz.i]; const ok = i === q[2]
  const os = document.querySelectorAll('.opt'); os[q[2]].classList.add('right'); if (!ok) os[i].classList.add('wrong')
  if (ok) { state.xp += 20; const x = document.createElement('div'); x.className = 'xp'; x.textContent = '+20 XP'; app.appendChild(x); setTimeout(() => x.remove(), 1300) }
  const last = state.quiz.i === QUIZ.length - 1
  $('#fb').innerHTML = `<div class="feedback" style="margin-top:8px;${ok ? '' : 'background:#FFD3C6'}"><b class="h3">${ok ? 'Correct!' : 'Not quite.'}</b><p style="margin:6px 0 14px;font-size:14px;line-height:1.45">${['b² − 4ac decides the nature of the roots: positive gives two, zero gives one repeated, negative gives none.', '(x − 2)(x − 3) = 0, so x = 2 or x = 3.', 'A negative number has no real square root, so there are no real roots.'][state.quiz.i]}</p><button class="btn ink full" onclick="${last ? "state.quiz={i:0,score:0,picked:null};go('progress');toast('" + ic('cert') + " Quiz done. Added to your progress')" : 'state.quiz.i++;state.quiz.picked=null;go(\'quiz\',true)'}">${last ? 'See my progress' : 'Next question'} ${ic('arrow')}</button></div>`
  $('#fb').scrollIntoView({ behavior: 'smooth', block: 'end' })
}

S.progress = () => `<div class="scr">
  ${topbar(`<button class="iconbtn" onclick="toast(ic('down')+' Report card saved as PDF')">${ic('down')}</button>`)}
  <h1 class="h1 up d1">Your <em>progress</em></h1>
  <div class="card ink row up d2" style="margin-top:18px;gap:16px">
    <div class="ring" style="--p:72"><b>72%</b></div>
    <div style="flex:1"><b class="h3" style="color:#fff">On track for boards</b><p class="p" style="font-size:13px;margin-top:4px">You're ahead of 68% of Class 10 learners this week.</p></div>
  </div>
  <div class="row up d3" style="gap:10px;margin-top:10px">${[['12', 'Day streak', 'flame'], ['34h', 'Learnt', 'clock'], ['3', 'Certificates', 'cert']].map(([v, l, i]) => `<div class="card" style="flex:1;padding:14px">${ic(i, 'ic s')}<b class="h2" style="display:block;margin-top:10px">${v}</b><span class="p" style="font-size:12px">${l}</span></div>`).join('')}</div>
  <div class="sec up d4"><div class="sec-h"><h2 class="h2">Last 5 weeks</h2><span class="p" style="font-size:13px">Minutes a day</span></div>
    <div class="card"><div class="heat">${Array.from({ length: 35 }, (_, i) => `<i class="l${[0, 1, 2, 3, 2, 1, 0, 2, 3, 4, 3, 2, 1, 1, 3, 4, 4, 2, 3, 0, 1, 2, 3, 3, 4, 2, 1, 3, 4, 4, 3, 4, 2, 3, 4][i]}"></i>`).join('')}</div></div></div>
  <div class="sec up d5"><div class="sec-h"><h2 class="h2">Skills</h2><span class="link">AI insights</span></div>
    <div class="card">${[['Algebra', 84], ['Spoken English', 62], ['Physics: Light', 45], ['Interview skills', 38]].map(([s, v]) => `<div class="skill"><div class="between"><span>${s}</span><span>${v}%</span></div>${bar(v)}</div>`).join('')}
    <div class="row" style="gap:10px;padding:12px;border-radius:16px;background:var(--paper);font-size:13px;line-height:1.4;margin-top:4px"><span class="neo" style="width:34px;height:34px;border-radius:12px"></span><span>Your Physics score drops on ray diagrams. I've added a 10-minute visual lesson to Thursday.</span></div></div></div>
  <div class="sec up d6"><div class="sec-h"><h2 class="h2">Certificates</h2></div>
    <div class="cert"><span class="seal">VERI<br>FIED</span><span class="eyebrow" style="color:#A39DB5">Certificate of completion</span><h2 class="h2" style="color:#fff;margin-top:30px;max-width:200px">Excel <em>essentials</em></h2><p class="p" style="font-size:12px;margin-top:8px;position:relative">Ananya Sarkar · 8 Dec 2026 · ID LRN-24081</p><button class="btn lime" style="height:40px;margin-top:14px;position:relative" onclick="toast(ic('check')+' Shared to LinkedIn')">Share</button></div></div>
</div>${nav('progress')}`

S.live = () => `<div class="scr">
  <div class="between up"><button class="iconbtn" onclick="history.back()">${ic('back')}</button><span class="eyebrow">Live classes</span><button class="iconbtn" onclick="toast(ic('cal')+' Synced to your calendar')">${ic('cal')}</button></div>
  <h1 class="h1 up d1" style="margin-top:22px">Learn <em>together</em></h1>
  <p class="p up d2" style="margin-top:8px">Live sessions with faculty. Recordings and an AI summary land in your course after.</p>
  <div class="sec up d3">
    <div class="live now"><div class="when"><b>6</b><span>PM</span></div><div style="flex:1"><span class="rec" style="color:var(--lime)">LIVE TODAY</span><b class="h3" style="display:block;margin-top:5px">Mock interview workshop</b><div class="p" style="font-size:13px;margin-top:4px">Learnet faculty · 214 joined</div><button class="btn lime" style="height:40px;margin-top:12px" onclick="toast(ic('live')+' Joining class…')">Join now</button></div></div>
    ${[['10', 'Dec', 'Class 10: Light and lenses doubt clinic', 'Moumita Paul · 60 min'], ['11', 'Dec', 'Excel: Pivot tables from scratch', 'Sourav Basu · 45 min'], ['13', 'Dec', 'Group discussion practice', 'Tanushree Ghosh · 40 min']].map(([d, m, t, s]) => `<div class="live"><div class="when"><b>${d}</b><span>${m}</span></div><div style="flex:1"><b class="h3" style="display:block">${t}</b><div class="p" style="font-size:13px;margin-top:4px">${s}</div><button class="chip" style="margin-top:10px" onclick="this.classList.add('on');this.innerHTML=ic('check','ic s')+' Reminder set'">${ic('bell', 'ic s')} Remind me</button></div></div>`).join('')}
  </div>
</div>`

S.profile = () => `<div class="scr">
  ${topbar('')}
  <div class="row up d1" style="gap:14px"><span class="ava lime" style="width:64px;height:64px;border-radius:22px;font-size:22px">AS</span><div><h1 class="h2">Ananya Sarkar</h1><p class="p" style="font-size:13px;margin-top:3px">Class 10 · WBBSE · Kolkata</p></div></div>
  <div class="card ink up d2" style="margin-top:18px;display:flex;justify-content:space-between;align-items:center"><div><span class="eyebrow" style="color:#A39DB5">Plan</span><b class="h3" style="display:block;color:#fff;margin-top:4px">Learnet Plus</b><span class="p" style="font-size:13px">Renews 9 Jan · all courses</span></div><button class="btn lime" style="height:40px" onclick="sheet(planSheet())">Manage</button></div>
  <div class="card up d3" style="margin-top:12px;padding:4px 16px">
    <div class="set"><span class="si">${ic('globe', 'ic s')}</span><b style="font-size:14px">Learning language</b><div class="seg">${['EN', 'বাং', 'हिं'].map((l, i) => `<button class="${i === 0 ? 'on' : ''}" onclick="this.parentNode.querySelectorAll('button').forEach(b=>b.classList.remove('on'));this.classList.add('on')">${l}</button>`).join('')}</div></div>
    <div class="set"><span class="si">${ic('wifi', 'ic s')}</span><b style="font-size:14px">Download on Wi-Fi only</b><button class="tog on" onclick="this.classList.toggle('on')"></button></div>
    <div class="set"><span class="si">${ic('bell', 'ic s')}</span><b style="font-size:14px">Daily study reminder</b><span class="v">7:00 PM</span></div>
    <div class="set"><span class="si">${ic('users', 'ic s')}</span><b style="font-size:14px">Parent progress report</b><button class="tog on" onclick="this.classList.toggle('on')"></button></div>
    <button class="set" onclick="toast(ic('down')+' 3 courses · 1.2 GB on this phone')"><span class="si">${ic('down', 'ic s')}</span><b style="font-size:14px">Offline downloads</b><span class="v">1.2 GB ${ic('arrow', 'ic s')}</span></button>
  </div>
  <div class="card up d4" style="margin-top:12px;padding:4px 16px">
    <button class="set" onclick="toast(ic('help')+' Support usually replies in 1 hour')"><span class="si">${ic('help', 'ic s')}</span><b style="font-size:14px">Help and support</b><span class="v">${ic('arrow', 'ic s')}</span></button>
    <button class="set" onclick="go('splash')"><span class="si">${ic('out', 'ic s')}</span><b style="font-size:14px">Log out</b></button>
  </div>
  <p class="p up d5" style="text-align:center;font-size:12px;margin-top:20px">Prototype · demo data only</p>
</div>${nav('profile')}`
const planSheet = () => `<span class="eyebrow">Your plan</span><h2 class="h2" style="margin-top:8px">Learnet <em>Plus</em></h2>
  ${[['Free', 'First module of every course, 5 AI questions a day'], ['Plus', 'Every course, unlimited AI teacher, live classes, certificates']].map(([t, s], i) => `<div class="card" style="margin-top:10px;${i ? 'border:1.5px solid var(--ink)' : ''}"><div class="between"><b class="h3">${t}</b>${i ? '<span class="tag lime">Current</span>' : ''}</div><p class="p" style="font-size:13px;margin-top:4px">${s}</p></div>`).join('')}
  <button class="btn ink full" style="margin-top:14px" data-close>Done</button>`


S.login = () => `<div class="scr dark" style="display:flex;flex-direction:column;padding-bottom:40px">
  <div class="between up"><button class="iconbtn" onclick="history.back()">${ic('back')}</button><span class="eyebrow">Step 2 of 3</span></div>
  <h1 class="h1 up d1" style="margin-top:28px;color:#fff">Your <em style="color:var(--lime)">mobile</em><br>number</h1>
  <p class="p up d2" style="margin-top:12px">We'll send a one-time code. No password to remember.</p>
  <div class="row up d3" style="margin-top:26px;gap:8px"><span class="goal" style="width:auto;padding:16px 14px;font-weight:600">🇮🇳 +91</span><span class="goal" style="font:600 20px var(--disp);letter-spacing:.06em;color:#fff">98300 12345</span></div>
  <div class="up d4" style="margin-top:22px"><span class="eyebrow">Enter the 6-digit code</span>
    <div class="row" style="gap:8px;margin-top:10px">${'482913'.split('').map((d, i) => `<span style="flex:1;height:58px;border-radius:16px;background:var(--ink-2);display:grid;place-items:center;font:600 24px var(--disp);color:#fff;border:1.5px solid ${i < 6 ? 'var(--lime)' : 'transparent'};animation:up .5s ${0.3 + i * 0.08}s var(--ease) both">${d}</span>`).join('')}</div>
    <p class="p" style="font-size:13px;margin-top:12px">Code sent by SMS · Resend in 0:24</p></div>
  <div style="flex:1"></div>
  <button class="btn lime full up d5" onclick="go('home');toast(ic('check')+' Welcome to Learnet, Ananya')">Verify and continue ${ic('arrow')}</button>
</div>`

S.snap = () => `<div class="scr dark" style="padding:0">
  <div style="position:absolute;inset:0;background:linear-gradient(160deg,#2a2540,#0d0b14)"></div>
  <div style="position:absolute;left:28px;right:28px;top:190px;height:250px;border-radius:26px;background:#F3EEE4;color:#14111F;padding:24px;transform:rotate(-2deg);box-shadow:0 30px 60px -20px #000">
    <p style="font:500 13px var(--sans);color:#6E6880;margin:0">Exercise 4.3 · Q2</p>
    <p style="font:500 22px/1.4 var(--serif);margin:14px 0 0">Find the roots of the quadratic equation <b style="font-family:var(--sans)">2x² − 7x + 3 = 0</b> using the quadratic formula.</p>
  </div>
  <div style="position:absolute;left:20px;right:20px;top:170px;height:290px;border:2px solid var(--lime);border-radius:30px;box-shadow:0 0 0 999px rgba(13,11,20,.55)"><span style="position:absolute;left:0;right:0;height:2px;background:var(--lime);box-shadow:0 0 20px var(--lime);animation:scan 2s ease-in-out infinite"></span></div>
  <style>@keyframes scan{0%,100%{top:8%}50%{top:92%}}</style>
  <div class="between" style="position:absolute;top:58px;left:20px;right:20px"><button class="iconbtn" onclick="history.back()">${ic('back')}</button><span class="eyebrow" style="color:#fff">Snap a question</span><span style="width:42px"></span></div>
  <div style="position:absolute;left:20px;right:20px;bottom:40px;text-align:center">
    <p class="p" style="margin-bottom:18px">Point at any textbook or worksheet question</p>
    <button class="btn lime" style="width:76px;height:76px;border-radius:50%;padding:0" onclick="sheet(snapSheet())">${ic('spark')}</button>
  </div>
</div>`
const snapSheet = () => `<span class="eyebrow">Question found · Class 10 Maths</span><h2 class="h2" style="margin-top:8px">2x² − 7x + 3 = 0</h2>
  <div class="card" style="margin-top:12px;font-size:14px;line-height:1.6"><b>1.</b> a = 2, b = −7, c = 3<br><b>2.</b> Discriminant = 49 − 24 = 25<br><b>3.</b> x = (7 ± 5) / 4, so <b>x = 3</b> or <b>x = ½</b></div>
  <div class="row" style="gap:8px;margin-top:12px"><button class="btn ghost" style="flex:1" data-close data-toast="Saved to your doubts">Save</button><button class="btn ink" style="flex:1" onclick="this.closest('.sheet').previousSibling.click();go('tutor')">Explain step by step</button></div>`
window.snapSheet = snapSheet

S.board = () => `<div class="scr">
  <div class="between up"><button class="iconbtn" onclick="history.back()">${ic('back')}</button><span class="eyebrow">Leaderboard</span><span style="width:42px"></span></div>
  <h1 class="h1 up d1" style="margin-top:22px">This week's <em>top learners</em></h1>
  <div class="chips up d2" style="margin-top:14px">${['My class', 'My school', 'Kolkata', 'All India'].map((c, i) => `<button class="chip ${i === 0 ? 'on' : ''}" onclick="this.parentNode.querySelectorAll('.chip').forEach(b=>b.classList.remove('on'));this.classList.add('on')">${c}</button>`).join('')}</div>
  <div class="row up d3" style="align-items:flex-end;gap:10px;margin-top:26px">${[['RB', 'Rohan', '2,140', 2, 110, 'violet'], ['PM', 'Priya', '2,610', 1, 150, 'lime'], ['KD', 'Kabir', '1,980', 3, 86, 'coral']].map(([a, n, x, r, h, c]) => `<div style="flex:1;text-align:center"><span class="ava ${c}" style="margin:0 auto 8px">${a}</span><b style="font-size:13px">${n}</b><div class="p" style="font-size:12px">${x} XP</div><div style="height:${h}px;margin-top:8px;border-radius:18px 18px 6px 6px;background:${r === 1 ? 'var(--ink)' : 'var(--card)'};border:1px solid var(--line);display:grid;place-items:center;font:700 34px var(--disp);color:${r === 1 ? 'var(--lime)' : 'var(--ink)'}">${r}</div></div>`).join('')}</div>
  <div class="card up d4" style="margin-top:14px;padding:4px 16px">${[['4', 'AS', 'You · Ananya', '1,240', 'ink'], ['5', 'SM', 'Sneha', '1,190', 'sky'], ['6', 'AR', 'Arjun', '1,050', 'violet'], ['7', 'TD', 'Tania', '990', 'coral']].map(([r, a, n, x, c]) => `<div class="set" ${r === '4' ? 'style="font-weight:700"' : ''}><b style="width:18px">${r}</b><span class="ava sm ${c}">${a}</span><span style="font-size:14px">${n}</span><span class="v">${x} XP</span></div>`).join('')}</div>
</div>`

/* ---------- router ---------- */
window.go = (r, replace) => { if (replace) { render(r) } else location.hash = r }
window.toggleGoal = (k, b) => { state.goal.has(k) ? state.goal.delete(k) : state.goal.add(k); b.classList.toggle('on') }
window.togglePlan = (i, b) => { state.plan.has(i) ? state.plan.delete(i) : state.plan.add(i); b.closest('.plan').classList.toggle('done'); if (state.plan.has(i)) { state.xp += 10 } }
Object.assign(window, { ic, toast, sheet, notifs, feedbackSheet, planSheet, state })
function render(r) {
  const [name, arg] = (r || 'splash').split('/')
  const f = S[name] || S.home
  app.innerHTML = f(arg)
  if (name === 'tutor') setTimeout(playChat, 400)
  parent !== window && parent.postMessage({ screen: name }, '*')
}
addEventListener('hashchange', () => render(location.hash.slice(1)))
addEventListener('message', (e) => { if (e.data && e.data.go) location.hash = e.data.go })
render(location.hash.slice(1))
