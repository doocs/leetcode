class Solution {
    func trap(_ height: [Int]) -> Int {
        let n = height.count
        var left = height
        var right = height
        for i in 1..<n {
            left[i] = max(left[i - 1], height[i])
            right[n - i - 1] = max(right[n - i], height[n - i - 1])
        }
        var water = 0
        for i in height.indices {
            water += min(left[i], right[i]) - height[i]
        }
        return water
    }
}
