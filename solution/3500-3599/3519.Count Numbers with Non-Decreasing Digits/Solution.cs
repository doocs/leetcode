public class Solution {
    private const int MOD = 1_000_000_007;
    private readonly int[,] C = new int[405, 12];

    private void InitComb() {
        for (int i = 0; i <= 400; i++) {
            C[i, 0] = 1;
            for (int j = 1; j <= Math.Min(i, 11); j++) {
                C[i, j] = (C[i - 1, j - 1] + C[i - 1, j]) % MOD;
            }
        }
    }

    private int[] ToBaseB(string s, int b) {
        int n = s.Length;
        int[] num = new int[n];
        for (int i = 0; i < n; i++) num[i] = s[i] - '0';

        List<int> res = new List<int>();
        int start = 0;

        while (start < n) {
            int rem = 0;
            for (int i = start; i < n; i++) {
                int cur = rem * 10 + num[i];
                num[i] = cur / b;
                rem = cur % b;
            }
            res.Add(rem);
            while (start < n && num[start] == 0) start++;
        }

        res.Reverse();
        return res.ToArray();
    }

    private int CountValidUpTo(int[] X, int b) {
        int m = X.Length;
        long ans = 0;

        for (int L = 1; L < m; L++) {
            for (int d = 1; d < b; d++) {
                int rem = L - 1;
                int k = b - d;
                ans = (ans + C[rem + k - 1, k - 1]) % MOD;
            }
        }

        for (int i = 0; i < m; i++) {
            int low = (i == 0) ? 1 : X[i - 1];
            int high = X[i] - 1;
            for (int d = low; d <= high; d++) {
                int rem = m - 1 - i;
                int k = b - d;
                ans = (ans + C[rem + k - 1, k - 1]) % MOD;
            }
            if (i > 0 && X[i] < X[i - 1]) {
                break;
            }
            if (i == m - 1) {
                ans = (ans + 1) % MOD;
            }
        }

        return (int)ans;
    }

    private bool IsValid(int[] X) {
        for (int i = 1; i < X.Length; i++) {
            if (X[i] < X[i - 1]) return false;
        }
        return true;
    }

    public int CountNumbers(string l, string r, int b) {
        InitComb();

        int[] dl = ToBaseB(l, b);
        int[] dr = ToBaseB(r, b);

        int right = CountValidUpTo(dr, b);
        int left = CountValidUpTo(dl, b);
        int validL = IsValid(dl) ? 1 : 0;

        return (int)(((long)right - left + validL + MOD) % MOD);
    }
}