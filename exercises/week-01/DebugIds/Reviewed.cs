#nullable disable
using System;
using System.Collections.Generic;
using System.Linq;

class Reviewed
{
    public static int CountUnique(string[] ids)
    {
        var seen = new HashSet<string>(StringComparer.OrdinalIgnoreCase);

        foreach (var id in ids)
        {
            var normalized = NormalizeId(id);
            if (normalized != null)
                seen.Add(normalized);
        }

        return seen.Count;
    }

    private static string NormalizeId(string id)
    {
        var trimmed = id?.Trim();
        return string.IsNullOrEmpty(trimmed) ? null : trimmed;
    }

    public static void Main()
    {
        Check(new string[] { " D7 ", "d7", null, "  ", "B2", "b2" }, 2);
        Check(new string[] { "A B", "AB", " a b " }, 2);
        Check(new string[] {}, 0);
        Check(new string[] {null, "", " ", "\t"}, 0);
        Check(new string[] {"a","A"}, 1);
        Check(new string[] {"01","1"}, 2);
        Check(new string[] {" Q ","Q","q"}, 1);
        Check(new string[] {" X","Y ","Z"}, 3);
        Check(new string[] {"a  b","a b"}, 2);
        Check(new string[] {" 0 ",null,"0","00"}, 2);
        Check(new string[] {"skip", " skip ", null}, 1);
        Console.WriteLine("11 checks passed");
    }

    static void Check(string[] ids, int expected)
    {
        var before = (string[])ids.Clone();
        if (CountUnique(ids) != expected || !ids.SequenceEqual(before))
            throw new Exception("Incorrect count or input mutation");
    }
}
