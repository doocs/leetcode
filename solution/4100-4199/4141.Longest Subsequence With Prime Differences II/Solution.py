mx = 10**7 + 1
is_prime = [False] * 2 + [True] * (mx - 2)
for i in range(2, isqrt(mx) + 1):
    if is_prime[i]:
        for j in range(i * i, mx, i):
            is_prime[j] = False


class Solution:
    def longestGoodSubsequence(self, nums: list[int]) -> int:
        n = len(nums)
        f = [1] * n
        ans = 1
        for i, x in enumerate(nums):
            for j, y in enumerate(nums[:i]):
                if is_prime[abs(x - y)]:
                    f[i] = max(f[i], f[j] + 1)
                    ans = max(ans, f[i])
        return ans
