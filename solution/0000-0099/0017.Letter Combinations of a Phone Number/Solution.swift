class Solution {
    func letterCombinations(_ digits: String) -> [String] {
        if digits.isEmpty { return [] }
        let keys = ["abc", "def", "ghi", "jkl", "mno", "pqrs", "tuv", "wxyz"]
        var result = [""]
        for digit in digits {
            let letters = keys[digit.wholeNumberValue! - 2]
            result = result.flatMap { prefix in
                letters.map { prefix + String($0) }
            }
        }
        return result
    }
}
