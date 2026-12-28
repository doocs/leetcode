public class Solution {
    public long CountValidSubstrings(string s) {
        int a = -1, b = -1, c = -1;
        long res = 0;
        int n = s.Length;

        for (int i = 0; i < n; i++) {
            char v = s[i];
            if (v == 'a') {
                a = i;
            } else if (v == 'b') {
                b = a;
            } else {
                c = b;
            }
            res += (i - c);
        }

        return res;
    }
}