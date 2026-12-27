class Solution:
    def maxLevel(self, x: int, fastRate: int, slowRate: int, t: int) -> int:
        while x < 100:
            need = fastRate if x < 70 else slowRate
            if t < need:
                break
            t -= need
            x += 1
        return x
