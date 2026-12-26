function literal(v,type){
 if(Array.isArray(v))return 'new '+type+' {'+v.map(x=>JSON.stringify(x)).join(',')+'}'
 return JSON.stringify(v)
}
function buildProgram(p,source,tests){
 const name=p.method.split(' ')[1].split('(')[0],type=p.method.split('(')[1].split(' ')[0]
 return `#nullable disable
using System;
using System.Linq;
using System.Collections.Generic;
using System.Text;
public class Solution {
#line 1 "Editor"
${source}
#line default
}
public class Runner {
 ${p.frequency?`static void Print(int index,Dictionary<char,int> counts) {
  object display = counts == null ? null : counts.Count == 0 ? "{}" :
   string.Join(", ",counts.OrderBy(pair => pair.Key).Select(pair => (pair.Key == ' ' ? "[space]" : pair.Key.ToString()) + "=" + pair.Value));
  Emit(index,display);
 }
 static void Emit`:'static void Print'}(int index,object value) {
  string ans=value==null?"~":Convert.ToBase64String(Encoding.UTF8.GetBytes(value.ToString()));
  Console.WriteLine("\\n__case__"+index+":"+ans);
 }
${p.task===4?` static int Check(string[] ids){
  var saved=(string[])ids.Clone();
  int count=Solution.CountUnique(ids);
  if(!saved.SequenceEqual(ids)) throw new InvalidOperationException("Input array changed");
  return count;
 }`:''}
 public static void Main(){
${tests.map((args,i)=>'  Print('+i+', '+(p.task===4?'Check':'Solution.'+name)+'('+args.slice(0,-1).map(x=>literal(x,type)).join(',')+'));').join('\n')}
 }
}`.replace('#nullable disable\n','')
}
async function judge(a){
 const p=challenges[a.index]
 need(Number.isInteger(a.index)&&p&&a.consent===true,'Confirm compiler access before running.')
 const source=text(a.source,12000)
 need(source,'Enter your C# method.')
 const tests=a.submit?p.tests:p.tests.slice(0,3)
 const code=buildProgram(p,source,tests)
 const deadline=AbortSignal.timeout(25000)
 let r,status
 try{
  const res=await fetch('https://wandbox.org/api/compile.json',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({compiler:'mono-6.12.0.199',code,save:false}),signal:deadline})
  status=res.status
  if(!res.ok)throw Error()
  r=await res.json()
 }catch(e){
  const timeout=deadline.aborted||e.name==='TimeoutError'||status===504||status===408
  const reason=timeout?'The compiler request timed out. The service may be busy or the code may still be running.':status===429?'Compiler request limit reached. Wait a moment before retrying.':'No usable response from Wandbox'+(status?' (HTTP '+status+')': '')+'. Retry or download the C# test program.'
  const hint=p.task===3&&!p.frequency&&/while\s*\(/.test(source)?' Trace CODE. After the first swap, which two indices will the next iteration visit?':''
  throw Error(reason+hint)
 }
 const error=String(r.compiler_error||r.program_error||r.signal||r.compiler_output||'').slice(0,2000)
 if(String(r.status)!=='0')return {error:error||'Execution failed or timed out. Check the method signature and loop conditions.'}
 const output=String(r.program_output||'')
 const values=new Map()
 for(const match of output.matchAll(/^__case__(\d+):([A-Za-z0-9+/=~]*)\r?$/gm)){
  const v=match[2]
  values.set(+match[1],v==='~'?null:new TextDecoder().decode(Uint8Array.from(atob(v),c=>c.charCodeAt(0))))
 }
 need(values.size===tests.length,'The program did not finish all tests. Check for early program exit.')
 const results=tests.map((args,i)=>{
  const expected=args.at(-1),v=values.get(i),actual=typeof expected==='boolean'?v==='True':typeof expected==='number'?Number(v):v
  return {args:args.slice(0,-1),expected,actual:typeof actual==='string'?actual.slice(0,200):actual,ok:actual===expected}
 })
 return {results,output:output.replace(/^__case__.*$/gm,'').trim().slice(0,1200),accepted:results.every(x=>x.ok)}
}
