class Solution:
    def repeatedStringMatch(self, a: str, b: str, x: int, y: int) -> bool:
        n, m = len(a), len(b)
        s = b * min(y, n // m + 2)
        end = min(n - 1, n * x - m * y) + len(s)
        return end >= len(s) and s in (a * ((end + n - 1) // n))[:end]
