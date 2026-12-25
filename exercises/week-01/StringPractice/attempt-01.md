# ReverseString · First attempt

Original submission with chat formatting removed. Review by hand before running. This version loops indefinitely for strings of length two or more.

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
    }
    return ch.ToString();
}
```

Trace the indices after swapping C and E in CODE. For a one-letter input, inspect whether the return value contains the text or the array type name.
