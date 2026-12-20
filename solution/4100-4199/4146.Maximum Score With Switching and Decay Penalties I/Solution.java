class Solution {
    public long maxScore(int[][] events, int[][] transitionCost, int[] decay) {
        int n = events.length;
        long inf = Long.MAX_VALUE / 2;
        long[][][] f = new long[n][3][n + 1];
        for (var i = 0; i < n; i++) {
            for (var cur = 0; cur < 3; cur++) {
                Arrays.fill(f[i][cur], -inf);
            }
        }
        for (var cur = 0; cur < 3; cur++) {
            f[0][cur][1] = events[0][cur];
        }
        for (var i = 1; i < n; i++) {
            for (var cur = 0; cur < 3; cur++) {
                for (var prev = 0; prev < 3; prev++) {
                    if (cur != prev) {
                        long best = -inf;
                        for (var k = 1; k <= i; k++) {
                            best = Math.max(best, f[i - 1][prev][k]);
                        }
                        var score = (long) events[i][cur] - transitionCost[prev][cur];
                        f[i][cur][1] = Math.max(f[i][cur][1], best + score);
                    } else {
                        for (var k = 1; k <= i; k++) {
                            var score = (long) events[i][cur] - (long) decay[cur] * k;
                            f[i][cur][k + 1] = Math.max(f[i][cur][k + 1], f[i - 1][cur][k] + score);
                        }
                    }
                }
            }
        }
        var ans = -inf;
        for (var cur = 0; cur < 3; cur++) {
            for (var k = 1; k <= n; k++) {
                ans = Math.max(ans, f[n - 1][cur][k]);
            }
        }
        return ans;
    }
}