class Solution {
public:
    long long minCost(int n, string colors, vector<vector<int>>& edges) {
        if (n == 1) return 0;

        int m = 2 * (n - 1);
        vector<int> head(n, -1), to(m), nxt(m);
        int edge_cnt = 0;

        for (const auto& e : edges) {
            int u = e[0], v = e[1];
            to[edge_cnt] = v;
            nxt[edge_cnt] = head[u];
            head[u] = edge_cnt++;

            to[edge_cnt] = u;
            nxt[edge_cnt] = head[v];
            head[v] = edge_cnt++;
        }

        vector<int> order(n), parent(n, -1);
        int head_q = 0, tail_q = 0;
        order[tail_q++] = 0;

        while (head_q < tail_q) {
            int u = order[head_q++];
            for (int e = head[u]; e != -1; e = nxt[e]) {
                int v = to[e];
                if (v != parent[u]) {
                    parent[v] = u;
                    order[tail_q++] = v;
                }
            }
        }

        vector<int> size(n, 1);
        vector<long long> sum0(n, 0), sum1(n, 0);
        const long long INF = 1e16;
        vector<long long> min_diff(n, INF);

        for (int i = n - 1; i >= 0; --i) {
            int u = order[i];
            int sz = size[u];
            long long make_red = (colors[u] == 'R') ? 0 : sz;
            long long make_blue = (colors[u] == 'B') ? 0 : sz;

            long long dp0 = make_blue + sum0[u];
            long long dp1 = make_red + sum1[u];
            long long dp2 = (min_diff[u] < INF) ? dp0 + min_diff[u] : INF;

            if (u == 0) {
                return min({dp0, dp1, dp2});
            }

            int p = parent[u];
            size[p] += sz;
            sum0[p] += dp0;
            sum1[p] += min(dp0, dp1);
            long long diff = min(dp1, dp2) - dp0;
            if (diff < min_diff[p]) {
                min_diff[p] = diff;
            }
        }

        return 0;
    }
};