class Solution {
    func generateParenthesis(_ n: Int) -> [String] {
        var result = [String]()
        func dfs(_ open: Int, _ close: Int, _ prefix: String) {
            if close == n {
                result.append(prefix)
                return
            }
            if open < n {
                dfs(open + 1, close, prefix + "(")
            }
            if close < open {
                dfs(open, close + 1, prefix + ")")
            }
        }
        dfs(0, 0, "")
        return result
    }
}
