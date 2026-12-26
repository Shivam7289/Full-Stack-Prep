# Day 4 · Debug a unique document counter

Ignore null and blank IDs. Ignore outer whitespace and letter case when comparing IDs. Count distinct IDs and preserve the original array.

1. Predict both the required count and the output of the intentionally buggy [starter](Program.cs).
2. Set a breakpoint on `seen.Add(id)`. Inspect the quoted value of `id`, its length and `seen.Count` before and after stepping over the insertion. Repeat for the second valid ID. For manual tracing, write the same observations in a table.
3. Extract a normalization method and keep the counting logic separate. Verify that padded duplicates, blank-only input, empty input and IDs with internal spaces behave as required.

Run the starter from this folder with `dotnet run` using the .NET 10 SDK. Keep the original starter for comparison.

## First diagnosis · Breakpoint plan

The first hypothesis focused on OrdinalIgnoreCase. Test it against the requirement to ignore casing. Compare the padded pair (" D7 ", "d7") with the unpadded pair ("B2", "b2").

At the proposed breakpoint on `seen.Add(id)`, inspect `id` in quotes, `id.Length` and `id.Trim().Length`. Step over the line and check `seen.Count`. Report the expected and actual integer counts separately. No debugger observations or fix have been recorded yet.

## Revised diagnosis · Manual trace

Expected count 2, predicted starter result 3. Strings are immutable. The starter discards the result of Trim, so the set receives " D7 " and "d7" as distinct entries. The comparer still groups "B2" and "b2".

The proposed fix stores the trimmed value in a separate local variable before insertion. An ordinary foreach iteration variable cannot be reassigned (CS1656). The local preserves the input array.

Next, extract a NormalizeId helper. Check a padded ID, a blank entry and an ID with an internal space. Verify the first two insertions with a breakpoint before marking the exercise complete.

## Reviewed implementation

[Four original submissions](attempts.md) are separate from the [reviewed solution and regression checks](Reviewed.cs). Run `dotnet run --property:StartupObject=Reviewed` with .NET 10. The default entry point remains the buggy starter.

All ten original cases and an extra test with the valid ID "skip" passed on Mono with the nullable directive removed. Each check also verifies the array is unchanged. The helper uses null for absent IDs. The set handles casing and duplicates. For bounded ID lengths the expected time is O(n) and the set uses O(k) space for k distinct valid IDs.
