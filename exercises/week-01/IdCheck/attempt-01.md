# First attempt · Learner code

Chat formatting removed. This version is preserved for comparison and does not compile.

```csharp
public static string FirstDuplicate(string[] ids)
{
    // Write your solution here
    HashSet<string> id = new HashSet<string>;
    for( int i = 0 ; i < ids.Length ; i++ ){
        if(id.add(ids[i]==false)){
            return ids[i];
        }
    }
    return null;
}
```
