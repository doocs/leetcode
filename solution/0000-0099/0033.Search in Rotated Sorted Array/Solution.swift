class Solution {
    func search(_ nums: [Int], _ target: Int) -> Int {
        var left = 0
        var right = nums.count - 1
        while left < right {
            let mid = left + (right - left) / 2
            if nums[0] <= nums[mid] {
                if nums[0] <= target && target <= nums[mid] {
                    right = mid
                } else {
                    left = mid + 1
                }
            } else if nums[mid] < target && target <= nums[nums.count - 1] {
                left = mid + 1
            } else {
                right = mid
            }
        }
        return nums[left] == target ? left : -1
    }
}
