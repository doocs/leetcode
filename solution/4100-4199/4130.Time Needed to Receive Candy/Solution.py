class Solution:
    def candyDistribution(self, numAdults: int, numChildren: int) -> int:
        return 5 * min((numChildren + 8) // 8, (numAdults + numChildren + 12) // 12) - 5
