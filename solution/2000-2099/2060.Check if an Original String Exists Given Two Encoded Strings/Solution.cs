public class Solution {
    private bool[,,] visited;
    private int n, m;
    private string s1, s2;

    private bool Dfs(int i, int j, int diff) {
        if (i == n && j == m) return diff == 0;
        if (visited[i, j, diff + 1000]) return false;
        visited[i, j, diff + 1000] = true;

        if (diff > 0) {
            if (j < m && char.IsDigit(s2[j])) {
                int val = 0;
                for (int k = j; k < Math.Min(m, j + 3) && char.IsDigit(s2[k]); ++k) {
                    val = val * 10 + (s2[k] - '0');
                    if (Dfs(i, k + 1, diff - val)) return true;
                }
            } else if (j < m && !char.IsDigit(s2[j])) {
                if (Dfs(i, j + 1, diff - 1)) return true;
            }
            return false;
        }

        if (diff < 0) {
            if (i < n && char.IsDigit(s1[i])) {
                int val = 0;
                for (int k = i; k < Math.Min(n, i + 3) && char.IsDigit(s1[k]); ++k) {
                    val = val * 10 + (s1[k] - '0');
                    if (Dfs(k + 1, j, diff + val)) return true;
                }
            } else if (i < n && !char.IsDigit(s1[i])) {
                if (Dfs(i + 1, j, diff + 1)) return true;
            }
            return false;
        }

        if (i < n && char.IsDigit(s1[i])) {
            int val = 0;
            for (int k = i; k < Math.Min(n, i + 3) && char.IsDigit(s1[k]); ++k) {
                val = val * 10 + (s1[k] - '0');
                if (Dfs(k + 1, j, diff + val)) return true;
            }
        }
        if (j < m && char.IsDigit(s2[j])) {
            int val = 0;
            for (int k = j; k < Math.Min(m, j + 3) && char.IsDigit(s2[k]); ++k) {
                val = val * 10 + (s2[k] - '0');
                if (Dfs(i, k + 1, diff - val)) return true;
            }
        }
        if (i < n && j < m && !char.IsDigit(s1[i]) && !char.IsDigit(s2[j]) && s1[i] == s2[j]) {
            if (Dfs(i + 1, j + 1, 0)) return true;
        }

        return false;
    }

    public bool PossiblyEquals(string s1, string s2) {
        this.s1 = s1;
        this.s2 = s2;
        this.n = s1.Length;
        this.m = s2.Length;
        this.visited = new bool[n + 1, m + 1, 2001];
        return Dfs(0, 0, 0);
    }
}