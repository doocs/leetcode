class Solution {
    func addBinary(_ a: String, _ b: String) -> String {
        let lhs = Array(a.utf8)
        let rhs = Array(b.utf8)
        var i = lhs.count
        var j = rhs.count
        var carry = 0
        var result = [UInt8]()
        while i > 0 || j > 0 || carry != 0 {
            if i > 0 {
                i -= 1
                carry += Int(lhs[i] - 48)
            }
            if j > 0 {
                j -= 1
                carry += Int(rhs[j] - 48)
            }
            result.append(UInt8(carry % 2) + 48)
            carry /= 2
        }
        return String(decoding: result.reversed(), as: UTF8.self)
    }
}
