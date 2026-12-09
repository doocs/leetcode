public class Solution {
    public IList<int> MaxActiveSectionsAfterTrade(string s, int[][] queries) {
        if (s.Length == 1) {
            if (s[0] == '1') return [1];
            else return [0];
        }
        int sqrtn = (int)Math.Sqrt(s.Length);
        int[,] sparse = new int[(int)Math.Ceiling((double)s.Length/sqrtn)+1, s.Length];
        (int, int, int)[] dp = new (int, int, int)[s.Length];

        int maxTot = 0;
        int ret = 0;
        (int start, int prev, int next) = (0, 0, 0);
        int state = 0;
        for (int i=0; i<s.Length; i++) {
            char c = s[i];
            if (c == '0' && state == 0) {
                prev++;
            } else if (c == '1' && (state == 0 || state == 1) && prev != 0) {
                state = 1;
                ret++;
                dp[i] = (0, 0, 0);
            } else if (c == '0' && (state == 1 || state == 2)) {
                next++;
                state = 2;
            } else if (c == '1' && state == 2) {
                if (prev + next > maxTot) {
                    maxTot = prev + next;
                }
                state = 1;
                ret++;
                dp[i] = (0, 0, 0);
                dp[start] = (prev+next, i-next, i-1);
                while (s[start+1] == '0') {
                    start++;
                    dp[start] = (dp[start-1].Item1-1, i-next, i-1);
                }
                start = i-next;
                prev = next;
                next = 0;
            } else {
                ret++;
                dp[i] = (0, 0, 0);
                start++;
            }
            if (next == 0)
                sparse[0, i] = maxTot;
            else
                sparse[0, i] = Math.Max(maxTot, prev+next);
        }
        if (s[^1] == '0' && next != 0) {
            dp[start] = (prev+next, s.Length-next, s.Length-1);
            while (start+1 < s.Length && s[start+1] == '0') {
                start++;
                dp[start] = (dp[start-1].Item1-1, s.Length-next, s.Length-1);
            }
        }

        for (int j=1; j<sparse.GetLength(0); j++) {
            maxTot = 0;
            prev = 0;
            next = 0;
            state = 0;
            for (int i=j*sqrtn; i<s.Length; i++) {
                char c = s[i];
                if (c == '0' && state == 0) {
                    prev++;
                } else if (c == '1' && (state == 0 || state == 1) && prev != 0) {
                    state = 1;
                } else if (c == '0' && (state == 1 || state == 2)) {
                    next++;
                    state = 2;
                } else if (c == '1' && state == 2) {
                    if (prev + next > maxTot) {
                        maxTot = prev + next;
                    }
                    state = 1;
                    prev = next;
                    next = 0;
                }
                if (next == 0)
                    sparse[j, i] = maxTot;
                else
                    sparse[j, i] = Math.Max(maxTot, prev+next);
            }
        }

        int[] ans = new int[queries.Length];
        for (int i=0; i<queries.Length; i++) {
            int[] query = queries[i];
            start = query[0];
            if (start == query[1]) {
                ans[i] = ret;
                continue;
            }
            maxTot = 0;
            int end = 0;
            int mid = 0;
            while (start % sqrtn != 0 && start <= query[1]) {
                (int tot, int m, int e) = dp[start];
                if (tot > maxTot && m <= query[1]) {
                    if (e > query[1]) {
                        if (tot - (e - query[1]) > maxTot) {
                            maxTot = tot - (e - query[1]);
                            end = e;
                            mid = m;
                        }
                    } else {
                        maxTot = tot;
                        end = e;
                        mid = m;
                    }
                }
                start++;
            }

            ans[i] = maxTot;
            if (start % sqrtn == 0) {
                ans[i] = Math.Max(ans[i], sparse[start/sqrtn, query[1]]);
            }

            ans[i] += ret;
        }



        return ans;
    }
}