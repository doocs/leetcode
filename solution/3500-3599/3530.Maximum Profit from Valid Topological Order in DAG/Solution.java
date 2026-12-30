class Solution {
    public int maxProfit(int n, int[][] edges, int[] score) {
        if (edges.length == 0) {
            Arrays.sort(score);
            int profit = 0;
            for (int i = 0; i < n; ++i) {
                profit += score[i] * (i + 1);
            }
            return profit;
        }

        int[] req = new int[n];
        for (int[] e : edges) {
            req[e[1]] |= (1 << e[0]);
        }
        for (int k = 0; k < n; ++k) {
            for (int i = 0; i < n; ++i) {
                if (((req[i] >> k) & 1) == 1) {
                    req[i] |= req[k];
                }
            }
        }

        int[] groups = new int[n];
        for (int i = 0; i < n; ++i) {
            groups[Integer.bitCount(req[i])] |= (1 << i);
        }

        int[] weight = new int[n];
        int[] deps = new int[n];
        int[] bit = new int[n];

        int rank = 0;
        for (int count = 0; count < n; ++count) {
            for (int x = groups[count]; x != 0; x &= x - 1) {
                int i = Integer.numberOfTrailingZeros(x);
                bit[i] = (1 << rank);
                weight[rank] = score[i];
                for (int y = req[i]; y != 0; y &= y - 1) {
                    deps[rank] |= bit[Integer.numberOfTrailingZeros(y)];
                }
                ++rank;
            }
        }

        int[] dp = new int[1 << n];
        int[] required = new int[33];
        int all = (1 << n) - 1;

        for (int visited = 0, last = 0; visited != all;) {
            int i = Integer.numberOfTrailingZeros(~visited);
            int higher = last & (visited + 1);
            required[i] = deps[i] | required[Integer.numberOfTrailingZeros(higher)];
            last = higher | (1 << i);
            visited = last | required[i];

            int best = 0;
            int pos = Integer.bitCount(visited);
            for (int x = last; x != 0; x &= x - 1) {
                int j = Integer.numberOfTrailingZeros(x);
                int previous = visited ^ (1 << j);
                best = Math.max(best, dp[previous] + weight[j] * pos);
            }
            dp[visited] = best;
        }

        return dp[all];
    }
}
