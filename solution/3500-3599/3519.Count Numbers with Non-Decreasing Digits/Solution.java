class Solution {
    private static final int MOD = 1_000_000_007;
    private final int[][] C = new int[405][12];

    private void initComb() {
        for (int i = 0; i <= 400; i++) {
            C[i][0] = 1;
            for (int j = 1; j <= Math.min(i, 11); j++) {
                C[i][j] = (C[i - 1][j - 1] + C[i - 1][j]) % MOD;
            }
        }
    }

    private int[] toBaseB(String s, int b) {
        int n = s.length();
        int[] num = new int[n];
        for (int i = 0; i < n; i++) num[i] = s.charAt(i) - '0';

        int[] temp = new int[400];
        int size = 0;
        int start = 0;

        while (start < n) {
            int rem = 0;
            for (int i = start; i < n; i++) {
                int cur = rem * 10 + num[i];
                num[i] = cur / b;
                rem = cur % b;
            }
            temp[size++] = rem;
            while (start < n && num[start] == 0) start++;
        }

        int[] res = new int[size];
        for (int i = 0; i < size; i++) {
            res[i] = temp[size - 1 - i];
        }
        return res;
    }

    private int countValidUpTo(int[] X, int b) {
        int m = X.length;
        long ans = 0;

        for (int L = 1; L < m; L++) {
            for (int d = 1; d < b; d++) {
                int rem = L - 1;
                int k = b - d;
                ans = (ans + C[rem + k - 1][k - 1]) % MOD;
            }
        }

        for (int i = 0; i < m; i++) {
            int low = (i == 0) ? 1 : X[i - 1];
            int high = X[i] - 1;
            for (int d = low; d <= high; d++) {
                int rem = m - 1 - i;
                int k = b - d;
                ans = (ans + C[rem + k - 1][k - 1]) % MOD;
            }
            if (i > 0 && X[i] < X[i - 1]) {
                break;
            }
            if (i == m - 1) {
                ans = (ans + 1) % MOD;
            }
        }

        return (int) ans;
    }

    private boolean isValid(int[] X) {
        for (int i = 1; i < X.length; i++) {
            if (X[i] < X[i - 1]) return false;
        }
        return true;
    }

    public int countNumbers(String l, String r, int b) {
        initComb();

        int[] dl = toBaseB(l, b);
        int[] dr = toBaseB(r, b);

        int right = countValidUpTo(dr, b);
        int left = countValidUpTo(dl, b);
        int validL = isValid(dl) ? 1 : 0;

        return (int) (((long) right - left + validL + MOD) % MOD);
    }
}