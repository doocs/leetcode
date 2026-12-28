public class Solution {
    public string GcdOfStrings(string str1, string str2) {
        int m = str1.Length, n = str2.Length;
        int g = Gcd(m, n);

        for (int i = 0; i < g; ++i) {
            if (str1[i] != str2[i]) return "";
        }
        for (int i = g; i < m; ++i) {
            if (str1[i] != str1[i - g]) return "";
        }
        for (int i = g; i < n; ++i) {
            if (str2[i] != str2[i - g]) return "";
        }

        return str1.Substring(0, g);
    }

    private int Gcd(int a, int b) {
        while (b != 0) {
            int t = b;
            b = a % b;
            a = t;
        }
        return a;
    }
}