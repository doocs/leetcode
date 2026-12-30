class Solution {
public:
    int maxProfit(int n, vector<vector<int>>& edges, vector<int>& score) {
        if (edges.empty()) {
            sort(score.begin(), score.end());
            int profit = 0;
            for (int i = 0; i < n; ++i) {
                profit += score[i] * (i + 1);
            }
            return profit;
        }

        vector<int> req(n, 0);
        for (const auto& e : edges) {
            req[e[1]] |= 1 << e[0];
        }
        for (int k = 0; k < n; ++k) {
            for (int i = 0; i < n; ++i) {
                if ((req[i] >> k) & 1) {
                    req[i] |= req[k];
                }
            }
        }

        vector<int> groups(n, 0);
        for (int i = 0; i < n; ++i) {
            groups[__builtin_popcount(req[i])] |= 1 << i;
        }

        vector<int> weight(n);
        vector<int> deps(n, 0);
        vector<int> bit(n, 0);

        int rank = 0;
        for (int count = 0; count < n; ++count) {
            for (int x = groups[count]; x != 0; x &= x - 1) {
                int i = __builtin_ctz(x);
                bit[i] = 1 << rank;
                weight[rank] = score[i];
                for (int y = req[i]; y != 0; y &= y - 1) {
                    deps[rank] |= bit[__builtin_ctz(y)];
                }
                ++rank;
            }
        }

        vector<int> dp(1 << n, 0);
        int required[33] = {0};
        const int all = (1 << n) - 1;

        for (int visited = 0, last = 0; visited != all;) {
            int i = __builtin_ctz(~visited);
            int higher = last & (visited + 1);
            int idx = higher ? __builtin_ctz(higher) : 32;
            required[i] = deps[i] | required[idx];
            last = higher | (1 << i);
            visited = last | required[i];

            int best = 0;
            int pos = __builtin_popcount(visited);
            for (int x = last; x != 0; x &= x - 1) {
                int j = __builtin_ctz(x);
                int previous = visited ^ (1 << j);
                best = max(best, dp[previous] + weight[j] * pos);
            }
            dp[visited] = best;
        }

        return dp[all];
    }
};
