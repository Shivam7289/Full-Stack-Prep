import assert from 'node:assert/strict'
import {DatabaseSync} from 'node:sqlite'
import {readFileSync} from 'node:fs'
import app from '../dist/server/index.js'
import {runInNewContext} from 'node:vm'
const db=new DatabaseSync(':memory:')
db.exec(readFileSync('drizzle/0000_journal.sql','utf8'))
const DB={prepare:q=>({bind:(...args)=>{const st=db.prepare(q);return{first:()=>st.get(...args),all:()=>({results:st.all(...args)}),run:()=>({meta:st.run(...args)})}}}),batch:qs=>qs.map(q=>q.run())}
let testKey
const call=async(body,user='A',path='/api')=>(await app.fetch(new Request('https://example.org'+path,{method:'POST',headers:{'content-type':'application/json','oai-authenticated-user-id':user},body:JSON.stringify(body)}),{DB,OPENAI_API_KEY:testKey})).json()
const api=(op,args,user)=>call({op,args},user)
const view=async user=>(await api('read_study_journal',{},user)).data
const mcp=async(name,args)=>{const r=await call({id:2,jsonrpc:'2.0',method:'tools/call',params:{name,arguments:args}},'A','/mcp');assert.ok(!r.result.isError,r.result.content[0].text);return JSON.parse(r.result.content[0].text)}
assert.equal((await view()).length,2)
assert.equal((await view()).length,2)
assert.equal((await call({id:1,method:'tools/list'},'A','/mcp')).result.tools.length,6)
assert.ok((await api('read_study_journal',{},'')).error)
const record={task:1,date:'2026-12-25',detail:'<test> attempt',minutes:42,confidence:4,status:'In progress',title:'Test'}
const session=(await api('log_study_session',record)).data
assert.ok(session.id)
const com=(await api('add_study_comment',{parent:session.id,detail:'Tired'})).data
assert.equal(com.author,'You')
const state=await mcp('read_study_journal',{week:1})
assert.ok(state.records.some(c=>c.detail==='Tired'))
assert.equal(state.nextTask,1)
const reply=await mcp('add_study_comment',{parent:session.id,detail:'Try a short session'})
assert.equal(reply.author,'Coach')
const edit=await mcp('update_study_record',{id:session.id,status:'Completed',version:1})
assert.equal(edit.version,2)
assert.ok((await api('update_study_record',{id:session.id,version:1})).error)
assert.equal((await view('B')).length,2)
assert.ok((await api('add_study_comment',{parent:session.id,detail:'test'},'B')).error)
assert.ok((await mcp('log_study_session',{...record,status:'Completed'})).id)
assert.equal((await mcp('read_study_journal',{})).done.length,1)
assert.equal((await mcp('record_week_review',{week:1,version:0,status:'Passed',detail:'tests'})).status,'Passed')
assert.equal((await view()).length,7)
const html=await (await app.fetch(new Request('https://example.org/'),{})).text()
const client=html.split('<script>')[1].split('</script>')[0]
const elem={addEventListener(){},showModal(){},close(){},scrollIntoView(){},innerHTML:''}
const sandbox={document:{querySelector:()=>elem,addEventListener(){}},window:{addEventListener(){},scrollTo(){}},testData:await view(),assert}
runInNewContext(client.replace(/load\(true\)\s*$/,'')+`
data=testData;stats()
assert.equal(next,2);assert.equal(minutes,84);assert.equal(done.size,1)
for(tab=0;tab<5;tab++){render();assert.ok(root.innerHTML.length>250);assert.ok(!root.innerHTML.includes('<test>'))}
for(let t=1;t<=168;t++){showTask(t);assert.ok(short(t).length<=180)}
for(const r of entries)entry(r.id)
for(const a of ['log:2','review:3','quick','help','week:28'])actions(a)
`,sandbox)
assert.equal((await api('archive',{id:session.id,version:2})).data.archived,session.id)
assert.equal((await view()).length,4)
console.log('PASS • session lifecycle, comments, review, agent tools, user isolation, conflicts, dashboard rendering and 168 tasks')
// Compile service fixtures exercise the judge and journal without sending any learner code.
const nativeFetch=globalThis.fetch
const trial={index:0,source:'public static string FirstDuplicate(string[] ids){ return null; }',submit:false,consent:true}
let calls=0,fail=false
globalThis.fetch=async (url,options)=>{
 calls++
 const req=JSON.parse(options.body)
 assert.equal(url,'https://wandbox.org/api/compile.json')
 assert.equal(req.save,false)
 assert.ok(!req.code.includes('Tired'))
 const n=(req.code.match(/Print\(\d+/g)||[]).length
 const out=['a1','X',null,null,null,'b2','a','A','Ab','7'].slice(0,n)
 if(fail)out[1]=null
 return Response.json({status:'0',program_output:out.map((v,i)=>'__case__'+i+':'+(v===null?'~':btoa(v))).join('\n')+'\n'})
}
assert.ok((await api('judge',{...trial,consent:false})).error)
assert.equal(calls,0)
assert.equal((await api('judge',trial)).data.results.length,3)
assert.equal((await view()).length,4)
trial.submit=true
fail=true
assert.equal((await api('judge',trial)).data.record.practice.passed,9)
fail=false
for(let n=0;n<2;n++)assert.ok((await api('judge',trial)).data.record.practice.accepted)
const compilerFixture=globalThis.fetch
globalThis.fetch=nativeFetch
assert.equal((await view('B')).length,2)
const doc={addEventListener(){},querySelectorAll(){return []},querySelector(key){return this[key]??={value:'',style:{},innerHTML:''}}}
runInNewContext(client.replace(/load\(true\)\s*$/,'')+`
data=testData;stats();assert.equal(practiceStats().score,10)
tab=5
for(problem=0;problem<challenges.length;problem++){
 render()
 assert.ok(root.innerHTML.includes('id="solution"'))
 assert.ok(root.innerHTML.includes(challenges[problem].title))
 assert.ok(root.innerHTML.includes('Run'))
 assert.ok(root.innerHTML.includes('Submit'))
 assert.ok(buildProgram(challenges[problem],starter(challenges[problem]),challenges[problem].tests).includes('public static void Main()'))
}
`,{...sandbox,document:doc,testData:await view()})
console.log('PASS • consent, case results, draft vs submission, score deduplication, 9 editors')
runInNewContext(client.replace(/load\(true\)\s*$/,'')+`
data=testData;stats();render()
assert.equal(tab,5)
assert.equal(problem,6)
assert.equal(practiceOrder[2],6)
assert.equal(practiceOrder[3],7)
assert.equal(practiceOrder[4],8)
assert.equal(practiceOrder[5],2)
assert.equal(challenges[2].task,8)
assert.equal(practiceStats().score,10)
assert.ok(root.innerHTML.includes('3. Reverse a string'))
assert.ok(root.innerHTML.includes('10 / 110'))
const reverse=challenges[problem]
assert.ok(starter(reverse).includes('string ReverseString(string input)'))
assert.equal(reverse.tests.length,10)
for(const [input,expected] of reverse.tests)assert.equal([...input].reverse().join(''),expected)
assert.ok(buildProgram(reverse,starter(reverse),reverse.tests).includes('Solution.ReverseString("CODE")'))
`,{...sandbox,document:doc,testData:await view(),window:{addEventListener(){},location:{hash:'#practice/reverse-string'}}})
console.log('PASS • reversal link, selector order, stable scores, ten test vectors')
const pending=await mcp('pending_practice_reviews',{})
assert.equal(pending.length,3)
const wrong=pending.find(p=>!p.practice.accepted)
assert.equal(wrong.practice.firstFailure.expected,'X')
assert.match(wrong.practice.feedback.title,/Case 2/)
await mcp('add_study_comment',{parent:wrong.id,detail:'Which occurrence should determine the casing?'})
assert.equal((await mcp('pending_practice_reviews',{})).length,2)
assert.equal((await call({method:'tools/call',params:{name:'pending_practice_reviews',arguments:{}}},'B','/mcp')).result.content[0].text,'[]')
runInNewContext(readFileSync('src/challenges.js','utf8')+readFileSync('src/feedback.js','utf8')+`
assert.equal(feedbackFor(0,'ids[i] = ids[i].Trim();',{accepted:true}).line,1)
assert.equal(feedbackFor(0,'s.add(t)',{error:'CS1061'}).line,1)
assert.equal(feedbackFor(0,'var set=new HashSet<string>;',{error:'CS1525'}).title,'Object creation')
assert.equal(feedbackFor(1,'text.Trim()',{error:'NullReferenceException'}).line,1)
for(const [i,p] of challenges.entries()){
 for(const [j,test] of p.tests.entries()){
  const results=p.tests.map((r,k)=>({ok:k!==j,expected:r.at(-1),actual:null}))
  const f=feedbackFor(i,'',{results})
  assert.ok(f.title.includes('Case '+(j+1)));assert.ok(f.hint)
 }
}
`,{assert})
runInNewContext(client.replace(/load\(true\)\s*$/,'')+`
const field={value:'',selectionStart:0,selectionEnd:0,setSelectionRange(a,b){this.selectionStart=a;this.selectionEnd=b},setRangeText(x){this.value=this.value.slice(0,this.selectionStart)+x+this.value.slice(this.selectionEnd)},oninput(){}}
const key=k=>editKey({key:k,preventDefault(){}},field)
key('{');assert.equal(field.value,'{}');assert.equal(field.selectionStart,1)
key('Enter');assert.equal(field.value,'{\\n    \\n}');assert.equal(field.selectionStart,6)
key('Tab');assert.equal(field.selectionStart,10)
assert.ok(!hintPanel({title:'test',hint:'<script>',follow:'more'}).includes('<script>'))
`,{...sandbox,document:doc})
console.log('PASS • all challenge hint mappings, editor input, error guidance and private coach queue')
const submitAI=(args={})=>api('judge',{...trial,submit:true,aiReview:true,...args},'C').then(r=>r.data)
let requests=0,answer='Your method changes the original array. What will the caller see after this method runs?'
globalThis.fetch=async(url,opts)=>{
 if(url!=='https://api.openai.com/v1/responses')return compilerFixture(url,opts)
 requests++
 const body=JSON.parse(opts.body)
 assert.equal(body.store,false)
 assert.equal(body.model,'gpt-5.4-nano')
 assert.equal(body.reasoning.effort,'none')
 assert.ok(!opts.body.includes('Tired')&&!opts.body.includes(testKey))
 if(!answer)return Response.json({error:{type:'insufficient_quota'}},{status:429})
 return Response.json({status:'completed',output:[{type:'message',content:[{type:'output_text',text:answer}]}]})
}
assert.match((await submitAI()).notice,/configured/)
testKey='fixture-only'
await submitAI({submit:false})
await submitAI({aiReview:false})
assert.equal(requests,0)
const good=await submitAI()
assert.ok(good.comment.detail.includes(answer))
assert.ok((await view('C')).some(c=>c.parent===good.record.id&&c.author==='Coach'))
answer='Use this method. What about return null;?'
assert.ok((await submitAI()).notice)
answer=null
assert.match((await submitAI()).notice,/credit exhausted/)
for(let i=3;i<20;i++)await submitAI()
assert.match((await submitAI()).notice,/limit/)
assert.equal(requests,20)
assert.ok(!html.includes('OPENAI_API_KEY'))
globalThis.fetch=nativeFetch
console.log('PASS • opt-in, private AI comments, code rejection, quota fallback and daily cap')
const reverseTrial={...trial,index:6,source:'public static string ReverseString(string input){while(false){} return input.ToCharArray().ToString();}'}
for(const [status,pattern] of [[504,/timed out/],[429,/limit reached/],[503,/HTTP 503/]]){
 globalThis.fetch=async()=>new Response('',{status})
 const response=await api('judge',reverseTrial)
 assert.match(response.error,pattern)
 assert.match(response.error,/indices/)
}
globalThis.fetch=async()=>Response.json({status:'1',signal:'Killed'})
assert.match((await api('judge',reverseTrial)).data.feedback.hint,/indices/)
globalThis.fetch=nativeFetch
runInNewContext(readFileSync('src/challenges.js','utf8')+readFileSync('src/feedback.js','utf8')+`
assert.match(feedbackFor(6,'return ch.ToString();',{results:[{ok:false,actual:'System.Char[]'}]}).hint,/constructor/)
`,{assert})
console.log('PASS • timeout, throttle, service and reverse string hints')
runInNewContext(client.replace(/load\(true\)\s*$/,'')+`
data=testData;stats();render()
assert.equal(tab,5)
assert.equal(problem,7)
assert.ok(practiceLink(3).includes('Character frequencies'))
assert.ok(root.innerHTML.includes('4. Character frequencies'))
const frequency=challenges[problem]
assert.ok(buildProgram(frequency,starter(frequency),frequency.tests).includes('Solution.CountCharacters("BANANA")'))
for(const [s,expected] of frequency.tests){
 const result=[...new Set(s)].sort().map(c=>(c===' '?'[space]':c)+'='+(s.split(c).length-1)).join(', ')||'{}'
 assert.equal(result,expected)
}
`,{...sandbox,document:doc,testData:await view(),window:{addEventListener(){},location:{hash:'#practice/character-frequencies'}}})
console.log('PASS • frequency link, examples, all ten dictionary fixtures')
runInNewContext(client.replace(/load\(true\)\s*$/,'')+`
data=testData;stats();render()
assert.equal(problem,8)
assert.ok(root.innerHTML.includes('5. Debug unique IDs'))
const challenge=challenges[problem]
assert.ok(starter(challenge).includes('Before Add'))
const code=buildProgram(challenge,starter(challenge),challenge.tests)
assert.ok(code.includes('Check(new string[]'))
assert.ok(code.includes('saved.SequenceEqual(ids)'))
for(const [ids,count] of challenge.tests){
 assert.equal(new Set(ids.map(x=>x?.trim().toLowerCase()).filter(Boolean)).size,count)
}
`,{...sandbox,document:doc,testData:await view(),window:{addEventListener(){},location:{hash:'#practice/debug-ids'}}})
console.log('PASS • Day 4 link, starter, input protection and expected counts')
