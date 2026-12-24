class Solution:
    def countGoodArrays(self, nums: list[int]) -> int:
        mod = 10**9 + 7
        mx = max(nums)
        n = len(nums)
        f = [[0] * (mx + 2) for _ in range(n)]
        for j in range(1, nums[0] + 1):
            f[0][j] = 1
        for i in range(1, n):
            for j in range(1, nums[i] + 1):
                f[i][j] = (f[i - 1][j - 1] + f[i - 1][j] + f[i - 1][j + 1]) % mod
        return sum(f[-1][1 : nums[-1] + 1]) % mod
