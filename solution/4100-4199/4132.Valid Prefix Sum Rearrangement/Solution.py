class Solution:
    def rearrangeArray(self, nums: list[int], k: int) -> list[int]:
        nums.sort()
        n = len(nums)
        s = 0
        for i, x in enumerate(nums):
            s += x
            if s < k:
                continue
            if s > k:
                break
            if i == n - 1 or nums[0] == nums[-1]:
                return []
            if nums[i] == nums[-1]:
                nums[i], nums[0] = nums[0], nums[i]
            nums[i], nums[-1] = nums[-1], nums[i]
        return nums
