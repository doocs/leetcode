class Solution {
    public int minActivationCost(int[][] edges, int[] values) {
        int n = values.length;
        byte[] parity = new byte[n];
        for (int i = 0; i < n; i++) {
            parity[i] = (byte) (Integer.bitCount(values[i]) & 1);
        }

        final int INF = 2_000_000_001;
        int[] best = new int[n];
        Arrays.fill(best, INF);
        int ans = INF;

        for (int[] edge : edges) {
            int u = edge[0];
            int v = edge[1];
            int cost = edge[2];

            if (cost >= ans) continue;

            if (parity[u] == parity[v]) {
                ans = cost;
            } else {
                int center = (parity[u] == 0) ? u : v;
                int b = best[center];
                if (b != INF) {
                    ans = Math.min(ans, b + cost);
                }
                if (cost < b) {
                    best[center] = cost;
                }
            }
        }

        return (ans == INF) ? -1 : ans;
    }

    public int minCost(int[][] edges, int[] values) {
        return minActivationCost(edges, values);
    }
}