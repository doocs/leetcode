class Solution {
    public int[][] findFarmland(int[][] land) {
        int m = land.length;
        int n = land[0].length;
        List<int[]> ans = new ArrayList<>();
        for (int i = 0; i < m; ++i) {
            for (int j = 0; j < n; ++j) {
                if (land[i][j] == 0) {
                    continue;
                }
                int y = j;
                while (y + 1 < n && land[i][y + 1] == 1) {
                    ++y;
                }
                if (i == 0 || land[i - 1][j] == 0) {
                    int x = i;
                    while (x + 1 < m && land[x + 1][j] == 1) {
                        ++x;
                    }
                    ans.add(new int[] {i, j, x, y});
                }
                j = y;
            }
        }
        return ans.toArray(new int[ans.size()][4]);
    }
}
