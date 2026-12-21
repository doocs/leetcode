static const auto fast_io = []() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    return 0;
}();

class Solution {
public:
    long long minimumCost(vector<int>& nums, vector<int>& cost, int k) {
        int n = nums.size();
        vector<long long> prefN(n + 1, 0), prefC(n + 1, 0);
        for (int i = 0; i < n; ++i) {
            prefN[i + 1] = prefN[i] + nums[i];
            prefC[i + 1] = prefC[i] + cost[i];
        }

        vector<long long> dp(n + 1, 0);
        vector<int> q(n + 1);
        int head = 0, tail = 0;

        auto eval = [&](int i, long long x) {
            return dp[i] - prefC[i] * x;
        };

        auto is_redundant = [&](int l1, int l2, int l3) {
            __int128_t lhs = (__int128_t) (dp[l3] - dp[l2]) * (prefC[l2] - prefC[l1]);
            __int128_t rhs = (__int128_t) (dp[l2] - dp[l1]) * (prefC[l3] - prefC[l2]);
            return lhs <= rhs;
        };

        q[tail++] = 0;

        for (int j = 1; j <= n; ++j) {
            long long x = prefN[j] + k;

            while (head + 1 < tail && eval(q[head], x) >= eval(q[head + 1], x)) {
                head++;
            }

            int best = q[head];
            dp[j] = prefN[j] * prefC[j] + (long long) k * prefC[n] + eval(best, x);

            while (tail - head >= 2 && is_redundant(q[tail - 2], q[tail - 1], j)) {
                tail--;
            }
            q[tail++] = j;
        }

        return dp[n];
    }
};