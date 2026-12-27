class Solution {
    func searchRange(_ nums: [Int], _ target: Int) -> [Int] {
        func lowerBound(_ value: Int) -> Int {
            var left = 0
            var right = nums.count
            while left < right {
                let mid = left + (right - left) / 2
                if nums[mid] < value {
                    left = mid + 1
                } else {
                    right = mid
                }
            }
            return left
        }
        let first = lowerBound(target)
        let end = lowerBound(target + 1)
        return first == end ? [-1, -1] : [first, end - 1]
    }
}
