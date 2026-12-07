class Solution:
    def longestMirrorSubsequence(self, nums: list[int]) -> int:
        n = len(nums)
        mn, mx = min(nums), max(nums)
        v = mx - mn
        m = n // 2 * v
        w = m * 2 + 1

        prev = [[-inf] * w for _ in range(n)]
        for i in range(n):
            prev[i][m] = 1

        prev2 = None

        for length in range(2, n + 1):
            sz = n - length + 1
            cur = [[-inf] * w for _ in range(sz)]

            bound = length // 2 * v
            lo = m - bound
            hi = m + bound

            for i in range(sz):
                j = i + length - 1
                delta = nums[i] - nums[j]
                cur[i][delta + m] = 2

                for k in range(lo, hi + 1):
                    cur[i][k] = max(cur[i][k], prev[i][k], prev[i + 1][k])

                    kk = k - delta
                    if length >= 3 and 0 <= kk < w:
                        cur[i][k] = max(cur[i][k], prev2[i + 1][kk] + 2)

            prev2 = prev
            prev = cur

        return prev[0][m]
