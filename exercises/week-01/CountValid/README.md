# Day 2 · Count valid IDs

Write `public static int CountValid(string[] ids)` in C#. The array exists, and its elements may be null. Ignore null, empty and whitespace-only entries. Count every other entry, including repeats. Leave the input unchanged.

## Trace before coding

For each input, predict the final count. For A, write the count after each element and explain each change.

- A — `[null, " D7 ", "", "D7", "  ", "b2", "B2", "\t"]`
- B — `[]`
- C — `[" X ", "X", "x"]`

Would the set from Day 1 preserve all the information needed for this task?

## Check the method

Open Practice → Count valid IDs in Stride. Run checks three examples. Submit checks seven cases. Compare each unexpected result with the hand trace. Explain the time and extra space used by your method.

## First dry run

The initial predictions were A = 2, B = 0 and C = 1. The running count for A was `0, 1, 1, 1, 1, 2, 2, 2`.

The proposed approach returned zero for an empty array, skipped blank entries, trimmed IDs, tracked repeats separately and returned the size of a set. That measures distinct values. Revisit the fourth entry of A under the rule that each valid occurrence counts. Try tracing `["X", "X"]` before revising the approach.

## Revised dry run · Verified by hand

A = 4, B = 0 and C = 3. The running count for A is `0, 1, 1, 2, 2, 3, 4, 4`. The fourth entry counts again because each valid occurrence matters.

One counter is enough. The earlier suggestion to trim and store IDs in a set belongs to a distinct-ID task. A blank check can distinguish `" D7 "` from `"   "` directly. The submitted method passed all seven cases in Stride.

## Accepted attempt

[Program.cs](Program.cs) preserves the submitted loop and adds a separate test harness. Run `dotnet run` in this folder with the .NET 10 SDK. The harness repeats the seven Stride examples and also checks that the input remains unchanged.

The counter represents the number of valid entries in the part of the array already visited. With an empty array the loop runs zero times. For a readability improvement, try a foreach loop since the index only retrieves the current ID.
