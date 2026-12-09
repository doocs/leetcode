public class Solution {
    public IList<int> MaxActiveSectionsAfterTrade(string s, int[][] queries) {
        int n = s.Length;
        int active = 0;
        for (int i = 0; i < n; i++) {
            if (s[i] == '1') {
                active++;
            }
        }
        if (s.IndexOf('0') < 0) {
            int[] all = new int[queries.Length];
            for (int i = 0; i < all.Length; i++) {
                all[i] = active;
            }
            return all;
        }

        List<int[]> zeros = new List<int[]>();
        int[] idx = new int[n];
        for (int i = 0; i < n; i++) {
            if (s[i] == '0') {
                if (i > 0 && s[i - 1] == '0') {
                    zeros[zeros.Count - 1][1]++;
                } else {
                    zeros.Add(new int[] { i, 1 });
                }
            }
            idx[i] = zeros.Count - 1;
        }

        int m = zeros.Count - 1;
        int K = 0;
        for (int x = m; x > 0; x >>= 1) {
            K++;
        }
        int rows = Math.Max(K, 1);
        int cols = Math.Max(m, 0);
        int[][] st = new int[rows][];
        for (int k = 0; k < rows; k++) {
            st[k] = new int[cols];
        }
        for (int i = 0; i < m; i++) {
            st[0][i] = zeros[i][1] + zeros[i + 1][1];
        }
        for (int k = 1; k < K; k++) {
            for (int i = 0; i + (1 << k) <= m; i++) {
                st[k][i] = Math.Max(st[k - 1][i], st[k - 1][i + (1 << (k - 1))]);
            }
        }

        int Query(int l, int r) {
            if (l > r || m <= 0) {
                return 0;
            }
            int k = 0;
            for (int x = r - l + 1; x > 1; x >>= 1) {
                k++;
            }
            return Math.Max(st[k][l], st[k][r - (1 << k) + 1]);
        }

        int[] ans = new int[queries.Length];
        for (int qi = 0; qi < queries.Length; qi++) {
            int L = queries[qi][0], R = queries[qi][1];
            int iL = idx[L], iR = idx[R];
            int cntL = -1, cntR = -1;
            if (iL >= 0) {
                cntL = zeros[iL][1] - (L - zeros[iL][0]);
            }
            if (iR >= 0) {
                cntR = R - zeros[iR][0] + 1;
            }
            int start = iL + 1;
            int end = iR;
            if (s[R] == '0') {
                end--;
            }
            int best = active;
            if (start < end) {
                best = Math.Max(best, active + Query(start, end - 1));
            }
            if (s[L] == '0' && s[R] == '0' && iL + 1 == iR) {
                best = Math.Max(best, active + cntL + cntR);
            }
            int add = s[R] == '1' ? 1 : 0;
            if (s[L] == '0' && iL + 1 < iR + add) {
                best = Math.Max(best, active + cntL + zeros[iL + 1][1]);
            }
            if (s[R] == '0' && iL < iR - 1) {
                best = Math.Max(best, active + cntR + zeros[iR - 1][1]);
            }
            ans[qi] = best;
        }
        return ans;
    }
}
