class Solution {
    func permute(_ nums: [Int]) -> [[Int]] {
        var used = [Bool](repeating: false, count: nums.count)
        var path = [Int]()
        var result = [[Int]]()
        func dfs() {
            if path.count == nums.count {
                result.append(path)
                return
            }
            for i in nums.indices where !used[i] {
                used[i] = true
                path.append(nums[i])
                dfs()
                path.removeLast()
                used[i] = false
            }
        }
        dfs()
        return result
    }
}
