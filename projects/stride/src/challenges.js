const challenges=[
 {title:'First repeated document ID',topic:'Hash set',level:'Easy',method:'string FirstDuplicate(string[] ids)',task:1,
 prompt:'Read IDs from left to right. Skip nulls, empty strings and whitespace. Trim each remaining ID and compare without regard to case. Return the first repeat as it appears the second time, trimmed and with its original case. Return null if nothing repeats.',
 hint:'Use a HashSet<string> with StringComparer.OrdinalIgnoreCase. What does Add return for an existing item?',
 related:['Contains Duplicate','contains-duplicate'],
 tests:[[["B2","A1","a1","B2"],"a1"],[[" x ",null," X "],"X"],[["1","01","2"],null],[[],null],[[null,"","  "],null],[[" D7 ",null,"B2","  ","b2","D7"],"b2"],[["A","B","a"],"a"],[[null,"","A"," A "],"A"],[["a b","ab"," Ab "],"Ab"],[["7","7"],"7"]]},
 {title:'Count valid IDs',topic:'Strings',level:'Easy',method:'int CountValid(string[] ids)',task:2,
 prompt:'Count every nonblank entry in a batch of document IDs. Skip null, empty and whitespace-only values. Repeated IDs count each time they appear.',
 hint:'A guard clause can skip a row before the counter changes.',related:['Number of Segments in a String','number-of-segments-in-a-string'],
 tests:[[[null,"A","  ","B"],2],[["X","X"],2],[[],0],[[null],0],[[""," ","\t"],0],[[" a ","0"," 0 "],3],[[" ",null," 1 "],1]]},
 {title:'Two payments',topic:'Dictionary',level:'Easy',method:'bool HasPair(int[] amounts, int target)',task:8,
 prompt:'Return true if two distinct positions contain amounts whose sum equals target. A value may appear more than once. Amounts can be negative. Absolute values are at most 100,000.',
 hint:'For each amount, check whether you have already seen its complement before storing it.',related:['Two Sum','two-sum'],
 tests:[[[2,7,11,15],9,true],[[3],6,false],[[3,3],6,true],[[],0,false],[[-2,4,5],3,true],[[0,0],0,true],[[1,2,3],7,false],[[5,7,2,9],10,false]]},
 {title:'Matching labels',topic:'Frequency counts',level:'Easy',method:'bool Match(string a, string b)',task:10,
 prompt:'Two labels match if they contain the same lowercase English letters with identical counts, in any order. Empty labels are allowed.',
 hint:'Compare lengths first. Count each letter in one string and subtract occurrences in the other.',related:['Valid Anagram','valid-anagram'],
 tests:[["evil","vile",true],["aab","abb",false],["","",true],["","z",false],["x","x",true],["abc","ab",false],["abcabc","ccabba",true],["aa","a",false]]},
 {title:'Balanced brackets',topic:'Stack',level:'Medium',method:'bool Balanced(string text)',task:26,
 prompt:'A sequence contains only (), [] and {}. Each closing bracket must match the most recent unmatched opening bracket. Return true if the entire sequence is balanced, including the empty sequence.',
 hint:'Push opening brackets. Before popping, make sure the stack is not empty.',related:['Valid Parentheses','valid-parentheses'],
 tests:[["([])",true],["([)]",false],["",true],["]",false],["{",false],["[](){}",true],["(({}))",true],["(]",false],["())",false]]},
 {title:'Longest unique substring',topic:'Sliding window',level:'Medium',method:'int LongestUnique(string text)',task:34,
 prompt:'Find the length of the longest contiguous substring without repeated characters. The string contains ASCII characters and is case-sensitive. An empty string has length zero.',
 hint:'Keep a moving left boundary. When a character repeats inside the current window, advance the boundary past its earlier position.',related:['Longest Substring Without Repeating Characters','longest-substring-without-repeating-characters'],
 tests:[["abcabcbb",3],["abba",2],["",0],["zzzzz",1],["pwwkew",3],["aA ",3],["dvdf",3],["tmmzuxt",5],["a b c",3]]},
 {title:'Reverse a string',topic:'Two pointers',level:'Easy',method:'string ReverseString(string input)',task:3,
 prompt:'Reverse a non-null ASCII string using two pointers. Keep every space and preserve letter case. Avoid built-in reversal methods. Aim for linear time. Tests check the result. Review your approach separately.',
 hint:'Trace the two indices for CODE and HELLO. When should swapping stop?',related:['Reverse String','reverse-string'],
 tests:[['CODE','EDOC'],['HELLO','OLLEH'],['',''],['A','A'],['ab','ba'],['A B','B A'],['Hello','olleH'],[' A!','!A '],['aabb','bbaa'],['ABC','CBA']]},
 {title:'Character frequencies',topic:'Dictionary',level:'Easy',task:3,frequency:true,
 method:'Dictionary<char,int> CountCharacters(string input)',
 prompt:'Return a dictionary mapping each character in a non-null ASCII string to its count. Count spaces, preserve case and avoid sorting. Return an empty dictionary for empty input. Stride displays entries in character order for comparison. You can return keys in any order.',
 hint:'How does the first visit to a key differ from later visits?',related:['Valid Anagram','valid-anagram'],
 tests:[['BANANA','A=3, B=1, N=2'],['Aa A','[space]=1, A=2, a=1'],['','{}'],['Z','Z=1'],['aaaa','a=4'],['abAB','A=1, B=1, a=1, b=1'],['  ','[space]=2'],['112!','!=1, 1=2, 2=1'],['MISSISSIPPI','I=4, M=1, P=2, S=4'],['abcdefghijka','a=2, b=1, c=1, d=1, e=1, f=1, g=1, h=1, i=1, j=1, k=1']]},
 {title:'Debug unique IDs',task:4,level:'Easy',topic:'Refactoring',method:'int CountUnique(string[] ids)',
 prompt:'Run the buggy starter first and inspect the trace below the tests. Extract a static NormalizeId helper that returns null for blank or null IDs and trims outer whitespace. Count unique normalized IDs ignoring case. Preserve internal spaces and the input array. Remove tracing before submitting. Tests check counts and input preservation. Review helper design separately.',
 hint:'At the insertion point, compare the quoted ID with the value returned by Trim.',related:['Unique Email Addresses','unique-email-addresses'],
 initial:`public static int CountUnique(string[] ids)
{
    var seen = new HashSet<string>(StringComparer.OrdinalIgnoreCase);
    foreach (var id in ids)
    {
        if (string.IsNullOrWhiteSpace(id)) continue;
        id.Trim();
        Console.WriteLine("Before Add | id=[" + id + "] length=" + id.Length + " count=" + seen.Count);
        seen.Add(id);
    }
    return seen.Count;
}

// Add your static NormalizeId helper here.`,
 tests:[[[' D7 ','d7',null,'  ','B2','b2'],2],[['A B','AB',' a b '],2],[[],0],[[null,'',' ','\t'],0],[['a','A'],1],[['01','1'],2],[[' Q ','Q','q'],1],[[' X','Y ','Z'],3],[['a  b','a b'],2],[[' 0 ',null,'0','00'],2]]}
]
// Journal entries and local drafts use the original array index.
const practiceOrder=challenges.map((_,i)=>i).sort((a,b)=>challenges[a].task-challenges[b].task)
const points=p=>p.level==='Easy'?10:20
const starter=p=>p.initial||'public static '+p.method+'\n{\n    // Write your solution here\n    throw new NotImplementedException();\n}'

