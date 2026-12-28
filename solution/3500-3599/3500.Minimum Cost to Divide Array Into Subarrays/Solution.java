class Solution {
    public long minimumCost(int[] nums, int[] cost, int k) {
        int n = nums.length;
        long[] prefN = new long[n + 1];
        long[] prefC = new long[n + 1];
        for (int i = 0; i < n; i++) {
            prefN[i + 1] = prefN[i] + nums[i];
            prefC[i + 1] = prefC[i] + cost[i];
        }

        long[] dp = new long[n + 1];
        int[] q = new int[n + 1];
        int head = 0, tail = 0;

        q[tail++] = 0;

        for (int j = 1; j <= n; j++) {
            long x = prefN[j] + k;

            while (
                head + 1 < tail && eval(q[head], x, dp, prefC) >= eval(q[head + 1], x, dp, prefC)) {
                head++;
            }

            int best = q[head];
            dp[j] = prefN[j] * prefC[j] + (long) k * prefC[n] + eval(best, x, dp, prefC);

            while (tail - head >= 2 && isRedundant(q[tail - 2], q[tail - 1], j, dp, prefC)) {
                tail--;
            }
            q[tail++] = j;
        }

        return dp[n];
    }

    private long eval(int i, long x, long[] dp, long[] prefC) {
        return dp[i] - prefC[i] * x;
    }

    private boolean isRedundant(int l1, int l2, int l3, long[] dp, long[] prefC) {
        double x23 = (double) (dp[l3] - dp[l2]) / (prefC[l3] - prefC[l2]);
        double x12 = (double) (dp[l2] - dp[l1]) / (prefC[l2] - prefC[l1]);
        return x23 <= x12;
    }
}