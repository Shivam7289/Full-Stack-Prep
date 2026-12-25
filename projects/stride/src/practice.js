let problem=0,checking=false,consented=false,aiEnabled=false
const drafts={},reports={}
function practiceLink(t){
 return practiceOrder.filter(i=>challenges[i].task===t).map(i=>`<div class="sub">${btn('lab:pick'+i,t===3?challenges[i].title:'Open C# workspace','btn','code')}</div>`).join('')
}
function practiceStats(){
 const solved=new Set(sessions.filter(r=>r.practice?.accepted).map(r=>r.practice.index))
 return {solved,score:[...solved].reduce((sum,i)=>sum+points(challenges[i]),0)}
}
function readDraft(i){
 if(drafts[i]!=null)return drafts[i]
 try{const cached=localStorage.getItem('stride-cs-'+i);if(cached!=null)return cached}catch{}
 return sessions.find(r=>r.practice?.index===i)?.practice.source??starter(challenges[i])
}
function practiceView(){
 const p=challenges[problem],{score,solved}=practiceStats(),attempts=sessions.filter(r=>r.practice?.index===problem)
 return `<div class="labhead between"><div><h1>Practice</h1><p>C# problem set · Week ${weekOf(p.task)}</p></div>
 <div class="points"><div>${icon('goal')} <strong>${score} / ${challenges.reduce((sum,q)=>sum+points(q),0)}</strong> Stride points</div><small>${solved.size} of ${challenges.length} solved</small>${btn('lab:score','Scoring','link','info')}</div></div>
 <div class="workbench"><section class="brief panel">
 <label class="choose">Problem<select id="choose">${practiceOrder.map((i,position)=>`<option value="${i}" ${i===problem?'selected':''}>${solved.has(i)?'✓ ':''}${position+1}. ${esc(challenges[i].title)}</option>`).join('')}</select></label>
 <div class="inline"><span class="state ${p.level==='Easy'?'green':'yellow'}">${p.level}</span><span class="state">${p.topic}</span><small>${solved.has(problem)?'Solved':'+'+points(p)+' pts'}</small></div>
 <h2>${esc(p.title)}</h2><p>${esc(p.prompt)}</p>
 <div class="coachbox" id="coaching">${coachHistory(problem)}</div><h3>Examples</h3>${p.tests.slice(0,2).map(test=>`<div class="example"><div>Input</div><code>${esc(test.slice(0,-1).map(x=>JSON.stringify(x)).join(', '))}</code><div>Output</div><code>${esc(JSON.stringify(test.at(-1)))}</code></div>`).join('')}
 <details><summary>Show hint</summary><p>${esc(p.hint)}</p></details>
 <details><summary>Submissions (${attempts.length})</summary>${attempts.length?attempts.map(r=>`<div class="between history">${btn('entry:'+r.id,date(r.created)+' · '+r.practice.passed+'/'+r.practice.total,'link')}${btn('lab:load'+r.id,'Restore')}</div>`).join(''):'<p>Submit your first attempt to save it here.</p>'}</details>
 <div class="sub"><h3>Practice on LeetCode</h3><a target="_blank" rel="noopener noreferrer" href="https://leetcode.com/problems/${p.related[1]}/">${esc(p.related[0])}</a><p class="small">Related exercise. For an official contest rating, enter a rated <a href="https://leetcode.com/contest/" target="_blank" rel="noopener noreferrer">LeetCode contest</a>.</p></div>
 </section>
 <div class="codingpane"><section class="editor">
 <div class="between edithead"><b>${icon('code')} C# · Mono 6.12</b><div class="inline">${btn('lab:download','Download','','download')}${btn('lab:reset','Reset')}</div></div>
 <div class="edittools between"><span id="position">Ln 1, Col 1</span><div class="inline">${btn('lab:smaller','A−')}<span id="fontValue">15px</span>${btn('lab:larger','A+')}${btn('lab:focus',focusMode?'Exit focus':'Focus mode')}${btn('lab:keys','Shortcuts')}</div></div>
 <div class="codearea"><div id="numbers" aria-hidden="true"></div><div class="source"><pre id="paint" aria-hidden="true"></pre><textarea spellcheck="false" autocorrect="off" autocapitalize="off" wrap="off" maxlength="12000" id="solution" aria-label="C# method">${esc(readDraft(problem))}</textarea></div></div>
 <div class="between editfoot"><label style="color:white;display:flex;align-items:center;gap:6px;font-size:.85rem"><input style="width:auto" id="aiReview" type="checkbox" ${aiEnabled?'checked':''}> AI hint on Submit · paid</label><small id="draft">Method only · Standard imports included</small><div class="inline">${btn('lab:run','Run','btn secondary','play')}${btn('lab:submit','Submit','btn','check')}</div></div>
 </section>
 <small class="runtime">AI hints send your method (first 3,000 characters), challenge and first failure or diagnostic to OpenAI. Up to 20 attempts per day (IST). Run skips AI. Mono accepts <code>string[]</code> with null entries. Omit nullable reference annotations such as <code>string?</code> here. Run checks 3 examples. Submit checks all ${p.tests.length} cases and saves your code privately in Stride.</small>
 <div id="activeCoach"></div><section class="results panel" id="resultsLab" aria-live="polite">${reports[problem]||previewTests(p)}</section>
 </div></div>`
}
function previewTests(p){
 return `<h2>Test cases</h2>${p.tests.slice(0,3).map((t,i)=>`<div class="testrow"><span>${i+1}</span><code>${esc(t.slice(0,-1).map(x=>JSON.stringify(x)).join(', '))}</code><code>${esc(JSON.stringify(t.at(-1)))}</code></div>`).join('')}<small>Input on the left · Expected output on the right</small>`
}
function paintEditor(){
 $('#aiReview').onchange=e=>{aiEnabled=e.target.checked}
 const e=$('#solution'),overlay=$('#paint'),num=$('#numbers')
 function paint(){
  num.textContent=e.value.split('\n').map((_,i)=>i+1).join('\n')
  overlay.innerHTML=e.value.split(/(\/\/[^\n]*|"(?:\\.|[^"\\])*"|\b(?:foreach|in|new|public|static|return|throw|if|else|for|while|continue|break|using|true|false|null|var|int|string|bool|void|char|HashSet|Dictionary|Stack)\b)/g).map((x,i)=>i%2?'<span class="'+(x.startsWith('//')?'cm':x[0]==='"'?'str':'kw')+'">'+esc(x)+'</span>':esc(x)).join('')+'\n'
  sync()
 }
 function sync(){overlay.scrollTop=e.scrollTop;overlay.scrollLeft=e.scrollLeft;num.scrollTop=e.scrollTop}
 e.onscroll=sync
 e.oninput=()=>{
  drafts[problem]=e.value
  try{localStorage.setItem('stride-cs-'+problem,e.value);$('#draft').textContent='Draft saved on this device'}catch{$('#draft').textContent='Draft in memory only'}
  if(reports[problem]){const visibleHint=$('#resultsLab .feedback');if(visibleHint){$('#activeCoach').innerHTML=visibleHint.outerHTML;$('#activeCoach button')?.remove()}delete reports[problem];$('#resultsLab').innerHTML=previewTests(challenges[problem])}
  paint()
 }
 attachHelpers(e);syncSize()
 $('#choose').onchange=ev=>labAction('pick'+ev.target.value)
 paint()
 busyLab()
}
function busyLab(){
 if(tab!==5)return
 $('#solution').readOnly=checking
 $('#choose').disabled=checking
 document.querySelectorAll('[data-do^="lab:"]').forEach(el=>el.disabled=checking)
}
function labReport(r,submit){
 const review=r.comment?`<div class="feedback"><p>${esc(r.comment.detail)}</p></div>`:r.notice?`<p role="status">${esc(r.notice)}</p>`:''
 const log=r.record?`<div class="inline sub">${btn('entry:'+r.record.id,'Open log and comment','link','chat')}</div>`:''
 if(r.error)return `<h2>Compiler or runtime error</h2>${review}${hintPanel(r.feedback,true)}<pre>${esc(r.error)}</pre>${log}`
 const passed=r.results.filter(x=>x.ok).length
 return `<div class="between"><h2 class="${r.accepted?'good':'danger'}">${r.accepted?submit?'Accepted':'Examples passed':'Review failed cases'}</h2><b>${passed} / ${r.results.length}</b></div>
 ${review}${hintPanel(r.feedback,true)}
 ${r.results.map((t,i)=>`<details ${i===r.results.findIndex(x=>!x.ok)?'open':''}><summary class="${t.ok?'good':'danger'}">Case ${i+1} · ${t.ok?'Passed':'Failed'}</summary><div class="example"><div>Input</div><code>${esc(t.args.map(x=>JSON.stringify(x)).join(', '))}</code><div>Expected</div><code>${esc(JSON.stringify(t.expected))}</code><div>Actual</div><code>${esc(JSON.stringify(t.actual))}</code></div></details>`).join('')}
 ${r.output?'<pre>'+esc(r.output)+'</pre>':''}${log}`
}
async function labAction(id){
 if(checking)return
 if(id.startsWith('pick')){
  problem=Number(id.slice(4));if(modal.open)modal.close();actions('tab:5');return
 }
 if(id==='refresh')return refreshCoaching()
 if(id==='keys')return openBox('Editor shortcuts','<p>Ctrl or ⌘ + Enter runs examples. Add Shift to submit.</p><p class="sub">Tab indents. Shift + Tab removes indentation. Use Escape to leave focus mode.</p><p class="sub">Brackets and quotes close automatically. Press Enter inside braces to indent a new line.</p>')
 if(id.startsWith('jump'))return jumpToLine(Number(id.slice(4)))
 if(id==='focus'){
  focusMode=!focusMode;syncSize()
  $('[data-do="lab:focus"]').textContent=focusMode?'Exit focus':'Focus mode'
  $('#solution').focus({preventScroll:true});$('.editor').scrollIntoView({block:'start'});return
 }
 if(id==='larger'||id==='smaller'){
  scale=Math.max(12,Math.min(22,scale+(id==='larger'?1:-1)));syncSize()
  try{localStorage.setItem('stride-font',String(scale))}catch{}
  $('#solution').onscroll();return
 }
 if(id==='score')return openBox('Stride points','<p>Earn 10 points for each easy problem and 20 for each medium problem the first time you pass every test. Repeated submissions earn no extra points. Archiving all accepted attempts removes those points.</p><p class="sub">This is a personal practice score. Only the platform running a rated contest can change your official rating.</p><p class="sub">Submissions are recorded as additional practice. Complete your roadmap task separately when you have also reviewed the lesson.</p>')
 const e=$('#solution'),i=problem,p=challenges[i]
 if(id==='reset'||id.startsWith('load')){
  if(!confirm('Replace your current draft? Saved submissions will stay in your journal.'))return
  e.value=id==='reset'?starter(p):find(id.slice(4)).practice.source;e.oninput();return
 }
 if(id==='download'){
  const a=document.createElement('a');a.download='Practice-'+(i+1)+'.cs'
  const program=buildProgram(p,e.value,p.tests).replace('Console.WriteLine("\\n__case__"+index+":"+ans);','Console.WriteLine("Case "+(index+1)+" | "+(value??"null"));')
  a.href=URL.createObjectURL(new Blob([program+'\n// Expected results in order: '+JSON.stringify(p.tests.map(t=>t.at(-1)))],{type:'text/plain'}));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1500);return
 }
 if(id.startsWith('allow')){modal.close();consented=true;id=id.slice(5)}
 if(!consented)return openBox('Run C# with Wandbox?',`<p>Run and Submit send your method and the test program to <a href="https://wandbox.org/" target="_blank" rel="noopener noreferrer">Wandbox</a>, a third-party compiler. Sharing is disabled in the compiler request. Leave out confidential code and personal data.</p><p class="sub">Submit also saves your code and test result in your private Stride journal. Optional AI hints use GPT-5.4 nano on Submit only. OpenAI API charges may apply. Nothing is published to GitHub from this editor.</p><div class="inline sub">${btn('lab:allow'+id,'Allow for this tab','btn')}${btn('close','Cancel','btn secondary')}</div>`)
 const submit=id==='submit'
 const savedView={x:e.scrollLeft,y:e.scrollTop,start:e.selectionStart,end:e.selectionEnd}
 checking=true;busyLab();$('#activeCoach').innerHTML=''
 $('#resultsLab').innerHTML='<h2>Running tests…</h2><p>Compiling with Mono. This can take a few seconds.</p>'
 const before=practiceStats().score
 try{
  const r=await api('judge',{source:e.value,index:i,submit,consent:true,aiReview:submit&&aiEnabled})
  if(r.record){data.unshift(r.record);if(r.comment)data.unshift(r.comment);stats()}
  reports[i]=labReport(r,submit)
  if(practiceStats().score>before)notify('Solved! +'+points(p)+' Stride points')
 }catch(err){reports[i]='<h2>Run unavailable</h2><p class="error">'+esc(err.message)+'</p>'}
 finally{
  checking=false
  if(tab===5){
   if(submit){
    render()
    const box=$('#solution')
    box.setSelectionRange(savedView.start,savedView.end)
    box.scrollTop=savedView.y;box.scrollLeft=savedView.x;box.onscroll()
   }else{
    busyLab()
    $('#resultsLab').innerHTML=reports[i]
   }
   const result=$('#resultsLab')
   if(result.getBoundingClientRect().top>window.innerHeight-190)result.scrollIntoView({block:'start'})
  }
 }
}
