# Day 3 · Strings and character arrays

## Warm-up

Predict the three output lines before running this in a C# console project with `dotnet run`.

```csharp
using System;

string id = "D7";
string saved = id;
id += "X";
char[] letters = id.ToCharArray();
letters[0] = 'B';

Console.WriteLine(saved);
Console.WriteLine(id);
Console.WriteLine(new string(letters));
```

Would assigning to `id[0]` compile? How much extra space does ToCharArray need for n characters?

## Practice

Use non-null ASCII strings, preserve spaces and treat uppercase and lowercase letters separately.

1. Trace the first and last indices as you reverse `"D7X"` and `"CODE"`. Write a method that returns the reversed text without built-in reversal.
2. Count each character without sorting. For `"Aa A"`, check that uppercase A occurs twice, lowercase a once and space once.
3. Test both methods on an empty string, a single character and repeated characters. Explain the time and extra memory used, including any character buffers.
