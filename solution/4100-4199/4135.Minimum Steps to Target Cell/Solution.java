class Solution {
    public int minStepsToTarget(int[][] grid, int[] target) {
        int[] dirs = {-1, 0, 1, 0, -1};
        int m = grid.length, n = grid[0].length;
        boolean[][] vis = new boolean[m][n];
        List<int[]> q = new ArrayList<>();

        for (int i = 0; i < m; i++) {
            for (int j = 0; j < n; j++) {
                int x = grid[i][j];
                boolean a = i == 0 && (x >> 0 & 1) == 1;
                boolean b = i == m - 1 && (x >> 2 & 1) == 1;
                boolean c = j == 0 && (x >> 3 & 1) == 1;
                boolean d = j == n - 1 && (x >> 1 & 1) == 1;
                if (a || b || c || d) {
                    vis[i][j] = true;
                    q.add(new int[] {i, j});
                }
            }
        }

        int ans = 1;
        while (!q.isEmpty()) {
            List<int[]> nq = new ArrayList<>();
            for (int[] p : q) {
                int i = p[0], j = p[1];
                if (i == target[0] && j == target[1]) {
                    return ans;
                }
                for (int k = 0; k < 4; k++) {
                    if ((grid[i][j] >> k & 1) == 1) {
                        int x = i + dirs[k], y = j + dirs[k + 1];
                        if (x >= 0 && x < m && y >= 0 && y < n && !vis[x][y]) {
                            vis[x][y] = true;
                            nq.add(new int[] {x, y});
                        }
                    }
                }
            }
            q = nq;
            ans++;
        }
        return -1;
    }
}