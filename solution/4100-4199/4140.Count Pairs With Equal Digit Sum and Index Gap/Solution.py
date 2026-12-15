class Solution:
    def countPairs(self, nums: list[int], d: int) -> int:
        ans = 0
        g = defaultdict(list)
        for i, x in enumerate(nums):
            y = 0
            while x:
                y += x % 10
                x //= 10
            g[y].append(i)
            j = bisect_left(g[y], i - d + 1)
            ans += j
        return ans
