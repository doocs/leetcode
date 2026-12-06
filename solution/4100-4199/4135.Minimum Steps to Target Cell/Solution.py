class Solution:
    def minStepsToTarget(self, grid: list[list[int]], target: list[int]) -> int:
        dirs = (-1, 0, 1, 0, -1)
        m, n = len(grid), len(grid[0])
        q = []
        vis = [[False] * n for _ in range(m)]
        for i, row in enumerate(grid):
            for j, x in enumerate(row):
                a = i == 0 and (x >> 0 & 1) == 1
                b = i == m - 1 and (x >> 2 & 1) == 1
                c = j == 0 and (x >> 3 & 1) == 1
                d = j == n - 1 and (x >> 1 & 1) == 1
                if a or b or c or d:
                    vis[i][j] = True
                    q.append((i, j))
        ans = 1
        while q:
            nq = []
            for i, j in q:
                if i == target[0] and j == target[1]:
                    return ans
                for k in range(4):
                    if grid[i][j] >> k & 1:
                        x, y = i + dirs[k], j + dirs[k + 1]
                        if 0 <= x < m and 0 <= y < n and not vis[x][y]:
                            vis[x][y] = True
                            nq.append((x, y))
            q = nq
            ans += 1
        return -1
