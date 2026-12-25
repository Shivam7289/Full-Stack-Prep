# ReverseString · Second attempt

Learner submission from chat. The loop now moves both pointers. Compilation issues remain.

```csharp
import System.Text;
public static string ReverseString(string input)
{
    char[] ch = input.ToCharArray();
    int low = 0;
    int high = ch.Length-1;
    StringBuilder ans = new StringBuilder();

    while(high > low){
        char temp = ch[low];
        ch[low] = ch[high];
        ch[high] = temp;
        high--;
        low++;
    }
    for(int i = 0 ; i<ch.Length ;i++){
        ans+=ch[i];
    }
    return ans.ToString;
}
```

Stride already includes System.Text. Review how StringBuilder appends a character and how C# invokes a method. Could a string constructor use the reversed array directly? Retry the ten cases in Stride Practice after revision.
