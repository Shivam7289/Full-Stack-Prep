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

## Week 1 · Day 2 · Collection size, type and equality

For [Count valid IDs](../exercises/week-01/CountValid/README.md), decide whether repeated entries matter before choosing a collection.

| Collection | Size | Repeats | Access |
| --- | --- | --- | --- |
| T[] | Fixed after creation | Allowed | By index |
| List<T> | Can grow and shrink | Allowed | By index |
| HashSet<T> | Can grow and shrink | Unique under its comparer | By membership |

Each has one declared element type. Both List<object> and object[] can hold a string, an integer and a Boolean. A List<string> gives stronger compile-time checks for IDs.

Run this in Program.cs of a .NET console project with `dotnet run`. Expect True, False, True and 2 on separate lines.

```csharp
using System;
using System.Collections.Generic;

var ids = new HashSet<string>(StringComparer.OrdinalIgnoreCase);
Console.WriteLine(ids.Add("ABC"));
Console.WriteLine(ids.Add("abc"));
Console.WriteLine(ids.Add(" ABC "));
Console.WriteLine(ids.Count);
```

Case folding leaves spaces intact. Both IsNullOrEmpty and IsNullOrWhiteSpace accept null and the empty string. Only the latter also accepts a tab or spaces alone. Trim returns a string with outer whitespace removed. Assigning that result back to an array slot changes what the caller sees. Keeping the result in a local variable preserves the original entry.

## Week 1 · Day 2 · Time and auxiliary space

[CountValid](../exercises/week-01/CountValid/Program.cs) visits each of n entries once. Time complexity describes how the work grows with input size. The loop body runs n times. For bounded ID lengths the time is O(n). If S is the total number of characters, the worst-case time is O(n + S) because IsNullOrWhiteSpace can inspect every character of an all-whitespace string.

Auxiliary space counts extra working memory beyond the input. The index and counter occupy fixed space, so CountValid uses O(1) auxiliary space. Including the input, the array and its strings take O(n + S) space.

| Storage | Slots at n = 100 | Growth |
| --- | ---: | --- |
| Original array | 100 | O(n) |
| Original plus one shallow copy | 200 | O(n) |
| Square array with n rows of n slots | 10,000 | O(n²) |

One copy adds n slots. Doubling n doubles the slots in two arrays and quadruples the slots in the square array. A shallow copy of a string array copies references, leaving the strings shared.

## Week 1 · Day 2 · Interview practice

Two consecutive loops of n constant-time operations perform 2n operations, giving O(n) time. Nesting one full loop inside the other performs n² operations, giving O(n²) time. Both use O(1) auxiliary space when only the loop counters are retained. Three length-n arrays occupy 3n slots, giving O(n) space.

[FirstDuplicate](../exercises/week-01/IdCheck/attempt-02.md) can retain a million set entries when a million valid IDs remain distinct after trimming and case-insensitive comparison. [CountValid](../exercises/week-01/CountValid/Program.cs) retains a fixed number of counters.

IsNullOrWhiteSpace scans characters with O(1) extra space. Trim can reuse an unchanged string or allocate a shorter one. The array and set can reference the same string. For n entries and T characters in newly allocated trimmed strings retained at peak, the worst-case extra space is O(n + T). With bounded ID lengths this simplifies to O(n). If S counts all input characters, T ≤ S and O(n + S) is also an upper bound.

## Week 1 · Day 3 · String identity and concatenation

Run these examples together in a C# console project with `dotnet run`.

```csharp
using System;

string original = new string(new[] { 'D', '7' });
string saved = original;
Console.WriteLine(ReferenceEquals(original, saved)); // True
Console.WriteLine(original == "D7"); // True
Console.WriteLine(ReferenceEquals(original, "D7")); // False
Console.WriteLine(ReferenceEquals(string.Intern(original), "D7")); // True
original += "X";
Console.WriteLine(saved); // D7
```

Assignment copies the reference. Interning lets equal strings share a canonical instance. A string object's contents are fixed after creation. A variable can be reassigned, and a character array can be edited in place.

```csharp
string result = "";
for (int i = 0; i < 5; i++)
{
    int previousLength = result.Length;
    result += "A";
    Console.WriteLine($"{previousLength} -> {result.Length}");
}
```

The first append can reuse the literal. Later appends copy the growing prefix. Trace the previous lengths and add them to estimate the work over n appends. Compare the total work with the final length.

## Week 1 · Day 3 · Why one loop can take quadratic time

For n single-character appends using string concatenation, the previous text copied has lengths 0, 1, ..., n − 1. Adding them gives n(n − 1)/2 = n²/2 − n/2. The quadratic term dominates as n grows. At 10,000 appends the old text alone accounts for 49,995,000 character copies. This is cumulative work, not peak memory.

Run the following in a C# console project with `dotnet run`. Watch when the capacity increases.

```csharp
using System;
using System.Text;

var builder = new StringBuilder(4);
for (int i = 0; i < 5; i++)
{
    builder.Append('A');
    Console.WriteLine($"{builder.Length} / {builder.Capacity}");
}
string result = builder.ToString();
Console.WriteLine(result);
```

Length counts occupied character slots. Capacity counts available slots including the occupied ones. The fifth append needs more storage. StringBuilder uses mutable buffers, and a final ToString copies the accumulated text into an immutable string. With one ToString at the end, n single-character appends take O(n) time overall and O(n) buffer space.

## Week 1 · Day 3 · Counting copies

For growing n, the leading terms of 5n + 10, n² + 100n + 50 and 3n³ + 5n² + n give O(n), O(n²) and O(n³). A fixed 1,000 operations simplify to O(1).

Run this in a C# console project with `dotnet run`. Expect 10 characters copied across four snapshots and 4 in the final snapshot alone.

```csharp
using System;
using System.Text;

var sb = new StringBuilder(10);
int copied = 0;
for (int i = 0; i < 4; i++)
{
    sb.Append('A');
    string snapshot = sb.ToString();
    copied += snapshot.Length;
}
Console.WriteLine(copied);
Console.WriteLine(sb.ToString().Length);
```

Each ToString copies the current text. Across n snapshots the total is n(n + 1)/2, giving O(n²) time. Reading sb.Length inside the loop costs O(1) per iteration, even if the value is assigned to a local variable.

Next, trace two indices moving inward through the character array for CODE. Record the array after each swap and decide when to stop.

## Week 1 · Day 3 · Membership and frequency

A HashSet<char> stores distinct characters. A Dictionary<char, int> maps each character to one integer count. Keys are unique and values may repeat. Both type arguments can be the same type in other dictionaries. Key lookup averages O(1) for characters.

Run this example in a C# console project with `dotnet run`. Predict each line before running it.

```csharp
using System;
using System.Collections.Generic;

var seen = new HashSet<char> { 'B', 'A', 'N' };
var counts = new Dictionary<char, int> { ['B'] = 1, ['A'] = 1, ['N'] = 1 };
Console.WriteLine(seen.Add('A')); // False
counts['A'] = 2;
Console.WriteLine(counts.Count);  // 3 distinct keys
Console.WriteLine(counts['A']);  // 2 occurrences
Console.WriteLine(counts.TryGetValue('X', out int value)); // False
```

Add throws for an existing key. Indexer assignment inserts or replaces a value. Reading a missing key with the indexer throws. Trace the last two letters of BANANA and verify that the final counts sum to six.

## Week 1 · Day 4 · Methods and passing arguments

A parameter is declared in a method signature. An argument is the expression supplied by the caller. A void method returns no value, though it can still change a shared object. Static methods belong to the type. Instance methods run on a particular object.

Run this example in a console project with `dotnet run`. Expect 10 and 100 on separate lines.

```csharp
using System;

class Demo
{
    public static void UpdateNumber(int number) { number = 100; }
    public static void UpdateArray(int[] numbers) { numbers[0] = 100; }

    public static void Main()
    {
        int x = 10;
        int[] arr = { 10, 20, 30 };
        UpdateNumber(x);
        UpdateArray(arr);
        Console.WriteLine(x);
        Console.WriteLine(arr[0]);
    }
}
```

C# passes both arguments by value here. The integer parameter gets a copy of 10. The array parameter gets a copy of the reference, so both references lead to the same array. Try replacing the array parameter locally with a new array before changing its first element. Predict what the caller will see.

## Week 1 · Day 4 · Trace an array reassignment

Predict the output before using `dotnet run` in a C# console project. Draw a separate arrow for each variable. An element assignment follows the current arrow. Reassigning the parameter changes only its own arrow.

```csharp
using System;

static void Update(int[] numbers)
{
    numbers[0] = 50;
    numbers = new int[] { 100, 200, 300 };
    numbers[0] = 999;
}

int[] arr = { 10, 20, 30 };
Update(arr);
Console.WriteLine(arr[0]);
```

Repeat with both element assignments removed. Which array does the caller inspect each time?

## Week 1 · Day 4 · Passing a variable by reference

The previous trace prints 50 because the first write reaches the original array. With both element writes removed, the caller sees 10. Reassigning a by-value parameter changes only the local copy of the reference.

A ref parameter aliases the caller's variable. Run this example in a C# console project with `dotnet run`. Predict both values and then remove ref from both the declaration and call to compare.

```csharp
using System;

static void Replace(ref int[] numbers)
{
    numbers[0] = 50;
    numbers = new int[] { 100, 200, 300 };
    numbers[0] = 999;
}

int[] arr = { 10, 20, 30 };
int[] original = arr;
Replace(ref arr);
Console.WriteLine(arr[0]);
Console.WriteLine(original[0]);
```

An out parameter must be assigned before normal return. An in parameter gives read-only access to the parameter, but a mutable object it references can still change.

## Week 1 · Day 4 · Parameter modifier checks

- With ref, trace the expression exactly. Multiplying by two doubles the current value.
- With out, check every normal exit for an assignment to the parameter. Console output alone cannot satisfy this requirement.
- With in, distinguish assigning to the parameter from changing an element in the array it references.

For the preceding Replace example, the caller's arr points to the new array containing 999 at index zero. The original variable still points to the first array, whose first element became 50 before reassignment.

## Week 1 · Day 4 · A read-only parameter and a mutable list

An in parameter prevents reassignment of the parameter. The caller can still observe changes to the list. Add appends an item. The LINQ extension Sum reads the values to compute a total.

Run this in a C# console project with `dotnet run`. Expect 30 and then 35.

```csharp
using System;
using System.Collections.Generic;
using System.Linq;

static void AppendItem(in List<int> items)
{
    items.Add(5);
}

var items = new List<int> { 10, 20 };
Console.WriteLine(items.Sum());
AppendItem(in items);
Console.WriteLine(items.Sum());
```
