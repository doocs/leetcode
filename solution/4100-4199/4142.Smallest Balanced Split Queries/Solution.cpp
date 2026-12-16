class Solution {
public:
    vector<int> balancedSplits(string s, vector<string>& queries) {
        int n = s.length();
        int first[26], last[26];
        memset(first, -1, sizeof(first));
        memset(last, -1, sizeof(last));

        for (int i = 0; i < n; ++i) {
            int c = s[i] - 'a';
            if (first[c] == -1) {
                first[c] = i;
            }
            last[c] = i;
        }

        int memo[26][26];
        for (int i = 0; i < 26; ++i) {
            for (int j = 0; j < 26; ++j) {
                memo[i][j] = -2;
            }
        }

        int curFirst[26], curLast[26];
        int qLen = queries.size();
        vector<int> ans(qLen);

        for (int k = 0; k < qLen; ++k) {
            int c = queries[k][0] - 'a';
            int d = queries[k][1] - 'a';

            if (memo[c][d] != -2) {
                ans[k] = memo[c][d];
                continue;
            }

            int m = 0;
            for (int x = c; x <= d; ++x) {
                if (first[x] != -1) {
                    curFirst[m] = first[x];
                    curLast[m] = last[x];
                    ++m;
                }
            }

            if (m == 0) {
                memo[c][d] = 0;
                ans[k] = 0;
                continue;
            }

            auto evalDiff = [&](int idx) -> int {
                int diff = 0;
                for (int j = 0; j < m; ++j) {
                    if (curFirst[j] <= idx) {
                        ++diff;
                    }
                    if (curLast[j] > idx) {
                        --diff;
                    }
                }
                return diff;
            };

            int d0 = evalDiff(0);
            if (d0 > 0) {
                memo[c][d] = -1;
                ans[k] = -1;
                continue;
            }
            if (d0 == 0) {
                memo[c][d] = 0;
                ans[k] = 0;
                continue;
            }

            int dEnd = evalDiff(n - 2);
            if (dEnd < 0) {
                memo[c][d] = -1;
                ans[k] = -1;
                continue;
            }

            int lo = 1, hi = n - 2;
            while (lo < hi) {
                int mid = lo + (hi - lo) / 2;
                if (evalDiff(mid) >= 0) {
                    hi = mid;
                } else {
                    lo = mid + 1;
                }
            }

            memo[c][d] = evalDiff(lo) == 0 ? lo : -1;
            ans[k] = memo[c][d];
        }

        return ans;
    }
};
