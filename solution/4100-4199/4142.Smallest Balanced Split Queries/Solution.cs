public class Solution {
    public int[] BalancedSplits(string s, string[] queries) {
        int n = s.Length;
        int[] first = new int[26];
        int[] last = new int[26];
        Array.Fill(first, -1);
        Array.Fill(last, -1);

        for (int i = 0; i < n; ++i) {
            int c = s[i] - 'a';
            if (first[c] == -1) {
                first[c] = i;
            }
            last[c] = i;
        }

        int[,] memo = new int[26, 26];
        for (int i = 0; i < 26; ++i) {
            for (int j = 0; j < 26; ++j) {
                memo[i, j] = -2;
            }
        }

        int[] curFirst = new int[26];
        int[] curLast = new int[26];
        int qLen = queries.Length;
        int[] ans = new int[qLen];

        for (int k = 0; k < qLen; ++k) {
            int c = queries[k][0] - 'a';
            int d = queries[k][1] - 'a';

            if (memo[c, d] != -2) {
                ans[k] = memo[c, d];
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
                memo[c, d] = 0;
                ans[k] = 0;
                continue;
            }

            int d0 = 0;
            for (int j = 0; j < m; ++j) {
                if (curFirst[j] <= 0) {
                    ++d0;
                }
                if (curLast[j] > 0) {
                    --d0;
                }
            }

            if (d0 > 0) {
                memo[c, d] = -1;
                ans[k] = -1;
                continue;
            }
            if (d0 == 0) {
                memo[c, d] = 0;
                ans[k] = 0;
                continue;
            }

            int dEnd = 0;
            int end = n - 2;
            for (int j = 0; j < m; ++j) {
                if (curFirst[j] <= end) {
                    ++dEnd;
                }
                if (curLast[j] > end) {
                    --dEnd;
                }
            }

            if (dEnd < 0) {
                memo[c, d] = -1;
                ans[k] = -1;
                continue;
            }

            int lo = 1, hi = end;
            while (lo < hi) {
                int mid = (lo + hi) >> 1;
                int diff = 0;
                for (int j = 0; j < m; ++j) {
                    if (curFirst[j] <= mid) {
                        ++diff;
                    }
                    if (curLast[j] > mid) {
                        --diff;
                    }
                }
                if (diff >= 0) {
                    hi = mid;
                } else {
                    lo = mid + 1;
                }
            }

            int finalDiff = 0;
            for (int j = 0; j < m; ++j) {
                if (curFirst[j] <= lo) {
                    ++finalDiff;
                }
                if (curLast[j] > lo) {
                    --finalDiff;
                }
            }

            memo[c, d] = finalDiff == 0 ? lo : -1;
            ans[k] = memo[c, d];
        }

        return ans;
    }
}
