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

## Two-pointer dry run

The proposed approach uses a mutable StringBuilder, swaps the outer characters and moves both indices inward. The learner identified both swap pairs for each input. The positions below are zero-based.

| Input | First pair | Second pair | Final (low, high) |
| --- | --- | --- | --- |
| CODE | C and E at (0, 3) | O and D at (1, 2) | (2, 1) |
| HELLO | H and O at (0, 4) | E and L at (1, 3) | (2, 2) |

The first proposed stop test, right > left, already holds at the start. The revised idea of stopping when indices meet or cross covers both lengths. C# spells greater than or equal as `>=`. Before coding, write the continuation test and estimate the cost of the swaps and the mutable buffer.

## Reversal complexity

The two pointers make floor(n/2) swaps, so the loop takes O(n) time with constant-time indexed swaps. Two indices and a temporary character use O(1) space. Reversing a supplied character array in place needs only this fixed workspace.

For a C# string input, making a mutable copy with ToCharArray or a StringBuilder initialized from the input adds O(n) auxiliary space. This holds even when excluding the returned string. For example, HELLO needs two swaps and five character slots in the mutable copy.

[First reversal attempt](attempt-01.md) · Review loop progress and array conversion before running.

[Second reversal attempt](attempt-02.md) · Pointer movement fixed. Review the conversion to a string.

[Accepted reversal](attempt-03.md) · All ten Stride tests passed.

[Direct conversion](attempt-04.md) · Ten cases passed without the extra StringBuilder.

## Character frequencies

The BANANA trace ends at B = 1, A = 3, N = 2. Preserve key casing. Dictionary.Add throws ArgumentException on a duplicate key before the next statement runs. Indexer assignment can replace an existing value. Incrementing a missing key throws KeyNotFoundException because the increment reads the current value first.

In Stride Practice, choose Character frequencies. Return a Dictionary<char, int> for non-null ASCII input, preserving spaces and case. Run checks three examples. Submit checks ten, ignoring dictionary enumeration order. Try without sorting.

[Accepted character frequency method](count-characters-01.md) · Ten cases passed without sorting.
