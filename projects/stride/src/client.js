const $=s=>document.querySelector(s),root=$('#root'),modal=$('#modal')
const esc=v=>String(v??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'","&#39;")
const paths={
 grid:'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',
 map:'M3 5l6-2 6 2 6-2v16l-6 2-6-2-6 2zM9 3v16M15 5v16',
 book:'M5 6a3 3 0 013-3h12v18H8a3 3 0 010-6h12M5 6v12M9 7h7M9 10h4',
 chart:'M4 20h16M6 16v-6m6 6V4m6 12V8',
 chat:'M21 11a9 9 0 01-9 9 11 11 0 01-5-1l-5 2 1.8-5A9 9 0 1121 11ZM8 11h.1M12 11h.1M16 11h.1',
 add:'M12 5v14M5 12h14',clock:'M21 12a9 9 0 11-18 0 9 9 0 0118 0M12 7v5l3 2',
 goal:'M21 12a9 9 0 11-18 0 9 9 0 0118 0M17 12a5 5 0 11-10 0 5 5 0 0110 0M12 12h.1',
 flag:'M5 21V4c5-5 9 5 15 0v10c-6 5-10-5-15 0', lock:'M5 10h14v11H5zM8 10V7a4 4 0 018 0v3M12 15v2',
 download:'M12 3v12m-4-4 4 4 4-4M4 15v5h16v-5',close:'M5 5l14 14M5 19 19 5',
 circle:'M21 12a9 9 0 11-18 0 9 9 0 0118 0',check:'M21 12a9 9 0 11-18 0 9 9 0 0118 0M8 12l3 3 5-6',
 pen:'M4 16 16 4a2.8 2.8 0 014 4L8 20l-5 1zM14 6l4 4',play:'M7 4l12 8-12 8Z',
 info:'M21 12a9 9 0 11-18 0 9 9 0 0118 0M12 11v5m0-9v.3',
 cal:'M3 5h18v16H3zM7 3v4M17 3v4M3 10h18',code:'M7 7l-5 5 5 5M17 7l5 5-5 5M14 4l-4 16'
}
const icon=k=>`<svg aria-hidden="true" class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[k]}"/></svg>`
const local=(d=new Date())=>new Date(+d-d.getTimezoneOffset()*60000).toISOString().slice(0,10)
const date=(d,year=false)=>new Date(d.length===10?d+'T12:00':d).toLocaleDateString('en-US',{month:'short',day:'numeric',year:year?'numeric':undefined})
const duration=m=>m<60?m+'m':Math.floor(m/60)+'h'+(m%60?' '+m%60+'m':'')
const days=['Mon','Tue','Wed','Thu','Sat','Sun'],mins=[60,60,60,60,120,90]
const names=['Overview','Roadmap','Study log','Insights','Comments','Practice'],icons=['grid','map','book','chart','chat','code']
const phases=['Programming foundations','C# and React essentials','Full-stack integration','Data and permissions','Reliable workflows','Shipping and design','Interview preparation']
const weekOf=t=>Math.ceil(t/6),idx=t=>(t-1)%6
const task=t=>plan[weekOf(t)-1].tasks[idx(t)]
const label=t=>t===1?'Find the first repeated document ID':task(t).split('. ')[0].replace(/\.$/,'')
const short=t=>['Find the first repeated document ID','Count valid document IDs','Reverse a string and count characters','Debug a method with breakpoints','Build a console app with Git','Rebuild the duplicate finder'][t-1]||label(t)
const btn=(action,title,cls='',symbol='')=>`<button type="button" class="${cls}" data-do="${esc(action)}">${symbol?icon(symbol):''}${esc(title)}</button>`
const badge=status=>`<span class="state ${esc(status)}">${esc(status)}</span>`
const bar=(n,total)=>`<div class="track"><span style="width:${100*n/total}%"></span></div>`
let data=[],sessions=[],entries=[],comments=[],done=new Set(),next=1,tab=0,week=1,minutes=0,passed=0,query='',filter='',timer,loaded=false
function stats(){
 sessions=data.filter(r=>r.kind==='session')
 entries=data.filter(r=>r.kind!=='comment').sort((a,b)=>(b.date||'').localeCompare(a.date||'')||b.created.localeCompare(a.created))
 comments=data.filter(r=>r.kind==='comment')
 done=new Set(sessions.filter(r=>r.task&&r.status==='Completed').map(r=>r.task))
 minutes=sessions.reduce((s,r)=>s+r.minutes,0)
 passed=entries.filter(r=>r.kind==='review'&&r.status==='Passed').length
 next=1;while(done.has(next))next++
}
const find=id=>data.find(r=>r.id===id)
const attempts=t=>sessions.filter(r=>r.task===t)
const thread=id=>comments.filter(c=>c.parent===id)
const total=w=>days.filter((_,i)=>done.has((w-1)*6+i+1)).length
function notify(s){clearTimeout(timer);$('#toast').textContent=s;$('#toast').hidden=false;timer=setTimeout(()=>$('#toast').hidden=true,3500)}
async function api(op,args={}){
 const res=await fetch('/api',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({op,args})})
 if(!res.ok)throw Error('Could not reach the journal. Refresh to reconnect.')
 const x=await res.json();if(x.error)throw Error(x.error);return x.data
}
async function load(initial=false){
 try{data=await api('read_study_journal');stats();if(initial)week=Math.min(28,weekOf(next));loaded=true;render()}
 catch(e){if(!loaded)root.innerHTML=`<h2>Couldn’t load your journal</h2><p>${esc(e.message)}</p>${btn('retry','Retry','btn')}`;else notify(e.message)}
}
function render(){
 document.body?.classList?.toggle('coding',tab===5)
 if(tab!==5){focusMode=false;document.body?.classList.remove('focusLab')}
 $('#rail').innerHTML=`<div class="brand"><svg viewBox="0 0 36 36" aria-hidden="true"><rect width="36" height="36" rx="11" fill="#6945dc"/><g fill="#fff" transform="skewX(-15)"><rect x="11" y="19" width="5" height="9" rx="2"/><rect x="19" y="13" width="5" height="15" rx="2"/><rect x="27" y="7" width="5" height="21" rx="2"/></g></svg>Stride</div>
 <nav>${[0,5,1,2,3,4].map(i=>btn('tab:'+i,names[i],i===tab?'active':'',icons[i])).join('')}</nav>
 <div class="bottom"><button class="side" data-do="backup" aria-label="Export journal">${icon('download')}Export journal</button><button class="side" data-do="help" aria-label="Help and coaching">${icon('info')}How it works</button>
 <div class="private row"><span class="avatar">${icon('lock')}</span><div><strong>Private journal</strong><small>Full-stack prep</small></div></div></div>`
 if(tab===5){root.innerHTML=practiceView();paintEditor();return}
 root.innerHTML=`<div class="top between"><div><h1>${names[tab]}</h1><p>${[new Date().toLocaleDateString('en-US',{weekday:'long',month:'long',day:'numeric',year:'numeric'}),'28 weeks · 168 sessions · 7 phases','Your study attempts, reviews and planning history','Based on your recorded study sessions','Your reflections and coaching replies'][tab]}</p></div>${btn('log:'+Math.min(next,168),'Log session','btn','add')}</div>`+[overview,roadmap,logs,insights,commentPage][tab]()
}
function lines(w,full=false){
 return plan[w-1].tasks.map((s,i)=>{
 const t=(w-1)*6+i+1,active=attempts(t)[0],ok=done.has(t)
 return `<button class="line" data-do="task:${t}"><span class="tick ${ok?'done':active?'pending':''}">${icon(ok?'check':active?'clock':'circle')}</span><span class="day">${days[i]}</span><span class="grow"><span class="title">${esc(full?s:short(t))}</span>${active?'<small>'+esc(ok?'Completed':active.status)+'</small>':''}</span><span class="duration">${duration(mins[i])}</span></button>`
 }).join('')
}
function progress(){
 const p=done.size*100/168
 return `<div class="panel progress"><h2>Plan progress</h2><div class="ring"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="52" stroke="#efedf8" stroke-width="10" fill="none"/><circle cx="60" cy="60" r="52" stroke="#7952e6" stroke-width="10" stroke-linecap="round" fill="none" pathLength="100" stroke-dasharray="${p} 100"/></svg><div><b>${p>0&&p<1?p.toFixed(1):Math.floor(p)}%</b><small>complete</small></div></div><div class="stats"><div><b>${done.size} / 168</b><small>Sessions</small></div><div><b>${duration(minutes)}</b><small>Study time</small></div><div><b>${passed} / 28</b><small>Reviews passed</small></div></div></div>`
}
function logRow(r,full=false){
 const s=r.kind==='session',rev=r.kind==='review',n=thread(r.id).length
 return `<button class="log" data-do="entry:${r.id}"><span class="tile ${r.id==='profile'?'peach':s?'green':''}">${icon(rev?'flag':s?'code':r.id==='profile'?'goal':'map')}</span><span class="grow"><span class="inline"><b>${esc(r.title||'Week '+r.week+' review')}</b>${r.status?badge(r.status):''}</span><p class="${full?'':'clamp'}">${esc(r.detail||r.status)}</p><span class="inline meta">${date(r.date,full)} · ${s?duration(r.minutes):rev?'Review':'Planning'}${s&&r.task?' · W'+weekOf(r.task):''} · ${icon('chat')} ${n||'Comment'}</span></span></button>`
}
function overview(){
 const w=Math.min(weekOf(next),28),i=idx(next),a=attempts(next)[0]
 const title=next===1?'Document ID checker':next>168?'Plan completed':plan[w-1].name
 const desc=next===1?'Write a C# method to find the first duplicate ID in a list of documents.':next>168?'Review your interview scores and decide what to practise next.':task(next)
 return `<div class="grid"><div class="hero"><svg class="scene" viewBox="0 0 600 320" preserveAspectRatio="xMaxYMax slice" aria-hidden="true"><use href="#trail" width="600" height="320"/></svg><div class="content"><span class="pill">${icon('flag')} ${next>168?'Complete':'Up next · Week '+w+' · '+mins[i]+' min'}</span><h2>${title}</h2><p>${esc(desc)}</p>${btn(next>168?'tab:3':'task:'+next,next>168?'View insights':a?'Resume session':'Start session','btn','play')}</div></div>
 ${progress()}
 <div class="panel"><div class="between"><h2>Week ${w} schedule</h2>${btn('week:'+w,'View roadmap','link')}</div><div class="between small weekly"><span>${esc(plan[w-1].name)}</span><span>${total(w)} / 6</span></div>${bar(total(w),6)}${lines(w)}</div>
 <div class="panel"><div class="between"><h2>Recent activity</h2>${btn('tab:2','View log','link')}</div>${data.slice(0,3).map(r=>r.kind==='comment'?commentRow(r):logRow(r)).join('')}<div class="sub">${btn('quick','Add reflection','link','chat')}</div></div></div>`
}
const refs=w=>`<div class="inline small">${plan[w-1].links.map(([s,url])=>`<a href="${esc(url)}" target="_blank" rel="noopener">${esc(s)}</a>`).join(' · ')}</div>`
function roadmap(){
 let p=plan[week-1],review=find('review-'+week)
 return `<div class="panel"><div class="between"><h2>Week ${week} · ${esc(p.name)}</h2><span class="pill">${total(week)}/6</span></div>${refs(week)}${lines(week,true)}<div class="check sub"><div class="between"><b>Weekly checkpoint</b>${badge(review?.status||'Pending')}</div><p>${esc(p.goal)}</p>${review?'<p class="note">'+esc(review.detail)+'</p>':''}${btn('review:'+week,'Record review','btn secondary')}</div></div>
 <div class="weeks">${plan.map((p,i)=>`${i%4===0?'<h2 class="sub">'+phases[i/4]+'</h2>':''}<button class="panel week ${week===i+1?'active':''}" data-do="week:${i+1}"><b>W${i+1}</b><span class="grow">${esc(p.name)}</span>${find('review-'+(i+1))?.status==='Passed'?icon('check'):''}${bar(total(i+1),6)}${total(i+1)}/6</button>`).join('')}</div>`
}
function logs(){
 return `<div class="panel logs"><div class="toolbar"><input aria-label="Search log" id="search" placeholder="Search entries or comments" value="${esc(query)}"><select id="filter" aria-label="Filter entries">${['','Completed','In progress','Blocked','planning','review'].map(s=>`<option value="${s}" ${s===filter?'selected':''}>${s?s[0].toUpperCase()+s.slice(1):'All entries'}</option>`).join('')}</select></div><div id="results">${results()}</div></div>`
}
function results(){
 return entries.filter(r=>(!filter||filter===r.status||filter===r.kind)&&[r.title,r.date,r.detail,r.next,r.blocker,...thread(r.id).map(c=>c.detail)].join(' ').toLowerCase().includes(query.toLowerCase())).map(r=>logRow(r,true)).join('')||'<p class="empty">No matching entries. Try another filter.</p>'
}
function commentRow(c){let p=find(c.parent);return `<button class="log" data-do="entry:${c.parent}"><span class="tile ${c.author==='You'?'peach':''}">${icon('chat')}</span><span class="grow"><b>${c.author} · ${esc(p?.title||'Week '+p?.week+' review')}</b><p class="note">${esc(c.detail)}</p><small>${date(c.created,true)}</small></span></button>`}
function commentPage(){return `<div class="panel"><div class="between"><h2>Discussion history</h2>${btn('quick','Add comment','link','add')}</div>${comments.map(commentRow).join('')||'<p class="empty">Add a comment to any log entry. Mention anything that felt hard, what helped, or what you want to change. You can ask your coach to review it in chat.</p>'}</div>`}
function insights(){
 const series=Array.from({length:7},(_,i)=>{let d=new Date();d.setDate(d.getDate()+i-6);return [d.toLocaleDateString('en-US',{weekday:'short'}),sessions.filter(r=>r.date===local(d)).reduce((s,r)=>s+r.minutes,0)]})
 const c=sessions.filter(r=>r.confidence),max=Math.max(60,...series.map(r=>r[1]))
 return `<div class="stack"><div class="cards">${[['Study time',duration(minutes)],['Average confidence',c.length?(c.reduce((s,r)=>s+r.confidence,0)/c.length).toFixed(1)+' / 5':'Unrated'],['Active study days',new Set(sessions.map(r=>r.date)).size]].map(([k,v])=>`<div class="panel"><p>${k}</p><b class="big">${v}</b></div>`).join('')}</div>
 <div class="grid"><div class="panel"><h2>Last 7 days</h2><div class="bargraph">${series.map(([d,v])=>`<div>${duration(v)}<i class="${v?'':'zero'}" style="height:${125*v/max}px"></i>${d}</div>`).join('')}</div></div>${progress()}</div>
 <div class="panel"><h2>Progress by phase</h2>${phases.map((s,i)=>{const n=[...done].filter(t=>Math.floor((t-1)/24)===i).length;return `<div class="metric"><div class="between"><b>${s}</b><small>${n}/24</small></div>${bar(n,24)}</div>`}).join('')}</div>
 <div class="panel"><h2>Needs attention</h2>${entries.filter(r=>r.status==='Needs practice'||r.status==='Blocked'&&(!r.task||!done.has(r.task))&&(!r.task||attempts(r.task)[0]?.id===r.id)).map(r=>logRow(r,true)).join('')||'<p class="empty">No blocked tasks or reviews needing practice.</p>'}</div></div>`
}
function openBox(title,html){
 modal.innerHTML=`<div class="modalhead between"><h2>${esc(title)}</h2><button class="round" data-do="close" aria-label="Close">${icon('close')}</button></div><div class="inside">${html}<p role="alert" class="error"></p></div>`
 if(!modal.open)modal.showModal()
 modal.scrollTop=0
}
const area=(label,name,value='',req=false,placeholder='')=>`<label>${label}<textarea name="${name}" maxlength="${name==='detail'?6000:3000}" placeholder="${placeholder}" ${req?'required':''}>${esc(value)}</textarea></label>`
const select=(title,name,values,current)=>`<label>${title}<select name="${name}">${values.map(([v,s])=>`<option value="${esc(v)}" ${v===current?'selected':''}>${esc(s)}</option>`).join('')}</select></label>`
const submit=s=>`<button class="btn" type="submit">${s}</button>`
const info=(k,v)=>v?`<h3>${k}</h3><p class="note">${esc(v)}</p>`:''
function showTask(t){
 const w=weekOf(t),i=idx(t)
 openBox('Week '+w+' · '+days[i],`<div class="details"><div class="inline"><span class="pill">${mins[i]} minutes</span>${badge(done.has(t)?'Completed':attempts(t)[0]?.status||'Planned')}</div><h2 style="margin-top:16px">${esc(short(t))}</h2>
 <p>${esc(task(t))}</p>${t===1?`<pre>static string? FirstDuplicate(string?[] ids)</pre><p>Read left to right. Skip nulls and blank strings. Trim spaces and compare using ordinal case-insensitive matching. Return the trimmed second occurrence that you encounter first, preserving its case. Return null if there is no repeat.</p><pre>["B2", "A1", "a1", "B2"] → "a1"
[" x ", null, " X "] → "X"
["", "  ", null] → null
[] → null
["1", "01", "2"] → null</pre><p>Allow 10 minutes for setup, 25 to code, 15 to test and 10 to explain your reasoning. Log partial progress even if you get stuck.</p>`:''}
 ${refs(w)}${practiceLink(t)}<div class="sub">${btn('log:'+t,'Log attempt','btn','add')}</div>${attempts(t).map(r=>logRow(r)).join('')}</div>`)
}
function log(t,r={}){
 const choices=[[0,'Additional practice'],...Array.from({length:168},(_,i)=>[i+1,'W'+weekOf(i+1)+' · '+days[idx(i+1)]+' · '+short(i+1)])]
 openBox(r.id?'Edit session':'Log session',`<form data-type="session" data-id="${r.id||''}">${select('Roadmap task','task',choices,t)}
 <label>Title<input name="title" required maxlength="180" value="${esc(r.title||(t?short(t):''))}"></label><div class="pair"><label>Date<input name="date" type="date" required value="${r.date||local()}"></label><label>Minutes studied<input name="minutes" type="number" min="0" max="1440" required placeholder="e.g. 45" value="${r.minutes??''}"></label></div>
 <div class="pair">${select('Result','status',['In progress','Completed','Blocked'].map(v=>[v,v]),r.status)}${select('Confidence','confidence',[[0,'Unrated'],[1,'1 · Lost'],[2,'2 · Need help'],[3,'3 · Getting there'],[4,'4 · Confident'],[5,'5 · Can teach it']],r.confidence)}</div>
 ${area('What did you work on?','detail',r.detail,true,'What did you try, learn or test? Include results.')}
 ${area('Blockers or questions','blocker',r.blocker,false,'Where did you need help?')}
 ${area('Next step','next',r.next)}
 <label>GitHub link (optional)<input name="github" type="url" placeholder="https://github.com/…/commit/…" value="${esc(r.github)}" maxlength="1000"></label>
 <small>Save the entry to add personal comments or coaching questions to its thread.</small>${submit('Save session')}</form>`)
}
function entry(id){
 const r=find(id)
 if(!r)return
 const s=r.kind==='session',rv=r.kind==='review'
 openBox(r.title||'Week '+r.week+' review',`<div class="details">
 <div class="inline">${badge(r.status||'Planning')}<small>${date(r.date,true)} · ${r.author}${s?' · '+duration(r.minutes)+(r.confidence?' · Confidence '+r.confidence+'/5':''):''}</small></div>
 ${s&&r.task?`<p>${btn('task:'+r.task,'Week '+weekOf(r.task)+' · '+days[idx(r.task)]+' task','link')}</p>`:''}
 <p class="note">${esc(r.detail)}</p>${r.github?'<p><a href="'+esc(r.github)+'" target="_blank" rel="noopener">View code on GitHub</a></p>':''}${r.practice?hintPanel(r.practice.feedback)+'<details><summary>Submitted C# code</summary><pre>'+esc(r.practice.source)+'</pre></details>':''}${info('Blockers',r.blocker)}${info('Next step',r.next)}
 <div class="inline">${s?btn('edit:'+id,'Edit','link','pen')+btn('archive:'+id,'Archive','danger'):rv?btn('review:'+r.week,'Edit review','link'):''}</div>
 <h3 class="sub">Comments (${thread(id).length})</h3><p class="small">${r.practice?'Personalized feedback appears here. Add a question or describe what you tried.':'Share how you feel or what you need. Ask in chat when you want me to read the thread and respond.'}</p>
 ${thread(id).reverse().map(c=>`<div class="thread ${c.author==='Coach'?'coach':''}"><div class="between"><small><b>${c.author}</b> · ${date(c.created,true)}</small>${c.author==='You'?btn('editComment:'+c.id,'Edit','link'):''}</div><div class="note">${esc(c.detail)}</div></div>`).join('')}
 <form data-type="comment" data-id="${id}">${area('Your comment','detail','',true,'Write a reflection or question…')}${submit('Post comment')}</form></div>`)
}
function actions(action){
 const [op,id]=action.split(':'),n=Number(id),r=find(id)
 if(op==='lab')return labAction(id)
 if(op==='close'){modal.close();return}
 if(op==='retry')return load(true)
 if(op==='tab'||op==='week'){if(typeof history!=='undefined')history.replaceState(null,'',n===5&&op==='tab'?'#practice':'#home');tab=op==='week'?1:n;if(op==='week')week=n;render();window.scrollTo(0,0);$('nav .active')?.scrollIntoView({block:'nearest',inline:'nearest'});return}
 if(op==='log')return log(n)
 if(op==='edit')return log(r.task,r)
 if(op==='task')return showTask(n)
 if(op==='entry')return entry(id)
 if(op==='quick')return openBox('Add reflection',`<form data-type="quick">${select('Attach to','parent',entries.map(e=>[e.id,e.title||'Week '+e.week+' review']),entries[0]?.id)}${area('Your comment','detail','',true,'What is on your mind?')}${submit('Post comment')}</form>`)
 if(op==='editComment')return openBox('Edit comment',`<form data-type="editComment" data-id="${id}">${area('Your comment','detail',r.detail,true)}${submit('Save changes')}${btn('archive:'+id,'Archive comment','danger')}</form>`)
 if(op==='review'){
  let rev=find('review-'+n)
  return openBox('Week '+n+' review',`<form data-type="review" data-id="review-${n}"><p>${esc(plan[n-1].goal)}</p>${select('Result','status',['Pending','Needs practice','Passed'].map(v=>[v,v]),rev?.status)}${area('Evidence and feedback','detail',rev?.detail,true,'What could you do independently?')}${submit('Save review')}</form>`)
 }
 if(op==='archive')return openBox('Archive this '+r.kind+'?',`<form data-type="archive" data-id="${id}"><p>This hides the entry and its comments from your journal and removes it from progress totals.</p>${submit('Archive')}${btn('close','Cancel','link')}</form>`)
 if(op==='help')return openBox('How Stride works',`<div class="details">${info('Your study plan','Study for 60 minutes Monday through Thursday, two hours on Saturday and 90 minutes on Sunday. Friday is free. Move any session to another day if you need to.') }${info('Tracking','Open a roadmap task and log an attempt. Every attempt adds minutes. Each completed task counts once. Record reviews separately from the roadmap. Additional practice adds study time without completing a task.') }${info('Coaching','Comments are saved with your logs. In a chat with the Stride connection enabled, ask your coach to read your latest comments, record your session or reply. Practice submissions also receive immediate automated hints. Look in submission comments for scheduled coach replies.') }${info('Your data','The private journal stores your entries online. Export a JSON copy anytime. Leave out client files, passwords and confidential work information.')}</div>`)
 if(op==='backup'){
  let el=document.createElement('a');el.href=URL.createObjectURL(new Blob([JSON.stringify({exported:new Date(),plan,records:data},null,2)],{type:'application/json'}));el.download='stride-'+local()+'.json';el.click();setTimeout(()=>URL.revokeObjectURL(el.href),1000)
 }
}
document.addEventListener('click',e=>{const el=e.target.closest('[data-do]');if(el)actions(el.dataset.do)})
document.addEventListener('input',e=>{if(e.target.id==='search'){query=e.target.value;$('#results').innerHTML=results()}})
document.addEventListener('change',e=>{
 if(e.target.id==='filter'){filter=e.target.value;$('#results').innerHTML=results()}
 if(e.target.name==='task'){let t=+e.target.value;e.target.form.elements.title.value=t?short(t):''}
})
document.addEventListener('submit',async e=>{
 e.preventDefault()
 const f=e.target,{id,type}=f.dataset,prev=find(id),v=Object.fromEntries(new FormData(f))
 let a={...v},op=''
 if(type==='session'){op=id?'update_study_record':'log_study_session';for(let k of ['task','minutes','confidence'])a[k]=Number(v[k])}
 if(type==='comment'||type==='quick'){op='add_study_comment';a.parent=id||v.parent}
 if(type==='editComment')op='update_study_record'
 if(type==='review'){op='record_week_review';a.week=+id.split('-')[1];a.version=prev?.version||0}
 if(type==='archive')op='archive'
 if(['update_study_record','archive'].includes(op)){a.id=id;a.version=prev.version}
 const submitter=e.submitter;submitter.disabled=true
 try{
  const saved=await api(op,a)
  data=[...(saved.archived?[]:[saved]),...data.filter(r=>r.id!==saved.id&&r.id!==saved.archived&&(!saved.archived||r.parent!==saved.archived))]
  stats();render()
  if(type==='archive'){modal.close();notify('Archived')}
  else{entry(saved.parent||saved.id);if(saved.parent)modal.scrollTop=modal.scrollHeight}
 }catch(err){$('#modal .error').textContent=err.message;submitter.disabled=false;modal.scrollTop=modal.scrollHeight}
})
window.addEventListener('focus',()=>{if(tab!==5&&loaded&&!modal.open&&document.activeElement?.tagName!=='INPUT')load()})
if(window.location?.hash==='#practice')tab=5
if(window.location?.hash==='#practice/reverse-string'){
 problem=challenges.findIndex(p=>p.task===3)
 tab=5
}
if(window.location?.hash==='#practice/character-frequencies'){
 problem=challenges.findIndex(p=>p.frequency)
 tab=5
}
if(window.location?.hash==='#practice/debug-ids'){
 problem=challenges.findIndex(p=>p.task===4)
 tab=5
}
load(true)
