class Solution:
    def extremumRatioSum(self, nums: list[int]) -> float:
        ans = 0
        n = len(nums)
        for i in range(n):
            mx, mn = 0, 100
            for j in range(i, n):
                mx = max(mx, nums[j])
                mn = min(mn, nums[j])
                ans += mx / mn
        return ans
