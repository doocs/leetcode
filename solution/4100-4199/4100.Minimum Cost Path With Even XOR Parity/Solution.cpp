class Solution {
public:
    int minActivationCost(vector<vector<int>>& edges, vector<int>& values) {
        int n = values.size();
        vector<uint8_t> parity(n);
        for (int i = 0; i < n; ++i) {
            parity[i] = __builtin_parity(values[i]);
        }

        const int INF = 2000000001;
        vector<int> best(n, INF);
        int ans = INF;

        for (const auto& edge : edges) {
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
                    ans = min(ans, b + cost);
                }
                if (cost < b) {
                    best[center] = cost;
                }
            }
        }

        return (ans == INF) ? -1 : ans;
    }
};