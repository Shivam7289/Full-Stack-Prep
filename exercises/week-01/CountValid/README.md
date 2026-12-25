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
