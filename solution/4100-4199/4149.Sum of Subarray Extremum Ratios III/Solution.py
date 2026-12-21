class Solution:
    def extremumRatioSum(self, nums: list[int]) -> int:
        ans = cnt = 1
        for a, b in pairwise(nums):
            if a == b:
                cnt += 1
            else:
                cnt = 1
            ans += cnt
        return ans
