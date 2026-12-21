static const auto fast_io = []() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    return 0;
}();

class Solution {
    bool visited[41][41][2001];
    int n, m;
    string s1, s2;

    bool dfs(int i, int j, int diff) {
        if (i == n && j == m) return diff == 0;
        if (visited[i][j][diff + 1000]) return false;
        visited[i][j][diff + 1000] = true;

        if (diff > 0) {
            if (j < m && isdigit(s2[j])) {
                int val = 0;
                for (int k = j; k < min(m, j + 3) && isdigit(s2[k]); ++k) {
                    val = val * 10 + (s2[k] - '0');
                    if (dfs(i, k + 1, diff - val)) return true;
                }
            } else if (j < m && !isdigit(s2[j])) {
                if (dfs(i, j + 1, diff - 1)) return true;
            }
            return false;
        }

        if (diff < 0) {
            if (i < n && isdigit(s1[i])) {
                int val = 0;
                for (int k = i; k < min(n, i + 3) && isdigit(s1[k]); ++k) {
                    val = val * 10 + (s1[k] - '0');
                    if (dfs(k + 1, j, diff + val)) return true;
                }
            } else if (i < n && !isdigit(s1[i])) {
                if (dfs(i + 1, j, diff + 1)) return true;
            }
            return false;
        }

        if (i < n && isdigit(s1[i])) {
            int val = 0;
            for (int k = i; k < min(n, i + 3) && isdigit(s1[k]); ++k) {
                val = val * 10 + (s1[k] - '0');
                if (dfs(k + 1, j, diff + val)) return true;
            }
        }
        if (j < m && isdigit(s2[j])) {
            int val = 0;
            for (int k = j; k < min(m, j + 3) && isdigit(s2[k]); ++k) {
                val = val * 10 + (s2[k] - '0');
                if (dfs(i, k + 1, diff - val)) return true;
            }
        }
        if (i < n && j < m && !isdigit(s1[i]) && !isdigit(s2[j]) && s1[i] == s2[j]) {
            if (dfs(i + 1, j + 1, 0)) return true;
        }

        return false;
    }

public:
    bool possiblyEquals(string s1, string s2) {
        this->s1 = s1;
        this->s2 = s2;
        this->n = s1.size();
        this->m = s2.size();
        memset(visited, 0, sizeof(visited));
        return dfs(0, 0, 0);
    }
};