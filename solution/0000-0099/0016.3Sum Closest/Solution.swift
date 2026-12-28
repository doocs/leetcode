class Solution {
    func threeSumClosest(_ nums: [Int], _ target: Int) -> Int {
        let nums = nums.sorted()
        var closest = nums[0] + nums[1] + nums[2]
        for i in 0..<(nums.count - 2) {
            var left = i + 1
            var right = nums.count - 1
            while left < right {
                let sum = nums[i] + nums[left] + nums[right]
                if sum == target { return sum }
                if abs(sum - target) < abs(closest - target) {
                    closest = sum
                }
                if sum < target {
                    left += 1
                } else {
                    right -= 1
                }
            }
        }
        return closest
    }
}
