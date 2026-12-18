public class Solution {
    public int[] TreeQueries(int n, int[][] edges, int[][] queries) {
        int[] head = new int[n + 1];
        Array.Fill(head, -1);
        int[] to = new int[2 * n];
        int[] weight = new int[2 * n];
        int[] nxt = new int[2 * n];
        int edgeCnt = 0;

        foreach (var e in edges) {
            int u = e[0], v = e[1], w = e[2];
            to[edgeCnt] = v;
            weight[edgeCnt] = w;
            nxt[edgeCnt] = head[u];
            head[u] = edgeCnt++;

            to[edgeCnt] = u;
            weight[edgeCnt] = w;
            nxt[edgeCnt] = head[v];
            head[v] = edgeCnt++;
        }

        int[] tin = new int[n + 1];
        int[] tout = new int[n + 1];
        int[] depth = new int[n + 1];
        int[] edgeWeight = new int[n + 1];
        int[] parent = new int[n + 1];
        int[] initialDist = new int[n + 1];

        int[] currEdge = (int[])head.Clone();
        int[] stack = new int[n + 1];
        int top = 0;
        stack[top] = 1;
        int timer = 1;
        tin[1] = 1;

        while (top >= 0) {
            int u = stack[top];
            int e = currEdge[u];
            if (e != -1) {
                currEdge[u] = nxt[e];
                int v = to[e];
                int w = weight[e];
                if (v != parent[u]) {
                    parent[v] = u;
                    depth[v] = depth[u] + 1;
                    edgeWeight[v] = w;
                    initialDist[v] = initialDist[u] + w;
                    tin[v] = ++timer;
                    stack[++top] = v;
                }
            } else {
                tout[u] = timer;
                top--;
            }
        }

        int[] bit = new int[n + 2];

        int qCount = 0;
        foreach (var q in queries) {
            if (q[0] == 2) qCount++;
        }

        int[] ans = new int[qCount];
        int ansIdx = 0;

        foreach (var q in queries) {
            if (q[0] == 1) {
                int u = q[1], v = q[2], wNew = q[3];
                int c = (depth[u] > depth[v]) ? u : v;
                int delta = wNew - edgeWeight[c];
                edgeWeight[c] = wNew;

                for (int idx = tin[c]; idx <= n + 1; idx += idx & -idx) bit[idx] += delta;
                for (int idx = tout[c] + 1; idx <= n + 1; idx += idx & -idx) bit[idx] -= delta;
            } else {
                int x = q[1];
                int sum = 0;
                for (int idx = tin[x]; idx > 0; idx -= idx & -idx) sum += bit[idx];
                ans[ansIdx++] = initialDist[x] + sum;
            }
        }

        return ans;
    }
}