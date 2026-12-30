class Solution {
    public int countCells(char[][] grid, String pattern) {
        int m = grid.length, n = grid[0].length;
        int L = pattern.length();
        int mn = m * n;
        if (L > mn) return 0;

        // 1. Compute KMP pi array for pattern
        int[] pi = new int[L];
        for (int i = 1, j = 0; i < L; ++i) {
            while (j > 0 && pattern.charAt(i) != pattern.charAt(j)) {
                j = pi[j - 1];
            }
            if (pattern.charAt(i) == pattern.charAt(j)) {
                ++j;
            }
            pi[i] = j;
        }

        // 2. Horizontal KMP stream
        byte[] horiz = new byte[mn];
        int j = 0;
        for (int r = 0; r < m; ++r) {
            int rOffset = r * n;
            for (int c = 0; c < n; ++c) {
                char ch = grid[r][c];
                while (j > 0 && ch != pattern.charAt(j)) {
                    j = pi[j - 1];
                }
                if (ch == pattern.charAt(j)) {
                    ++j;
                }
                if (j == L) {
                    horiz[rOffset + c] = 1;
                    j = pi[j - 1];
                }
            }
        }

        // Horizontal backward coverage sweep
        int rem = 0;
        for (int i = mn - 1; i >= 0; --i) {
            if (horiz[i] == 1) rem = Math.max(rem, L);
            horiz[i] = (byte) (rem > 0 ? 1 : 0);
            if (rem > 0) --rem;
        }

        // 3. Vertical KMP stream
        byte[] vert = new byte[mn];
        j = 0;
        for (int c = 0; c < n; ++c) {
            int cOffset = c * m;
            for (int r = 0; r < m; ++r) {
                char ch = grid[r][c];
                while (j > 0 && ch != pattern.charAt(j)) {
                    j = pi[j - 1];
                }
                if (ch == pattern.charAt(j)) {
                    ++j;
                }
                if (j == L) {
                    vert[cOffset + r] = 1;
                    j = pi[j - 1];
                }
            }
        }

        // Vertical backward coverage sweep and intersection check
        int ans = 0;
        rem = 0;
        for (int i = mn - 1; i >= 0; --i) {
            if (vert[i] == 1) rem = Math.max(rem, L);
            if (rem > 0) {
                int c = i / m;
                int r = i % m;
                if (horiz[r * n + c] == 1) {
                    ans++;
                }
                --rem;
            }
        }

        return ans;
    }
}
