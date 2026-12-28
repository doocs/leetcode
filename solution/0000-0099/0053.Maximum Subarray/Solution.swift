class Solution {
    func maxSubArray(_ nums: [Int]) -> Int {
        var ending = nums[0]
        var best = ending
        for value in nums.dropFirst() {
            ending = max(ending, 0) + value
            best = max(best, ending)
        }
        return best
    }
}
