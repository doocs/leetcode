class Solution {
    func jump(_ nums: [Int]) -> Int {
        var jumps = 0
        var boundary = 0
        var farthest = 0
        for i in 0..<(nums.count - 1) {
            farthest = max(farthest, i + nums[i])
            if i == boundary {
                jumps += 1
                boundary = farthest
            }
        }
        return jumps
    }
}
