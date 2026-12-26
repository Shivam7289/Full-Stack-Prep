using System;
using System.Collections.Generic;

class Program
{
    static void Main()
    {
        string?[] ids = { " D7 ", "d7", null, "  ", "B2", "b2" };
        Console.WriteLine(CountUnique(ids));
    }

    // Starter with an intentional counting bug.
    static int CountUnique(string?[] ids)
    {
        var seen = new HashSet<string>(StringComparer.OrdinalIgnoreCase);
        foreach (var id in ids)
        {
            if (string.IsNullOrWhiteSpace(id)) continue;
            id.Trim();
            seen.Add(id);
        }
        return seen.Count;
    }
}
