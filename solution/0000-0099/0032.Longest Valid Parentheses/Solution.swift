class Solution {
    func longestValidParentheses(_ s: String) -> Int {
        let chars = Array(s)
        var dp = [Int](repeating: 0, count: chars.count + 1)
        var longest = 0
        for i in chars.indices where chars[i] == ")" {
            let open = i - dp[i] - 1
            if open >= 0 && chars[open] == "(" {
                dp[i + 1] = dp[i] + 2 + dp[open]
                longest = max(longest, dp[i + 1])
            }
        }
        return longest
    }
}
