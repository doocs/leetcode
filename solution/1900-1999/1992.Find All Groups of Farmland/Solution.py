class Solution:
    def findFarmland(self, land: list[list[int]]) -> list[list[int]]:
        m, n = len(land), len(land[0])
        ans = []
        for i in range(m):
            j = 0
            while j < n:
                if land[i][j] == 0:
                    j += 1
                    continue
                y = j
                while y + 1 < n and land[i][y + 1] == 1:
                    y += 1
                if i == 0 or land[i - 1][j] == 0:
                    x = i
                    while x + 1 < m and land[x + 1][j] == 1:
                        x += 1
                    ans.append([i, j, x, y])
                j = y + 1
        return ans
