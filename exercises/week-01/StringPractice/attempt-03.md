# ReverseString · Accepted submission

All ten cases passed in Stride. To reproduce, paste the method into Practice → Reverse a string and submit.

```csharp
public static string ReverseString(string input)
{
    char[] ch = input.ToCharArray();
    int low = 0;
    int high = ch.Length-1;
    StringBuilder ans = new StringBuilder();

    while(high > low){
        char temp = ch[low];
        ch[low] = ch[high];
        ch[high] = temp;
        high--;
        low++;
    }
    for(int i = 0 ; i<ch.Length ;i++){
        ans.Append(ch[i]);
    }
    return ans.ToString();
}
```

## Review

The two-pointer loop leaves the reversed characters in ch. The string constructor `new string(ch)` copies those characters directly, so the builder and second loop are optional. Calling ToString on the array itself produces the type name System.Char[]. Both the submitted method and the direct conversion take O(n) time and O(n) auxiliary space including the array.
