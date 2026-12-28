class Solution {
    func canJump(_ nums: [Int]) -> Bool {
        var farthest = 0
        for (i, step) in nums.enumerated() {
            if i > farthest { return false }
            farthest = max(farthest, i + step)
        }
        return true
    }
}
