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

        vector<uint32_t> req(n, 0);
        for (const auto& e : edges) {
            req[e[1]] |= (1U << e[0]);
        }
        for (int k = 0; k < n; ++k) {
            for (int i = 0; i < n; ++i) {
                if ((req[i] >> k) & 1) {
                    req[i] |= req[k];
                }
            }
        }

        vector<uint32_t> groups(n, 0);
        for (int i = 0; i < n; ++i) {
            groups[std::popcount(req[i])] |= (1U << i);
        }

        vector<int> weight(n);
        vector<uint32_t> deps(n, 0);
        vector<uint32_t> bit(n, 0);

        int rank = 0;
        for (int count = 0; count < n; ++count) {
            for (uint32_t x = groups[count]; x; x &= x - 1) {
                int i = std::countr_zero(x);
                bit[i] = (1U << rank);
                weight[rank] = score[i];
                for (uint32_t y = req[i]; y; y &= y - 1) {
                    deps[rank] |= bit[std::countr_zero(y)];
                }
                ++rank;
            }
        }

        vector<int> dp(1U << n, 0);
        uint32_t required[33] = {0};
        const uint32_t all = (1U << n) - 1;

        for (uint32_t visited = 0, last = 0; visited != all;) {
            uint32_t i = std::countr_one(visited);
            uint32_t higher = last & (visited + 1);
            required[i] = deps[i] | required[std::countr_zero(higher)];
            last = higher | (1U << i);
            visited = last | required[i];

            int best = 0;
            int pos = std::popcount(visited);
            for (uint32_t x = last; x; x &= x - 1) {
                uint32_t j = std::countr_zero(x);
                uint32_t previous = visited ^ (1U << j);
                best = max(best, dp[previous] + weight[j] * pos);
            }
            dp[visited] = best;
        }

        return dp[all];
    }
};