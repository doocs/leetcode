class Solution {
public:
    int longestMirrorSubsequence(vector<int>& nums) {
        int n = nums.size();
        int mn = nums[0], mx = nums[0];
        for (int x : nums) {
            mn = min(mn, x);
            mx = max(mx, x);
        }

        int v = mx - mn;
        int m = n / 2 * v;
        int w = m * 2 + 1;
        const int INF = 1e9;

        vector<vector<int>> prev(n, vector<int>(w, -INF));
        for (int i = 0; i < n; i++) {
            prev[i][m] = 1;
        }

        vector<vector<int>> prev2;

        for (int len = 2; len <= n; len++) {
            int sz = n - len + 1;
            vector<vector<int>> cur(sz, vector<int>(w, -INF));

            int bound = len / 2 * v;
            int lo = m - bound;
            int hi = m + bound;

            for (int i = 0; i < sz; i++) {
                int j = i + len - 1;
                int delta = nums[i] - nums[j];

                cur[i][delta + m] = 2;

                for (int k = lo; k <= hi; k++) {
                    cur[i][k] = max({cur[i][k],
                        prev[i][k],
                        prev[i + 1][k]});

                    if (len >= 3) {
                        int kk = k - delta;
                        if (kk >= 0 && kk < w) {
                            cur[i][k] = max(
                                cur[i][k],
                                prev2[i + 1][kk] + 2);
                        }
                    }
                }
            }

            prev2 = move(prev);
            prev = move(cur);
        }

        return prev[0][m];
    }
};
