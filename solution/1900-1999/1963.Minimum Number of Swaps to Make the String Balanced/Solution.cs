public class Solution {
    public int MinSwaps(string s) {
        int x = 0;
        for (int i = 0; i < s.Length; ++i) {
            char c = s[i];
            if (c == '[') {
                ++x;
            } else if (x > 0) {
                --x;
            }
        }
        return (x + 1) / 2;
    }
}
