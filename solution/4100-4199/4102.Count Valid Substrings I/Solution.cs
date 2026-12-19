public class Solution {
    public long CountValidSubstrings(string s) {
        long count = 0;
        int lastInvalid = -1;
        int n = s.Length;

        for (int j = 0; j < n; j++) {
            if (s[j] == 'c' && j >= 2 && s[j - 1] == 'b' && s[j - 2] == 'a') {
                lastInvalid = j - 2;
            }
            count += (j - lastInvalid);
        }

        return count;
    }
}
