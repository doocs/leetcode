class Solution {
    private static final int MOD = 1_000_000_007;
    private final int[][] c = new int[405][12];

    private void initComb() {
        for (int i = 0; i <= 400; i++) {
            c[i][0] = 1;
            for (int j = 1; j <= Math.min(i, 11); j++) {
                c[i][j] = (c[i - 1][j - 1] + c[i - 1][j]) % MOD;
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

    private int countValidUpTo(int[] digits, int b) {
        int m = digits.length;
        long ans = 0;

        for (int length = 1; length < m; length++) {
            for (int d = 1; d < b; d++) {
                int rem = length - 1;
                int k = b - d;
                ans = (ans + c[rem + k - 1][k - 1]) % MOD;
            }
        }

        for (int i = 0; i < m; i++) {
            int low = (i == 0) ? 1 : digits[i - 1];
            int high = digits[i] - 1;
            for (int d = low; d <= high; d++) {
                int rem = m - 1 - i;
                int k = b - d;
                ans = (ans + c[rem + k - 1][k - 1]) % MOD;
            }
            if (i > 0 && digits[i] < digits[i - 1]) {
                break;
            }
            if (i == m - 1) {
                ans = (ans + 1) % MOD;
            }
        }

        return (int) ans;
    }

    private boolean isValid(int[] digits) {
        for (int i = 1; i < digits.length; i++) {
            if (digits[i] < digits[i - 1]) return false;
        }
        return true;
    }

    public int countNumbers(String l, String r, int b) {
        initComb();

        int[] dl = toBaseB(l, b);
        int[] dr = toBaseB(r, b);

        int right = countValidUpTo(dr, b);
        int left = countValidUpTo(dl, b);
        int validLeft = isValid(dl) ? 1 : 0;

        return (int) (((long) right - left + validLeft + MOD) % MOD);
    }
}