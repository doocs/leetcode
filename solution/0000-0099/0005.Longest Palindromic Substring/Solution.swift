class Solution {
    func longestPalindrome(_ s: String) -> String {
        let chars = Array(s)
        let n = chars.count
        var dp = Array(repeating: Array(repeating: true, count: n), count: n)
        var start = 0
        var length = 1
        for i in stride(from: n - 2, through: 0, by: -1) {
            for j in (i + 1)..<n {
                dp[i][j] = chars[i] == chars[j] && dp[i + 1][j - 1]
                if dp[i][j] && j - i + 1 > length {
                    start = i
                    length = j - i + 1
                }
            }
        }
        return String(chars[start..<(start + length)])
    }
}
