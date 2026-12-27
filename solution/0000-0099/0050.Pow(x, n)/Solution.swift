class Solution {
    func myPow(_ x: Double, _ n: Int) -> Double {
        var power = n.magnitude
        var base = x
        var result = 1.0
        while power > 0 {
            if power & 1 == 1 {
                result *= base
            }
            base *= base
            power >>= 1
        }
        return n < 0 ? 1 / result : result
    }
}
