public class Solution {
    public bool RepeatedStringMatch(string a, string b, int x, int y) {
        long n = a.Length, m = b.Length;
        if (n * x < m * y) return false;

        int repeatCount = (int)Math.Min((long)y, n / m + 2);
        StringBuilder sbS = new StringBuilder((int)m * repeatCount);
        for (int i = 0; i < repeatCount; i++) {
            sbS.Append(b);
        }
        string s = sbS.ToString();

        int endLen = (int)Math.Min(n - 1, n * x - m * y) + s.Length;
        StringBuilder sbT = new StringBuilder(endLen + (int)n);
        while (sbT.Length < endLen) {
            sbT.Append(a);
        }
        string t = sbT.ToString(0, endLen);

        return t.Contains(s);
    }
}