# ReverseString · Direct conversion

All ten Stride tests passed. To reproduce, paste this method into Practice → Reverse a string and submit.

```csharp
public static string ReverseString(string input)
{
    char[] ch = input.ToCharArray();
    int low = 0;
    int high = ch.Length-1;

    while(high > low){
        char temp = ch[low];
        ch[low] = ch[high];
        ch[high] = temp;
        high--;
        low++;
    }
    return new string(ch);
}
```

Each swap puts two characters in their final positions. Empty and single-character inputs skip the loop. Constructing the string directly avoids the extra builder and append loop from attempt 3. The method uses O(n) time and O(n) auxiliary space for the mutable array.
