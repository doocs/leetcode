class Solution {
    func firstMissingPositive(_ nums: [Int]) -> Int {
        var nums = nums
        let n = nums.count
        for i in nums.indices {
            while nums[i] >= 1 && nums[i] <= n {
                let destination = nums[i] - 1
                if nums[destination] == nums[i] { break }
                nums.swapAt(i, destination)
            }
        }
        for i in nums.indices where nums[i] != i + 1 {
            return i + 1
        }
        return n + 1
    }
}
