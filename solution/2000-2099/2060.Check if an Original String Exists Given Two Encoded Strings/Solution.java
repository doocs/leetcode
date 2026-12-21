class Solution {
    private boolean[][][] visited;
    private int n, m;
    private String s1, s2;

    private boolean dfs(int i, int j, int diff) {
        if (i == n && j == m) return diff == 0;
        if (visited[i][j][diff + 1000]) return false;
        visited[i][j][diff + 1000] = true;

        if (diff > 0) {
            if (j < m && Character.isDigit(s2.charAt(j))) {
                int val = 0;
                for (int k = j; k < Math.min(m, j + 3) && Character.isDigit(s2.charAt(k)); ++k) {
                    val = val * 10 + (s2.charAt(k) - '0');
                    if (dfs(i, k + 1, diff - val)) return true;
                }
            } else if (j < m && !Character.isDigit(s2.charAt(j))) {
                if (dfs(i, j + 1, diff - 1)) return true;
            }
            return false;
        }

        if (diff < 0) {
            if (i < n && Character.isDigit(s1.charAt(i))) {
                int val = 0;
                for (int k = i; k < Math.min(n, i + 3) && Character.isDigit(s1.charAt(k)); ++k) {
                    val = val * 10 + (s1.charAt(k) - '0');
                    if (dfs(k + 1, j, diff + val)) return true;
                }
            } else if (i < n && !Character.isDigit(s1.charAt(i))) {
                if (dfs(i + 1, j, diff + 1)) return true;
            }
            return false;
        }

        if (i < n && Character.isDigit(s1.charAt(i))) {
            int val = 0;
            for (int k = i; k < Math.min(n, i + 3) && Character.isDigit(s1.charAt(k)); ++k) {
                val = val * 10 + (s1.charAt(k) - '0');
                if (dfs(k + 1, j, diff + val)) return true;
            }
        }
        if (j < m && Character.isDigit(s2.charAt(j))) {
            int val = 0;
            for (int k = j; k < Math.min(m, j + 3) && Character.isDigit(s2.charAt(k)); ++k) {
                val = val * 10 + (s2.charAt(k) - '0');
                if (dfs(i, k + 1, diff - val)) return true;
            }
        }
        if (i < n && j < m && !Character.isDigit(s1.charAt(i)) && !Character.isDigit(s2.charAt(j))
            && s1.charAt(i) == s2.charAt(j)) {
            if (dfs(i + 1, j + 1, 0)) return true;
        }

        return false;
    }

    public boolean possiblyEquals(String s1, String s2) {
        this.s1 = s1;
        this.s2 = s2;
        this.n = s1.length();
        this.m = s2.length();
        this.visited = new boolean[n + 1][m + 1][2001];
        return dfs(0, 0, 0);
    }
}