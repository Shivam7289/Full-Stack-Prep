# Second attempt · Learner code

Passed all 10 Stride cases with Mono 6.12. Chat formatting removed. To repeat the check, paste this method into Stride Practice, select First repeated document ID and submit.

```csharp
public static string FirstDuplicate(string[] ids)
{
    // Write your solution here
    HashSet<string> id = new HashSet<string>(
    StringComparer.OrdinalIgnoreCase);
    for( int i = 0 ; i < ids.Length ; i++ ){
        if(string.IsNullOrWhiteSpace(ids[i])){
            continue;}
        ids[i] = ids[i].Trim();
        if(id.Add(ids[i])==false){
            return ids[i];
        }
    }
    return null;
}
```

## Review prompt

If another method reads the same array after this call, which entries could have changed? Can you preserve the caller's input without copying the entire array?

For bounded-length IDs, the scan takes O(n) expected time and O(n) extra space in the worst case. For variable-length IDs, include the time to trim, hash and compare characters.
