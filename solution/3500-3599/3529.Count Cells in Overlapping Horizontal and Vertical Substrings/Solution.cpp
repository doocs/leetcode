class Solution {
public:
    int countCells(vector<vector<char>>& grid, string pattern) {
        int m = grid.size(), n = grid[0].size();
        int L = pattern.size();
        int mn = m * n;
        if (L > mn) return 0;

        // 1. Compute KMP pi array for pattern
        vector<int> pi(L, 0);
        for (int i = 1, j = 0; i < L; ++i) {
            while (j > 0 && pattern[i] != pattern[j]) j = pi[j - 1];
            if (pattern[i] == pattern[j]) ++j;
            pi[i] = j;
        }

        // 2. Horizontal KMP stream
        vector<uint8_t> horiz(mn, 0);
        int j = 0;
        for (int r = 0; r < m; ++r) {
            int r_offset = r * n;
            for (int c = 0; c < n; ++c) {
                char ch = grid[r][c];
                while (j > 0 && ch != pattern[j]) j = pi[j - 1];
                if (ch == pattern[j]) ++j;
                if (j == L) {
                    horiz[r_offset + c] = 1;
                    j = pi[j - 1];
                }
            }
        }

        // Horizontal backward coverage sweep
        int rem = 0;
        for (int i = mn - 1; i >= 0; --i) {
            if (horiz[i]) rem = max(rem, L);
            horiz[i] = (rem > 0);
            if (rem > 0) --rem;
        }

        // 3. Vertical KMP stream
        vector<uint8_t> vert(mn, 0);
        j = 0;
        for (int c = 0; c < n; ++c) {
            int c_offset = c * m;
            for (int r = 0; r < m; ++r) {
                char ch = grid[r][c];
                while (j > 0 && ch != pattern[j]) j = pi[j - 1];
                if (ch == pattern[j]) ++j;
                if (j == L) {
                    vert[c_offset + r] = 1;
                    j = pi[j - 1];
                }
            }
        }

        // Vertical backward coverage sweep and intersection check
        int ans = 0;
        rem = 0;
        for (int i = mn - 1; i >= 0; --i) {
            if (vert[i]) rem = max(rem, L);
            if (rem > 0) {
                int c = i / m;
                int r = i % m;
                if (horiz[r * n + c]) {
                    ans++;
                }
                --rem;
            }
        }

        return ans;
    }
};