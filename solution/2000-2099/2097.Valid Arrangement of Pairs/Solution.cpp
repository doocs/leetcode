class Solution {
public:
    vector<vector<int>> validArrangement(vector<vector<int>>& pairs) {
        unordered_map<int, vector<pair<int, int>>> g;
        unordered_map<int, int> indeg;

        for (int i = 0; i < pairs.size(); i++) {
            int u = pairs[i][0], v = pairs[i][1];
            g[u].emplace_back(v, i);
            indeg[v]++;
        }

        int start = pairs[0][0];
        for (auto& [u, vs] : g) {
            if (vs.size() == indeg[u] + 1) {
                start = u;
                break;
            }
        }

        vector<vector<int>> ans;
        auto dfs = [&](this auto&& dfs, int u) -> void {
            while (!g[u].empty()) {
                auto [v, i] = g[u].back();
                g[u].pop_back();
                dfs(v);
                ans.push_back(pairs[i]);
            }
        };

        dfs(start);
        ranges::reverse(ans);
        return ans;
    }
};