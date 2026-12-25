#nullable disable
using System;
using System.Linq;

public static class Solution
{
    // Original learner submission
    public static int CountValid(string[] ids)
    {
        int count = 0;
        for ( int i =0 ; i< ids.Length ; i++){
            if (!string.IsNullOrWhiteSpace(ids[i])){
                count++;
            }
        }
        return count;
    }

    // Practice harness
    public static void Main()
    {
        (string[] ids, int expected)[] cases = {
            (new string[] { null, "A", "  ", "B" }, 2),
            (new[] { "X", "X" }, 2),
            (Array.Empty<string>(), 0),
            (new string[] { null }, 0),
            (new[] { "", " ", "\t" }, 0),
            (new[] { " a ", "0", " 0 " }, 3),
            (new[] { " ", null, " 1 " }, 1)
        };
        foreach (var (ids, expected) in cases)
        {
            var original = (string[])ids.Clone();
            var actual = CountValid(ids);
            if (actual != expected || !ids.SequenceEqual(original))
                throw new Exception($"Expected {expected}, received {actual}. Check input preservation too.");
        }
        Console.WriteLine("All seven cases passed.");
    }
}
