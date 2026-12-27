class Solution {
    func nextPermutation(_ nums: inout [Int]) {
        var pivot = nums.count - 2
        while pivot >= 0 && nums[pivot] >= nums[pivot + 1] {
            pivot -= 1
        }
        if pivot >= 0 {
            var successor = nums.count - 1
            while nums[successor] <= nums[pivot] {
                successor -= 1
            }
            nums.swapAt(pivot, successor)
        }
        var left = pivot + 1
        var right = nums.count - 1
        while left < right {
            nums.swapAt(left, right)
            left += 1
            right -= 1
        }
    }
}
