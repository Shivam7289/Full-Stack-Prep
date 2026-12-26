# CountUnique submissions

## Attempt 1 · 10/10 Stride tests

```csharp
public static int CountUnique(string[] ids)
{
    var seen = new HashSet<string>(StringComparer.OrdinalIgnoreCase);
    string temp = "";
    foreach (var id in ids)
    {
        if (string.IsNullOrWhiteSpace(id)) continue;
        temp = id.Trim();
        Console.WriteLine("Before Add | id=[" + id + "] length=" + id.Length + " count=" + seen.Count);
        seen.Add(temp);
    }
    return seen.Count;
}

// Add your static NormalizeId helper here.
```

## Attempt 2 · 10/10 Stride tests

```csharp
public static int CountUnique(string[] ids)
{
    var seen = new HashSet<string>(StringComparer.OrdinalIgnoreCase);
    string temp = "";
    foreach (var id in ids)
    {
        if (string.IsNullOrWhiteSpace(id)) continue;
        temp = id.Trim();
        seen.Add(temp);
    }
    return seen.Count;
}

// Add your static NormalizeId helper here.
```

## Attempt 3 · Compilation errors

```csharp
public static int CountUnique(string[] ids)
{
    var seen = new HashSet<string>(StringComparer.OrdinalIgnoreCase);
    string temp = "";
    foreach (var id in ids)
    {
        string a = Normaliz(id);
        seen.Add(a);
    }
    return seen.Count;
}
public static void Normalize(string id){
    if(string.IsNullOrWhiteSpace(id)){
    }else{
        id = id.Trim();
    }
    return id;
}
// Add your static NormalizeId helper here.
```

## Attempt 4 · 10/10 Stride tests

```csharp
public static int CountUnique(string[] ids)
{
    var seen = new HashSet<string>(StringComparer.OrdinalIgnoreCase);
    foreach (var id in ids)
    {
        string a = Normalize(id);
        if(a == "skip"){
            continue;
        }else{
        seen.Add(a);
        }
    }
    return seen.Count;
}
public static string Normalize(string id){
    if(string.IsNullOrWhiteSpace(id)){
    }else{
        id = id.Trim();
        return id;
    }
    return "skip";
}
// Add your static NormalizeId helper here.
```
