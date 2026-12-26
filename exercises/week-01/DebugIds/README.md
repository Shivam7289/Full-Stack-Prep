# Day 4 · Debug a unique document counter

Ignore null and blank IDs. Ignore outer whitespace and letter case when comparing IDs. Count distinct IDs and preserve the original array.

1. Predict both the required count and the output of the intentionally buggy [starter](Program.cs).
2. Set a breakpoint on `seen.Add(id)`. Inspect the quoted value of `id`, its length and `seen.Count` before and after stepping over the insertion. Repeat for the second valid ID. For manual tracing, write the same observations in a table.
3. Extract a normalization method and keep the counting logic separate. Verify that padded duplicates, blank-only input, empty input and IDs with internal spaces behave as required.

Run the starter from this folder with `dotnet run` using the .NET 10 SDK. Keep the original starter for comparison.
