class Solution {
public:
    long long maxScore(vector<vector<int>>& events, vector<vector<int>>& transitionCost, vector<int>& decay) {
        int n = events.size();
        long long inf = LLONG_MAX / 2;
        vector f(n, vector(3, vector<long long>(n + 1, -inf)));
        for (int cur = 0; cur < 3; cur++) {
            f[0][cur][1] = events[0][cur];
        }
        for (int i = 1; i < n; i++) {
            for (int cur = 0; cur < 3; cur++) {
                for (int prev = 0; prev < 3; prev++) {
                    if (cur != prev) {
                        auto best = ranges::max(f[i - 1][prev]);
                        auto score = (long long) events[i][cur] - transitionCost[prev][cur];
                        f[i][cur][1] = max(f[i][cur][1], best + score);
                    } else {
                        for (int k = 1; k <= i; k++) {
                            auto score = (long long) events[i][cur] - (long long) decay[cur] * k;
                            f[i][cur][k + 1] = max(f[i][cur][k + 1], f[i - 1][cur][k] + score);
                        }
                    }
                }
            }
        }
        auto ans = -inf;
        for (int cur = 0; cur < 3; cur++) {
            ans = max(ans, ranges::max(f[n - 1][cur]));
        }
        return ans;
    }
};