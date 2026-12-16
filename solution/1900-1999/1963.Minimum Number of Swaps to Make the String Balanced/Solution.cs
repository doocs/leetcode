public class Solution {
    public int MinSwaps(string s) {
        int unmatched = 0;
        var span = s.AsSpan();
        for (int i = 0, n = span.Length; i < n; ++i) {
            if (span[i] == '[') {
                ++unmatched;
            } else if (unmatched > 0) {
                --unmatched;
            }
        }
        return (unmatched + 1) >> 1;
    }
}