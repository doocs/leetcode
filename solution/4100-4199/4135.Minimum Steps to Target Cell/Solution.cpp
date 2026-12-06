class Solution {
public:
    int minStepsToTarget(vector<vector<int>>& grid, vector<int>& target) {
        int dirs[5] = {-1, 0, 1, 0, -1};
        int m = grid.size(), n = grid[0].size();
        vector<vector<bool>> vis(m, vector<bool>(n));
        vector<pair<int, int>> q;

        for (int i = 0; i < m; i++) {
            for (int j = 0; j < n; j++) {
                int x = grid[i][j];
                bool a = i == 0 && (x >> 0 & 1);
                bool b = i == m - 1 && (x >> 2 & 1);
                bool c = j == 0 && (x >> 3 & 1);
                bool d = j == n - 1 && (x >> 1 & 1);
                if (a || b || c || d) {
                    vis[i][j] = true;
                    q.emplace_back(i, j);
                }
            }
        }

        int ans = 1;
        while (!q.empty()) {
            vector<pair<int, int>> nq;
            for (auto [i, j] : q) {
                if (i == target[0] && j == target[1]) {
                    return ans;
                }
                for (int k = 0; k < 4; k++) {
                    if (grid[i][j] >> k & 1) {
                        int x = i + dirs[k], y = j + dirs[k + 1];
                        if (x >= 0 && x < m && y >= 0 && y < n && !vis[x][y]) {
                            vis[x][y] = true;
                            nq.emplace_back(x, y);
                        }
                    }
                }
            }
            q = move(nq);
            ans++;
        }
        return -1;
    }
};