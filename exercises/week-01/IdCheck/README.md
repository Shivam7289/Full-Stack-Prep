# Week 1 · First repeated document ID

**Status** · [First attempt](attempt-01.md) reviewed. [Second attempt](attempt-02.md) passed all ten Stride tests. The starter remains available for practice.

Read the array from left to right. Ignore null or blank values, trim the rest and compare them with ordinal case-insensitive matching. Return the trimmed spelling of the first repeat you encounter. Return null when there is none.

Run with the .NET 10 SDK from the repository root.

```sh
dotnet run --project exercises/week-01/IdCheck
```

The starter exits with code 2 until the method is implemented. The test harness exits with 0 for success or 1 for any mismatch. Add a sixth example. Save the initial attempt separately from revisions, record complexity and explain the first failing case.

[Related notes](../../../concepts/README.md)

## Warm-up · Trace before coding

```csharp
string?[] ids = { " D7 ", null, "B2", "  ", "b2", "D7" };
```

A foreach loop visits the array in order. For each item decide whether to skip it, remember it or stop. After the first two items you remember only D7. Which value will you return, and what have you remembered just before that point?

## Coach review

The loop and early exit are correct. Construct the set with a comparer, skip blank inputs before trimming and check the boolean returned by Add. With the values " A " and "a", the first insertion returns true and the second returns false, so return "a".

<details><summary>Coach reference for the Stride Mono editor</summary>

```csharp
public static string FirstDuplicate(string[] ids)
{
    var seen = new HashSet<string>(StringComparer.OrdinalIgnoreCase);

    for (int i = 0; i < ids.Length; i++)
    {
        if (string.IsNullOrWhiteSpace(ids[i]))
            continue;

        string current = ids[i].Trim();
        if (!seen.Add(current))
            return current;
    }

    return null;
}
```

For the .NET starter, copy only the method body into the existing nullable signature. Run the five examples with the command above.

</details>
