# CountCharacters · Accepted submission

All ten cases passed. To reproduce, paste this method into Stride Practice → Character frequencies and submit.

```csharp
public static Dictionary<char,int> CountCharacters(string input)
{
    Dictionary<char,int> dict = new Dictionary<char,int>();
    for(int i = 0; i < input.Length ; i++){
        if(dict.ContainsKey(input[i])){
            dict[input[i]]++;
        }else{
            dict.Add(input[i],1);
        }
    }
    return dict;

}
```

## Review

The dictionary holds the frequency of each character seen so far. Checking membership before incrementing prevents missing-key exceptions. Empty input returns an empty dictionary. The scan preserves spaces and case.

Average time is O(n). The returned dictionary stores O(k) entries for k distinct characters, at most 128 for ASCII. The loop uses O(1) extra space beyond the result. TryGetValue can combine the membership test and the read for a repeated character.
