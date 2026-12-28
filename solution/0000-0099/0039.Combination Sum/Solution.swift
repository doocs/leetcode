class Solution {
    func combinationSum(_ candidates: [Int], _ target: Int) -> [[Int]] {
        let values = candidates.sorted()
        var result = [[Int]]()
        var path = [Int]()
        func dfs(_ start: Int, _ remaining: Int) {
            if remaining == 0 {
                result.append(path)
                return
            }
            for i in start..<values.count {
                if values[i] > remaining { break }
                path.append(values[i])
                dfs(i, remaining - values[i])
                path.removeLast()
            }
        }
        dfs(0, target)
        return result
    }
}
