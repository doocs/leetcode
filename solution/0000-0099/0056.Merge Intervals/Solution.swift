class Solution {
    func merge(_ intervals: [[Int]]) -> [[Int]] {
        let intervals = intervals.sorted { $0[0] < $1[0] }
        var start = intervals[0][0]
        var end = intervals[0][1]
        var result = [[Int]]()
        for interval in intervals.dropFirst() {
            if interval[0] > end {
                result.append([start, end])
                start = interval[0]
                end = interval[1]
            } else {
                end = max(end, interval[1])
            }
        }
        result.append([start, end])
        return result
    }
}
