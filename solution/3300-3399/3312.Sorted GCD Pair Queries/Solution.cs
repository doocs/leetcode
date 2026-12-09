public class Solution {
    public int[] GcdValues(int[] nums, long[] queries) {
        int mx = nums.Max();
        long[] cnt = new long[mx + 1];
        long[] cntG = new long[mx + 1];
        foreach (int x in nums) {
            cnt[x]++;
        }
        for (int i = mx; i > 0; --i) {
            long v = 0;
            for (int j = i; j <= mx; j += i) {
                v += cnt[j];
                cntG[i] -= cntG[j];
            }
            cntG[i] += v * (v - 1) / 2;
        }
        for (int i = 2; i <= mx; ++i) {
            cntG[i] += cntG[i - 1];
        }
        int[] ans = new int[queries.Length];
        for (int t = 0; t < queries.Length; ++t) {
            long target = queries[t] + 1;
            int l = 0, r = cntG.Length;
            while (l < r) {
                int mid = (l + r) >> 1;
                if (cntG[mid] >= target) {
                    r = mid;
                } else {
                    l = mid + 1;
                }
            }
            ans[t] = l;
        }
        return ans;
    }
}
