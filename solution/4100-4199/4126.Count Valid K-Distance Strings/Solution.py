class Solution:
    def countValidStrings(self, n: int, k: int) -> int:
        mod = 10**9 + 7
        return pow(26, k, mod) * pow(25, n - k, mod) % mod
