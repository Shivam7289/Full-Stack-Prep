// Starter harness. Implement FirstDuplicate below, then run the examples again.
var examples = new (string?[] Ids, string? Expected)[]
{
    (["B2", "A1", "a1", "B2"], "a1"),
    ([" x ", null, " X "], "X"),
    (["", "  ", null], null),
    ([], null),
    (["1", "01", "2"], null)
};
int failures = 0;
foreach (var (ids, expected) in examples)
{
    try
    {
        string? actual = FirstDuplicate(ids);
        bool pass = actual == expected;
        if (!pass) failures++;
        Console.WriteLine($"{(pass ? "PASS" : "FAIL")}  expected {expected ?? "null"}, got {actual ?? "null"}");
    }
    catch (NotImplementedException)
    {
        Console.WriteLine("Starter ready. Replace the throw in FirstDuplicate to test your solution.");
        return 2;
    }
}
return failures == 0 ? 0 : 1;

static string? FirstDuplicate(string?[] ids)
{
    // TODO: Implement your first attempt here.
    throw new NotImplementedException();
}
