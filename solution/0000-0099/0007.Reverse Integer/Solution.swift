class Solution {
    func reverse(_ x: Int) -> Int {
        var x = x
        var result = 0
        let low = Int(Int32.min)
        let high = Int(Int32.max)
        while x != 0 {
            let digit = x % 10
            if result > high / 10 || (result == high / 10 && digit > high % 10) {
                return 0
            }
            if result < low / 10 || (result == low / 10 && digit < low % 10) {
                return 0
            }
            result = result * 10 + digit
            x /= 10
        }
        return result
    }
}
