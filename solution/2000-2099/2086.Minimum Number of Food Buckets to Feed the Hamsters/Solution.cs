public class Solution {
    public int MinimumBuckets(string hamsters) {
        int n = hamsters.Length;
        int ans = 0;
        for (int i = 0; i < n; ++i) {
            if (hamsters[i] == 'H') {
                if (i + 1 < n && hamsters[i + 1] == '.') {
                    ++ans;
                    i += 2;
                } else if (i - 1 >= 0 && hamsters[i - 1] == '.') {
                    ++ans;
                } else {
                    return -1;
                }
            }
        }
        return ans;
    }
}
