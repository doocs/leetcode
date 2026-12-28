class Solution {
    func isValid(_ s: String) -> Bool {
        let pairs: [Character: Character] = ["(": ")", "[": "]", "{": "}"]
        var stack = [Character]()
        for c in s {
            if let closing = pairs[c] {
                stack.append(closing)
            } else if stack.popLast() != c {
                return false
            }
        }
        return stack.isEmpty
    }
}
