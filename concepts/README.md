# Concept notebook

## Week 1 · Reading C# inputs

A string ID can include leading zeros. Converting it to a number can change which IDs compare as equal. For example, "01" and "1" are different identifiers in this exercise.

| Expression | Purpose | Example result |
| --- | --- | --- |
| string.IsNullOrWhiteSpace(value) | Recognize missing or blank entries | true for a tab |
| value.Trim() | Remove whitespace at either end of a non-null string | " a b " becomes "a b" |
| StringComparer.OrdinalIgnoreCase | Compare identifiers without case sensitivity | "a1" and "A1" compare equal |

[Exercise and edge cases](../exercises/week-01/IdCheck/README.md)

For the next topic, record the problem, explain the idea in your own words, include a runnable example, discuss one trade-off and add a test for a common mistake.

## Week 1 · First repeat versus a cleaned list

Cleaning the input yields ["D7", "B2", "b2", "D7"]. The method returns a single string or null. Case-insensitive comparison makes "B2" and "b2" equal while preserving their spelling.

```csharp
var seen = new HashSet<string>(StringComparer.OrdinalIgnoreCase);
Console.WriteLine(seen.Add("D7")); // True
Console.WriteLine(seen.Add("B2")); // True
Console.WriteLine(seen.Add("b2")); // False
```

The first failed insertion tells us to return the current trimmed ID, "b2". The final "D7" is never visited. With the default case-sensitive string comparer, "b2" would be added and the final "D7" would be the first repeat.

Practice by tracing [" x ", "Y", "X ", "y"] and writing down the value returned by each Add call up to the first repeat.

## Week 1 · Nullable strings and arrays

After trimming [" x ", "Y", "X ", "y"], the first case-insensitive repeat is "X". Case-sensitive comparison finds no repeat and the method returns null.

With nullable reference types enabled, the position of ? tells the compiler which reference may be null.

- `string?[]` means an array whose elements may be null.
- `string[]?` means the array itself may be null and its elements are expected to be non-null.
- `string?[]?` allows both.

```csharp
string?[] examples = { null, "", "  ", " X " };
foreach (var value in examples)
{
    if (string.IsNullOrWhiteSpace(value)) continue;
    Console.WriteLine(value.Trim()); // Prints X once
}
```

An empty string has length zero. A null reference has no string to inspect. Checking before Trim avoids calling a method on null. The annotation helps the compiler warn about unsafe use. It does not check values at runtime.
