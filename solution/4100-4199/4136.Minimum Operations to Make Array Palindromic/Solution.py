class Solution:
    def minOperations(self, nums: list[int]) -> int:
        p = {}

        def find(x: int) -> int:
            if x not in p:
                p[x] = x
            if p[x] != x:
                p[x] = find(p[x])
            return p[x]

        ans = 0
        n = len(nums)
        for i in range(n // 2):
            x, y = nums[i], nums[n - i - 1]
            if x != y:
                px, py = find(x), find(y)
                if px != py:
                    p[px] = py
                    ans += 1
        return ans
