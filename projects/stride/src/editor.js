let focusMode=false,scale=15
try{scale=Math.max(12,Math.min(22,Number(localStorage.getItem('stride-font'))||15))}catch{}
function syncSize(){
 document.body?.classList.toggle('focusLab',tab===5&&focusMode)
 document.body?.style.setProperty('--codeSize',scale+'px')
 if($('#fontValue'))$('#fontValue').textContent=scale+'px'
}
function jumpToLine(n){
 const e=$('#solution'),lines=e.value.split('\n')
 if(!lines[n-1]&&lines[n-1]!== '')return
 const pos=lines.slice(0,n-1).reduce((sum,s)=>sum+s.length+1,0)
 e.focus();e.setSelectionRange(pos,pos+lines[n-1].length)
 e.scrollTop=Math.max(0,(n-4)*parseFloat(getComputedStyle(e).lineHeight));e.scrollLeft=0
 e.scrollIntoView({block:'center'})
}
function hintPanel(f,canJump=false){
 if(!f)return ''
 const line=f.line>0?'Line '+f.line:''
 return `<div class="feedback"><div class="between"><strong>${esc(f.title)}</strong>${line?(canJump?btn('lab:jump'+f.line,line,'link'):esc(line)):''}</div><p>${esc(f.hint)}</p><details><summary>One more hint</summary><p>${esc(f.follow)}</p></details></div>`
}
function coachHistory(i){
 const rows=sessions.filter(s=>s.practice?.index===i).sort((a,b)=>b.created.localeCompare(a.created))
 const replies=rows.map(s=>({s,c:thread(s.id).find(c=>c.author==='Coach')}))
 const newest=replies.find(row=>row.c)
 const count=replies.filter(row=>!row.c).length
 return `<div class="between"><strong>Coach reviews</strong>${btn('lab:refresh','Refresh','link')}</div>
 ${newest?`<p class="note">${esc(newest.c.detail)}</p>${btn('entry:'+newest.s.id,'View reviewed attempt','link')}`:''}
 <p class="small">${count?count+' awaiting a review. ':''}Quick hints appear now. Personalized reviews go in your submission comments.</p>`
}
async function refreshCoaching(quiet=false){
 if(checking||tab!==5||modal.open)return
 const old=comments.filter(r=>r.author==='Coach').length
 try{
  const records=await api('read_study_journal')
  if(tab!==5||modal.open||checking)return
  data=records;stats()
  if($('#coaching'))$('#coaching').innerHTML=coachHistory(problem)
  if(comments.filter(r=>r.author==='Coach').length>old)notify('New coach feedback in Comments')
  else if(!quiet)notify('Reviews up to date')
 }catch{if(!quiet)notify('Could not refresh comments. Try again later.')}
}
function editKey(ev,e){
 if(ev.isComposing||e.readOnly)return
 const a=e.selectionStart,b=e.selectionEnd,s=e.value,left=s.slice(0,a),chunk=s.slice(a,b)
 const replace=(start,end,str,x,y=x)=>{
  ev.preventDefault()
  if(s.length-end+start+str.length>12000)return
  e.setSelectionRange(start,end)
  if(!document.execCommand?.('insertText',false,str))e.setRangeText(str,start,end,'end')
  e.setSelectionRange(x,y);e.oninput()
 }
 const indent=left.split('\n').pop().match(/^\s*/)[0]
 const pairs={'{':'}','(':')','[':']','"':'"',"'":"'"}
 if(ev.key==='Escape'&&focusMode){labAction('focus');return}
 if((ev.ctrlKey||ev.metaKey)&&ev.key==='Enter'){ev.preventDefault();labAction(ev.shiftKey?'submit':'run');return}
 if(ev.ctrlKey||ev.metaKey||ev.altKey)return
 if(ev.key==='Enter'){
  const nested=left.trimEnd().endsWith('{'),pad=indent+(nested?'    ':'')
  const insert='\n'+pad+(nested&&s[b]==='}'?'\n'+indent:'')
  replace(a,b,insert,a+1+pad.length);return
 }
 if(ev.key==='Tab'){
  if(ev.shiftKey&&!chunk.includes("\n")&&!left.endsWith('    '))return
  if(a!==b&&chunk.includes('\n')){
   const start=left.lastIndexOf('\n')+1
   const result=s.slice(start,b).split('\n').map(line=>ev.shiftKey?line.replace(/^ {1,4}/,''):'    '+line).join('\n')
   replace(start,b,result,start,start+result.length)
  }else if(ev.shiftKey&&a>=4&&a===b)replace(a-4,a,'',a-4)
  else replace(a,b,'    ',a+4)
  return
 }
 if(a===b&&s[b]===ev.key&&Object.values(pairs).includes(ev.key)&&!left.endsWith('\\')){
  ev.preventDefault();e.setSelectionRange(b+1,b+1);return
 }
 if(ev.key==='Backspace'&&a===b&&a>0&&pairs[s[a-1]]&&pairs[s[a-1]]===s[a]){replace(a-1,b+1,'',a-1);return}
 if(Object.hasOwn(pairs,ev.key)&&!left.endsWith('\\')&&(a!==b||!s[b]||/[\s;),\]}]/.test(s[b]))){
  replace(a,b,ev.key+chunk+pairs[ev.key],a+1,b+1)
 }
}
function attachHelpers(e){
 const cursor=()=>{
  const lines=e.value.slice(0,e.selectionStart).split('\n')
  $('#position').textContent='Ln '+lines.length+', Col '+(lines.at(-1).length+1)
 }
 e.onkeydown=ev=>editKey(ev,e)
 e.onkeyup=e.onclick=e.onselect=cursor
 e.addEventListener?.('input',cursor);cursor()
 e.onpaste=ev=>{
  const raw=ev.clipboardData?.getData('text/plain')||''
  if(!/&#x20;|\\\r?\n&#x20;/.test(raw))return
  const clean=raw.replace(/\\(?=\r?\n)/g,'').replace(/&#x20;/gi,' ').replace(/\\([<>])/g,'$1')
  if(clean.length+e.value.length-e.selectionEnd+e.selectionStart>12000)return
  ev.preventDefault();e.setRangeText(clean,e.selectionStart,e.selectionEnd,'end');e.oninput()
  notify('Removed chat formatting from pasted code')
 }
}
if(typeof window!=='undefined'&&window.setInterval){
 window.setInterval(()=>{if(tab===5&&!document.hidden&&sessions.some(s=>s.practice&&!thread(s.id).some(c=>c.author==='Coach')))refreshCoaching(true)},120000)
 window.addEventListener('focus',()=>{if(tab===5)refreshCoaching(true)})
}
