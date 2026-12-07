class Solution {
    public int longestMirrorSubsequence(int[] nums) {
        int n = nums.length;
        int mn = nums[0], mx = nums[0];
        for (int x : nums) {
            mn = Math.min(mn, x);
            mx = Math.max(mx, x);
        }

        int v = mx - mn;
        int m = n / 2 * v;
        int w = m * 2 + 1;
        int inf = 1000000000;

        int[][] prev = new int[n][w];
        for (int[] row : prev) {
            Arrays.fill(row, -inf);
        }
        for (int i = 0; i < n; i++) {
            prev[i][m] = 1;
        }

        int[][] prev2 = null;

        for (int len = 2; len <= n; len++) {
            int sz = n - len + 1;
            int[][] cur = new int[sz][w];
            for (int[] row : cur) {
                Arrays.fill(row, -inf);
            }

            int bound = len / 2 * v;
            int lo = m - bound;
            int hi = m + bound;

            for (int i = 0; i < sz; i++) {
                int j = i + len - 1;
                int delta = nums[i] - nums[j];
                cur[i][delta + m] = 2;

                for (int k = lo; k <= hi; k++) {
                    cur[i][k] = Math.max(cur[i][k], Math.max(prev[i][k], prev[i + 1][k]));

                    int kk = k - delta;
                    if (len >= 3 && kk >= 0 && kk < w) {
                        cur[i][k] = Math.max(cur[i][k], prev2[i + 1][kk] + 2);
                    }
                }
            }

            prev2 = prev;
            prev = cur;
        }

        return prev[0][m];
    }
}
