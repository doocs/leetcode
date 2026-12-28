class Solution {
    func romanToInt(_ s: String) -> Int {
        let values: [Character: Int] = [
            "I": 1, "V": 5, "X": 10, "L": 50, "C": 100, "D": 500, "M": 1000
        ]
        let digits = s.map { values[$0]! }
        var result = 0
        for i in digits.indices {
            if i + 1 < digits.count && digits[i] < digits[i + 1] {
                result -= digits[i]
            } else {
                result += digits[i]
            }
        }
        return result
    }
}
