/* ============ VIOLET · app.js ============ */

/* ---- particles background ---- */
(function particles(){
  const c=document.getElementById('bg-canvas'),x=c.getContext('2d');
  let w,h,pts=[];
  function size(){w=c.width=innerWidth;h=c.height=innerHeight;
    const n=Math.min(90,Math.floor(w*h/16000));pts=[];
    for(let i=0;i<n;i++)pts.push({x:Math.random()*w,y:Math.random()*h,vx:(Math.random()-.5)*.35,vy:(Math.random()-.5)*.35,r:Math.random()*1.8+.4});}
  size();addEventListener('resize',size);
  function loop(){
    x.clearRect(0,0,w,h);
    for(const p of pts){p.x+=p.vx;p.y+=p.vy;
      if(p.x<0||p.x>w)p.vx*=-1;if(p.y<0||p.y>h)p.vy*=-1;
      x.beginPath();x.arc(p.x,p.y,p.r,0,7);x.fillStyle='rgba(192,132,252,.6)';x.fill();}
    for(let i=0;i<pts.length;i++)for(let j=i+1;j<pts.length;j++){
      const a=pts[i],b=pts[j],d=Math.hypot(a.x-b.x,a.y-b.y);
      if(d<120){x.strokeStyle=`rgba(139,92,246,${.14*(1-d/120)})`;x.lineWidth=.6;
        x.beginPath();x.moveTo(a.x,a.y);x.lineTo(b.x,b.y);x.stroke();}}
    requestAnimationFrame(loop);
  }loop();
})();

/* ---- helpers ---- */
const $=(s,r=document)=>r.querySelector(s);
const app=$('#app');
const norm=s=>s.trim().toLowerCase().replace(/\s+/g,' ');
const PROG=JSON.parse(localStorage.getItem('violet_prog')||'{}');
const saveProg=()=>localStorage.setItem('violet_prog',JSON.stringify(PROG));

function toast(msg){
  let t=$('.toast');if(!t){t=document.createElement('div');t.className='toast';document.body.appendChild(t);}
  t.textContent=msg;requestAnimationFrame(()=>t.classList.add('show'));
  clearTimeout(t._t);t._t=setTimeout(()=>t.classList.remove('show'),2200);
}
function confetti(){
  const cols=['#8b5cf6','#e879f9','#a855f7','#c084fc','#fff'];
  for(let i=0;i<70;i++){const d=document.createElement('div');d.className='confetti';
    d.style.left=Math.random()*100+'vw';d.style.background=cols[i%cols.length];
    d.style.transform=`rotate(${Math.random()*360}deg)`;document.body.appendChild(d);
    const dur=1500+Math.random()*1500;
    d.animate([{transform:`translateY(0) rotate(0)`,opacity:1},
      {transform:`translateY(${innerHeight+60}px) rotate(${720*Math.random()}deg)`,opacity:.2}],
      {duration:dur,easing:'cubic-bezier(.2,.6,.4,1)'}).onfinish=()=>d.remove();}
}

/* ---- nav ---- */
const NAV=[['/','Главная'],['/grammar','Грамматика'],['/wordform','Словообр.'],['/vocab','Лексика'],['/reading','Чтение'],['/writing','Письмо'],['/listening','Аудио'],['/speaking','Говорение'],['/irregular','Глаголы']];
function buildNav(){
  $('#nav-links').innerHTML=NAV.map(([h,t])=>`<a href="#${h}" data-link>${t}</a>`).join('');
}
$('#burger').onclick=()=>$('#nav-links').classList.toggle('open');
document.addEventListener('click',e=>{if(e.target.closest('[data-link]'))$('#nav-links').classList.remove('open');});

/* ---- card hover glow ---- */
function bindGlow(){
  app.querySelectorAll('.card').forEach(c=>c.addEventListener('mousemove',e=>{
    const r=c.getBoundingClientRect();
    c.style.setProperty('--mx',(e.clientX-r.left)+'px');
    c.style.setProperty('--my',(e.clientY-r.top)+'px');}));
}

/* =================== VIEWS =================== */
function viewHome(){
  const sections=[['grammar'],['wordform'],['vocab'],['reading'],['writing'],['listening'],['speaking'],['irregular']];
  const done=Object.values(PROG).filter(p=>p.best!=null).length;
  const cards=sections.map(([k])=>{
    const d=DATA[k],p=PROG[k]||{};
    const pct=p.best!=null?p.best:0;
    return `<a class="card" href="#/${k}" data-link>
      <span class="tag">${d.tag}</span>
      <div class="ic">${d.icon}</div>
      <h3>${d.title}</h3>
      <p>${d.desc.slice(0,84)}…</p>
      ${DATA[k].items||k==='irregular'?`<div class="bar"><i style="width:${pct}%"></i></div>`:''}
    </a>`;}).join('');
  return `<section class="view">
    <div class="hero">
      <div>
        <span class="eyebrow">B1+ → B2 · цель НИУ ВШЭ</span>
        <h1 class="title">Подготовка к <span class="grad">ЕГЭ&nbsp;по&nbsp;английскому</span><br>без скучных учебников</h1>
        <p class="lead">Интерактивная платформа с заданиями в формате ФИПИ и Решу ЕГЭ: грамматика, словообразование, лексика, чтение, письмо и говорение. Решай, получай объяснения, следи за прогрессом.</p>
        <div class="hero-cta">
          <a class="btn btn-primary" href="#/grammar" data-link>Начать тренировку →</a>
          <a class="btn btn-ghost" href="#/writing" data-link>Шаблоны письма</a>
        </div>
        <div class="stat-row">
          <div class="stat"><b>40+</b><span>ЗАДАНИЙ</span></div>
          <div class="stat"><b>9</b><span>РАЗДЕЛОВ</span></div>
          <div class="stat"><b>${done}/8</b><span>ПРОЙДЕНО</span></div>
        </div>
      </div>
    </div>
    <div class="section-head"><h2>Разделы экзамена</h2></div>
    <div class="grid">${cards}</div>
  </section>`;
}

/* ---- QUIZ engine (grammar / wordform / vocab) ---- */
function viewQuiz(key){
  const d=DATA[key];
  let i=0,score=0,answered=false;
  app.innerHTML=`<section class="view">
    <div class="back" data-link href="#/">← Все разделы</div>
    <span class="eyebrow">${d.tag}</span>
    <h1 class="title" style="font-size:clamp(28px,5vw,46px)">${d.title}</h1>
    <p class="lead" style="margin-bottom:8px">${d.desc}</p>
    <div class="panel" id="quiz"></div>
  </section>`;
  bindNavActive();
  const quiz=$('#quiz');

  function render(){
    answered=false;
    const it=d.items[i];
    const prog=Math.round(i/d.items.length*100);
    let body=`<div class="q-progress">
        <span class="count">${String(i+1).padStart(2,'0')} / ${d.items.length}</span>
        <div class="track"><i style="width:${prog}%"></i></div>
        <span class="count">★ ${score}</span></div>`;

    if(d.type==='choice'){
      body+=`<div class="q-stem">${it.stem.replace('___','<span class="gap">?</span>')}</div>
        <div class="q-context">Выбери подходящее по смыслу слово.</div>
        <div class="options">${it.options.map((o,k)=>
          `<div class="opt" data-k="${k}"><span class="key">${'ABCD'[k]}</span>${o}</div>`).join('')}</div>`;
    } else { // fill (grammar / wordform)
      body+=`<div class="q-stem">${it.stem.replace('___','<span class="gap">___</span>')}</div>
        <div class="q-context">Опорное слово: <b>${it.word}</b> — поставь его в нужную форму.</div>
        <div class="fill"><input id="ans" placeholder="введи ответ…" autocomplete="off" spellcheck="false"></div>
        <div class="hint">Подсказка: учитывай <b>время / часть речи</b>. Enter — проверить.</div>`;
    }
    body+=`<div id="post"></div>
      <div class="row-actions">
        <button class="btn btn-primary" id="checkBtn">${d.type==='choice'?'Дальше →':'Проверить'}</button>
        <button class="btn btn-ghost" id="skipBtn">Пропустить</button>
      </div>`;
    quiz.innerHTML=body;

    if(d.type==='choice'){
      $('#checkBtn').style.display='none';
      quiz.querySelectorAll('.opt').forEach(o=>o.onclick=()=>pickChoice(+o.dataset.k));
    } else {
      const inp=$('#ans');inp.focus();
      inp.onkeydown=e=>{if(e.key==='Enter')checkFill();};
      $('#checkBtn').onclick=()=>answered?next():checkFill();
    }
    $('#skipBtn').onclick=next;
  }

  function explain(ok,it){
    $('#post').innerHTML=`<div class="explain"><b>${ok?'✓ Верно':'✗ Не совсем'}.</b> ${it.rule}
      ${!ok?`<br>Правильный ответ: <b>${(it.answer?it.answer:[it.options[it.answer]]).join(' / ')}</b>`:''}</div>`;
  }
  function pickChoice(k){
    if(answered)return;answered=true;
    const it=d.items[i],opts=quiz.querySelectorAll('.opt');
    opts.forEach(o=>o.classList.add('disabled'));
    opts[it.answer].classList.add('correct');
    const ok=k===it.answer;
    if(!ok)opts[k].classList.add('wrong');else{score++;}
    explain(ok,{rule:it.rule,answer:[it.options[it.answer]]});
    $('#checkBtn').style.display='';$('#checkBtn').textContent=i+1<d.items.length?'Дальше →':'Результат →';
    $('#checkBtn').onclick=next;
  }
  function checkFill(){
    if(answered)return;
    const it=d.items[i],inp=$('#ans'),val=norm(inp.value);
    if(!val){inp.focus();return;}
    answered=true;
    const ok=it.answer.some(a=>norm(a)===val);
    inp.classList.add(ok?'correct':'wrong');inp.disabled=true;
    if(ok)score++;
    explain(ok,it);
    $('#checkBtn').textContent=i+1<d.items.length?'Дальше →':'Результат →';
  }
  function next(){
    i++;
    if(i>=d.items.length)return finish();
    render();
  }
  function finish(){
    const pct=Math.round(score/d.items.length*100);
    PROG[key]={best:Math.max(pct,(PROG[key]&&PROG[key].best)||0),last:pct};saveProg();
    if(pct>=70)confetti();
    const off=2*Math.PI*72,dash=off*(1-pct/100);
    quiz.innerHTML=`<div class="result">
      <div class="ring">
        <svg width="170" height="170"><circle cx="85" cy="85" r="72" stroke="rgba(255,255,255,.08)" stroke-width="12" fill="none"/>
          <circle cx="85" cy="85" r="72" stroke="url(#g)" stroke-width="12" fill="none" stroke-linecap="round"
            stroke-dasharray="${off}" stroke-dashoffset="${off}" id="ringp"/>
          <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stop-color="#8b5cf6"/><stop offset="1" stop-color="#e879f9"/></linearGradient></defs></svg>
        <div class="lbl">${pct}%</div></div>
      <h2 style="font-size:26px">${pct>=80?'Отлично! 🔥':pct>=60?'Хороший результат 👍':'Есть над чем поработать 💪'}</h2>
      <p class="lead" style="margin:10px auto 22px">Правильных ответов: <b style="color:#fff">${score} из ${d.items.length}</b>. ${pct>=70?'Ты уверенно держишь уровень B2 в этом разделе.':'Повтори объяснения и пройди ещё раз — закрепи правила.'}</p>
      <div class="row-actions" style="justify-content:center">
        <button class="btn btn-primary" id="again">Пройти заново</button>
        <a class="btn btn-ghost" href="#/" data-link>На главную</a>
      </div></div>`;
    requestAnimationFrame(()=>{const r=$('#ringp');if(r)r.style.transition='stroke-dashoffset 1.1s cubic-bezier(.2,.7,.2,1)',r.style.strokeDashoffset=dash;});
    $('#again').onclick=()=>{i=0;score=0;render();};
  }
  render();
}

/* ---- READING ---- */
function viewReading(){
  const d=DATA.reading;let answered=false,score=0;
  let text=d.text.join('\n\n');
  d.gaps.forEach(g=>text=text.replace('('+g.id+')___',`<span class="gap" data-g="${g.id}">(${g.id})___</span>`));
  app.innerHTML=`<section class="view">
    <div class="back" data-link href="#/">← Все разделы</div>
    <span class="eyebrow">${d.tag}</span>
    <h1 class="title" style="font-size:clamp(28px,5vw,46px)">${d.title}</h1>
    <p class="lead">${d.desc}</p>
    <div class="panel"><div class="read-text">${text.split('\n\n').map(p=>`<p>${p}</p>`).join('')}</div></div>
    <div class="panel" id="gaps">${d.gaps.map(g=>`
      <div style="margin-bottom:22px" data-row="${g.id}">
        <div class="q-stem" style="font-size:17px">Пропуск ${g.id}</div>
        <div class="options" style="margin-top:10px">${g.options.map((o,k)=>
          `<div class="opt" data-g="${g.id}" data-k="${k}"><span class="key">${'ABCD'[k]}</span>${o}</div>`).join('')}</div>
        <div class="post-${g.id}"></div>
      </div>`).join('')}
      <div class="row-actions"><button class="btn btn-primary" id="rcheck">Проверить всё</button>
        <a class="btn btn-ghost" href="#/" data-link>На главную</a></div>
    </div></section>`;
  bindNavActive();
  const picks={};
  app.querySelectorAll('.opt').forEach(o=>o.onclick=()=>{
    if(answered)return;const g=o.dataset.g;
    app.querySelectorAll(`.opt[data-g="${g}"]`).forEach(x=>x.style.outline='');
    o.style.outline='2px solid var(--violet)';picks[g]=+o.dataset.k;});
  $('#rcheck').onclick=()=>{
    if(answered)return;answered=true;score=0;
    d.gaps.forEach(g=>{
      const sel=picks[g.id];
      app.querySelectorAll(`.opt[data-g="${g.id}"]`).forEach(o=>{o.classList.add('disabled');o.style.outline='';});
      const right=app.querySelector(`.opt[data-g="${g.id}"][data-k="${g.answer}"]`);
      right.classList.add('correct');
      if(sel===g.answer)score++;
      else if(sel!=null)app.querySelector(`.opt[data-g="${g.id}"][data-k="${sel}"]`).classList.add('wrong');
      $('.post-'+g.id).innerHTML=`<div class="explain">${g.rule}</div>`;
    });
    const pct=Math.round(score/d.gaps.length*100);
    PROG.reading={best:Math.max(pct,(PROG.reading&&PROG.reading.best)||0),last:pct};saveProg();
    if(pct>=70)confetti();
    toast(`Результат: ${score}/${d.gaps.length} (${pct}%)`);
    $('#rcheck').textContent='Готово ✓';$('#rcheck').disabled=true;
  };
}

/* ---- IRREGULAR trainer ---- */
function viewIrregular(){
  const pool=[...IRREGULAR].sort(()=>Math.random()-.5);
  let i=0,score=0,answered=false;
  app.innerHTML=`<section class="view">
    <div class="back" data-link href="#/">← Все разделы</div>
    <span class="eyebrow">Тренажёр</span>
    <h1 class="title" style="font-size:clamp(28px,5vw,46px)">Неправильные глаголы ⚡</h1>
    <p class="lead">Введи вторую (Past Simple) и третью (Past Participle) формы. ${IRREGULAR.length} глаголов.</p>
    <div class="panel" id="ir"></div></section>`;
  bindNavActive();
  function render(){
    answered=false;const v=pool[i];const prog=Math.round(i/pool.length*100);
    $('#ir').innerHTML=`<div class="q-progress">
        <span class="count">${i+1} / ${pool.length}</span>
        <div class="track"><i style="width:${prog}%"></i></div><span class="count">★ ${score}</span></div>
      <div class="q-stem" style="font-size:34px;text-align:center;margin:10px 0 24px">${v[0]}</div>
      <div style="display:grid;gap:14px;max-width:420px;margin:0 auto">
        <div class="fill"><span class="hint">Past Simple (V2)</span><input id="v2" autocomplete="off" spellcheck="false"></div>
        <div class="fill"><span class="hint">Past Participle (V3)</span><input id="v3" autocomplete="off" spellcheck="false"></div>
      </div>
      <div id="ipost"></div>
      <div class="row-actions" style="justify-content:center">
        <button class="btn btn-primary" id="ick">Проверить</button>
        <button class="btn btn-ghost" id="isk">Не знаю</button></div>`;
    $('#v2').focus();
    const fwd=e=>{if(e.key==='Enter'){if(e.target.id==='v2')$('#v3').focus();else check();}};
    $('#v2').onkeydown=fwd;$('#v3').onkeydown=fwd;
    $('#ick').onclick=()=>answered?next():check();
    $('#isk').onclick=()=>{reveal(false);};
  }
  const ok=(inp,forms)=>forms.split('/').map(s=>norm(s)).includes(norm(inp));
  function reveal(count){
    answered=true;const v=pool[i];
    const a2=ok($('#v2').value,v[1]),a3=ok($('#v3').value,v[2]);
    $('#v2').classList.add(a2?'correct':'wrong');$('#v3').classList.add(a3?'correct':'wrong');
    $('#v2').disabled=$('#v3').disabled=true;
    const allok=count&&a2&&a3;if(allok)score++;
    $('#ipost').innerHTML=`<div class="explain"><b>${v[0]}</b> — <b>${v[1]}</b> — <b>${v[2]}</b></div>`;
    $('#ick').textContent=i+1<pool.length?'Дальше →':'Результат →';
  }
  function check(){if(!answered)reveal(true);else next();}
  function next(){i++;if(i>=pool.length)return finish();render();}
  function finish(){
    const pct=Math.round(score/pool.length*100);
    PROG.irregular={best:Math.max(pct,(PROG.irregular&&PROG.irregular.best)||0),last:pct};saveProg();
    if(pct>=70)confetti();
    $('#ir').innerHTML=`<div class="result"><div class="result"><div class="score">${pct}%</div>
      <p class="lead" style="margin:6px auto 20px">${score} из ${pool.length} глаголов верно.</p>
      <div class="row-actions" style="justify-content:center">
        <button class="btn btn-primary" id="ag">Ещё раз</button>
        <a class="btn btn-ghost" href="#/" data-link>На главную</a></div></div></div>`;
    $('#ag').onclick=()=>viewIrregular();
  }
  render();
}

/* ---- WRITING ---- */
function viewWriting(){
  const w=WRITING;
  const block=(b)=>`<div class="panel">
    <span class="eyebrow">${b.title.split('·')[0]}</span>
    <h2 style="font-size:24px;margin-bottom:8px">${b.title}</h2>
    <p class="lead" style="font-size:15px">${b.intro}</p>
    <div class="tip-list">${b.checklist.map((c,k)=>`<div class="tip"><div class="n">${k+1}</div><div><h4>${c}</h4></div></div>`).join('')}</div>
    <h4 style="margin:24px 0 10px;color:var(--violet-bright)">Готовый шаблон</h4>
    <div class="tmpl">${b.template.replace(/</g,'&lt;')}</div>
    <h4 style="margin:24px 0 8px;color:var(--violet-bright)">Полезные фразы-клише</h4>
    <div>${b.phrases.map(p=>`<span class="chip">${p}</span>`).join('')}</div>
  </div>`;
  app.innerHTML=`<section class="view">
    <div class="back" data-link href="#/">← Все разделы</div>
    <span class="eyebrow">Задания 37–38</span>
    <h1 class="title" style="font-size:clamp(28px,5vw,46px)">Письмо ✍️</h1>
    <p class="lead">Шаблоны, чек-листы и клише, которые приносят максимум баллов за организацию текста.</p>
    ${block(w.email)}${block(w.essay)}</section>`;
  bindNavActive();
}

/* ---- LISTENING / SPEAKING (strategy pages) ---- */
const STRAT={
  listening:{icon:"🎧",tag:"Задания 1–9",title:"Аудирование",
    lead:"Главное в аудировании — не услышать каждое слово, а поймать ключевую идею. Аудио звучит дважды.",
    tips:[
      ["Читай задания заранее","Пока идёт инструкция, успей прочитать утверждения и подчеркнуть ключевые слова."],
      ["True / False / Not stated","«Not stated» — если в тексте об этом ВООБЩЕ не говорят. «False» — если говорят противоположное. Не путай!"],
      ["Лови синонимы, а не повторы","Правильный ответ почти никогда не дублирует слова из аудио — ищи перефразирование."],
      ["Первое прослушивание — общий смысл","Второе — проверка и спорные пункты. Не зависай на одном вопросе."],
      ["Distractors","В записи специально упоминают неверные варианты, чтобы сбить. Дослушивай мысль до конца."]
    ],
    chips:["I’d say…","as far as I know","it is mentioned that…","the speaker claims…","on the contrary","not stated"]},
  speaking:{icon:"🎙️",tag:"Задания 1–4 (устн.)",title:"Говорение",
    lead:"Устная часть — 4 задания. Говори бегло, держи структуру и укладывайся в тайминг.",
    tips:[
      ["Задание 1 · Чтение вслух","Читай выразительно, делай паузы на запятых. Следи за интонацией вопросов."],
      ["Задание 2 · Вопросы","Задай 5 прямых вопросов по пунктам. Только полные вопросы (Do/Does/What/How much…), без косвенных."],
      ["Задание 3 · Фото","Описывай ОДНО фото по плану: where/when, who, what doing, why this photo, your feelings."],
      ["Задание 4 · Два фото","Сравни и противопоставь: что общего → чем отличаются → какое нравится больше и почему."],
      ["Тайминг","Не молчи. Лучше простое верное предложение, чем долгая пауза. Заучи шаблонные фразы-переходы."]
    ],
    chips:["I’ve chosen photo number…","In the picture I can see…","Both photos show…","The main difference is…","As for me, I’d prefer…","Let me start by saying…"]}
};
function viewStrat(key){
  const s=STRAT[key];
  app.innerHTML=`<section class="view">
    <div class="back" data-link href="#/">← Все разделы</div>
    <span class="eyebrow">${s.tag}</span>
    <h1 class="title" style="font-size:clamp(28px,5vw,46px)">${s.title} ${s.icon}</h1>
    <p class="lead">${s.lead}</p>
    <div class="panel"><div class="tip-list">${s.tips.map((t,k)=>
      `<div class="tip"><div class="n">${k+1}</div><div><h4>${t[0]}</h4><p>${t[1]}</p></div></div>`).join('')}</div>
      <h4 style="margin:24px 0 8px;color:var(--violet-bright)">Речевые клише</h4>
      <div>${s.chips.map(c=>`<span class="chip">${c}</span>`).join('')}</div></div></section>`;
  bindNavActive();
}

/* =================== ROUTER =================== */
function bindNavActive(){
  const h=location.hash.replace('#','')||'/';
  $('#nav-links').querySelectorAll('a').forEach(a=>
    a.classList.toggle('active',a.getAttribute('href')==='#'+h));
}
function router(){
  const h=(location.hash.replace('#','')||'/');
  window.scrollTo({top:0});
  if(h==='/'||h===''){app.innerHTML=viewHome();bindGlow();bindNavActive();return;}
  const key=h.replace('/','');
  if(['grammar','wordform','vocab'].includes(key))return viewQuiz(key);
  if(key==='reading')return viewReading();
  if(key==='irregular')return viewIrregular();
  if(key==='writing')return viewWriting();
  if(key==='listening'||key==='speaking')return viewStrat(key);
  location.hash='/';
}
buildNav();
addEventListener('hashchange',router);
router();
