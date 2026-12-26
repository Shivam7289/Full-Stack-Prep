// Guided questions only. Use the observed result for diagnosis and avoid
// inferring correctness or complexity from syntax alone.
const questions=[
 ['Which repeat arrives first when you scan from the left?','Check the spaces around X. Which spelling should you return?','Should a leading zero change the ID?','What should an empty batch return?','Should a blank value ever enter your collection?','Compare B2 with b2 before reaching the second D7.','Does the comparer ignore case without changing the returned text?','Check for null before trimming.','Which spaces belong inside the ID?','What happens when two adjacent IDs match?'],
 ['Do you count the entry containing only spaces?','Two equal entries can both be valid. Are you counting unique IDs?','What is the initial count before the loop runs?','Can the null check happen before a string method call?','How does your code treat a tab?','Do IDs containing a single zero count?','Trace the counter after each input.'],
 ['Which pair of positions reaches the target?','Can one entry be used twice?','Equal amounts are allowed at different positions.','What happens before any pair exists?','Do you exclude negative amounts too early?','Try a pair of zeroes at different positions.','If you find no partner, what should you return?','Are you accidentally pairing 5 with itself?'],
 ['Must matching letters be in the same order?','Compare how many times each letter appears.','What happens when both labels have no characters?','Do the lengths agree?','Should identical one-letter strings match?','Which letter has no partner?','Are repeated letters counted separately?','Are leftover counts checked?'],
 ['What is the last unmatched opening bracket?','Do matching counts guarantee the right nesting order?','Are there any unmatched brackets in an empty string?','What happens if the first character closes a pair?','Are any opening brackets left after the loop?','Should consecutive complete pairs be valid?','Trace the innermost pair first.','Do the bracket types match?','Check the stack before removing the last item.'],
 ['Trace the current substring when a repeats.','Can the left edge move backwards at the second a?','What is the longest length before any characters arrive?','How long can a substring of one repeating character be?','Does the candidate have to be contiguous?','Do a, A and space count separately?','Which characters can stay when d repeats?','Check whether the earlier t is still in the active window.','Does a space count as a character?'],
 ['Trace the positions of C and E after the first swap.','What happens to the middle character?','Which indices exist in an empty string?','Does a single character need a swap?','Did one assignment overwrite a character you still needed?','Does the space survive?','Check the original casing.','Where should a leading space end up?','Can equal characters occur at different positions?','Are you visiting an already swapped pair?'],
 ['Watch the count when A reappears.','Are A, a and the space separate keys?','What object should an empty input return?','What is the first count?','Do you reset a count on each visit?','Does your code change casing?','Do spaces count too?','Do punctuation and digits survive?','Which count changes on each visit to S?','What happens when the first key returns at the end?'],
 ['Which version of the first ID reaches Add?','Are spaces inside an ID significant?','What happens with no rows?','What should the helper return for a tab?','How does the set compare letter case?','Should leading zeroes survive?','What changes when an ID has padding?','Is the result counting distinct values?','Compare one internal space with two.','Check the order of validation and trimming.']
]
const reflections=[
 'How much extra memory would you need if all IDs were different?',
 'What happens to memory usage as the batch grows?',
 'What does your approach store before it sees the second amount?',
 'What changes if the alphabet grows beyond 26 letters?',
 'Which input creates the deepest stack?',
 'Can either end of your window move backward?',
 'How much memory does your mutable copy use as the input grows?',
 'How does the number of distinct characters affect the dictionary size?',
 'Can you test the normalization method independently of counting?'
]
function feedbackFor(index,source,r){
 const error=r.error||''
 const first=r.results?.findIndex(t=>!t.ok)??-1
 const report=(title,hint,line=0)=>({title,hint,line,follow:challenges[index].hint})
 const lines=source.split('\n')
 const locate=re=>lines.findIndex(l=>re.test(l))+1
 const fromCompiler=Number(error.match(/Editor\((\d+),/)?.[1]||0)
 if(error){
  if(challenges[index].task===4&&/Input array changed/.test(error))return report('Input changed','Which statement writes to the caller’s array?')
  if(challenges[index].frequency&&/KeyNotFoundException|same key|duplicate key/i.test(error))return report('Check the key','Which operation works on a missing key? What changes on the second visit?')
  if(challenges[index].task===3&&!challenges[index].frequency&&/timeout|timed out|killed|cpu time/i.test(error))return report('Check loop progress','After the first swap, have both indices moved toward the middle?',locate(/while\s*\(/))
  const start=locate(/throw\s+new\s+NotImplementedException/)
  if(start&&/NotImplementedException/.test(error))return report('Start with one case','The starter still throws an exception. What should the method do for the smallest input?',start)
  const missingCtor=locate(/new\s+(?:HashSet|Dictionary|Stack|List)\s*<[^;]+>\s*;/)
  if(missingCtor)return report('Object creation','Check the end of your constructor call. Which punctuation belongs after the type?',missingCtor)
  if(/\.add\s*\(/.test(source)&&/CS1061|CS0117/.test(error))return report('Check capitalization','C# distinguishes upper and lower case in method names. Compare your spelling with the collection API.',locate(/\.add\s*\(/))
  if(/NullReferenceException/.test(error))return report('A value was null','Which operation assumes a string exists before you check it?',locate(/\.Trim\(/))
  if(/IndexOutOfRange|ArgumentOutOfRange/.test(error))return report('Check a boundary','Trace the last iteration. Is that index still inside the input?')
  if(/InvalidOperationException/.test(error)&&index===4)return report('Empty stack','What if you read a closing bracket before any opening bracket?')
  if(/CS0019|CS1503|CS0029/.test(error))return report('Check the types',index===0?'Which expression returns a boolean, the current ID or the insertion attempt?':'Compare the value you supplied with the type the method expects.',fromCompiler)
  if(/CS0161/.test(error))return report('Missing return','If the loop runs zero times, which value reaches the caller?',fromCompiler)
  if(/CS1002|CS1525|CS1513|CS1026/.test(error))return report('Check syntax','Look just before the first error. Is a statement or bracket unfinished?',fromCompiler)
  return report(fromCompiler?'Compiler check':'Execution stopped',fromCompiler?'Start at the first diagnostic. Compare the method signature and punctuation against the starter.':'Trace the smallest example. Check the signature and whether each loop can finish.',fromCompiler)
 }
 if(first>=0){
  const failed=r.results[first]
  if(challenges[index].task===3&&!challenges[index].frequency&&failed.actual==='System.Char[]')return report('Case '+(first+1)+' · Return value','You returned the array type name. Which string constructor accepts a character array?',locate(/\.ToString\s*\(/))
  if(index===0&&typeof failed.actual==='string'&&failed.actual.toLowerCase()===failed.expected?.toLowerCase()&&failed.actual!==failed.expected)
   return report('Case '+(first+1)+' · Return value','You found the right ID. Which occurrence supplies the capitalization?')
  return report('Case '+(first+1)+' · First mismatch',questions[index][first]||'Trace this input by hand and find the first step where your result changes.')
 }
 const mutation=locate(/^\s*(ids|amounts)\s*\[[^\]]+\]\s*=(?!=)/)
 const hint=mutation&&index<3?'You write into the input array. Could the caller need its original values afterward?':reflections[index]
 return {title:'One refinement',hint,line:mutation&&index<3?mutation:0,follow:'Try explaining your approach and its cost for an input ten times larger.'}
}
