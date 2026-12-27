class Solution {
    func minPathSum(_ grid: [[Int]]) -> Int {
        let rows = grid.count
        let cols = grid[0].count
        var dp = grid
        for i in 1..<rows {
            dp[i][0] += dp[i - 1][0]
        }
        for j in 1..<cols {
            dp[0][j] += dp[0][j - 1]
        }
        for i in 1..<rows {
            for j in 1..<cols {
                dp[i][j] += min(dp[i - 1][j], dp[i][j - 1])
            }
        }
        return dp[rows - 1][cols - 1]
    }
}
