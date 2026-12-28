class Solution {
    public long minCost(int n, String colors, int[][] edges) {
        if (n == 1) return 0;

        int m = 2 * (n - 1);
        int[] head = new int[n];
        Arrays.fill(head, -1);
        int[] to = new int[m];
        int[] nxt = new int[m];
        int edgeCnt = 0;

        for (int[] e : edges) {
            int u = e[0], v = e[1];
            to[edgeCnt] = v;
            nxt[edgeCnt] = head[u];
            head[u] = edgeCnt++;

            to[edgeCnt] = u;
            nxt[edgeCnt] = head[v];
            head[v] = edgeCnt++;
        }

        int[] order = new int[n];
        int[] parent = new int[n];
        parent[0] = -1;
        int headQ = 0, tailQ = 0;
        order[tailQ++] = 0;

        while (headQ < tailQ) {
            int u = order[headQ++];
            for (int e = head[u]; e != -1; e = nxt[e]) {
                int v = to[e];
                if (v != parent[u]) {
                    parent[v] = u;
                    order[tailQ++] = v;
                }
            }
        }

        int[] size = new int[n];
        Arrays.fill(size, 1);
        long[] sum0 = new long[n];
        long[] sum1 = new long[n];
        long INF = 10000000000000000L;
        long[] minDiff = new long[n];
        Arrays.fill(minDiff, INF);

        char[] col = colors.toCharArray();

        for (int i = n - 1; i >= 0; --i) {
            int u = order[i];
            int sz = size[u];
            long makeRed = (col[u] == 'R') ? 0 : sz;
            long makeBlue = (col[u] == 'B') ? 0 : sz;

            long dp0 = makeBlue + sum0[u];
            long dp1 = makeRed + sum1[u];
            long dp2 = (minDiff[u] < INF) ? dp0 + minDiff[u] : INF;

            if (u == 0) {
                return Math.min(dp0, Math.min(dp1, dp2));
            }

            int p = parent[u];
            size[p] += sz;
            sum0[p] += dp0;
            sum1[p] += Math.min(dp0, dp1);
            long diff = Math.min(dp1, dp2) - dp0;
            if (diff < minDiff[p]) {
                minDiff[p] = diff;
            }
        }

        return 0;
    }
}