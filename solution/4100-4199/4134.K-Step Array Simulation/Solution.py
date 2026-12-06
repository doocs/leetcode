class Solution:
    def simulateArray(self, nums: list[int], k: int) -> list[int]:
        updated = nums[:]
        n = len(nums)
        for _ in range(k):
            for i in range(n):
                if i > 0 and nums[i] > nums[i - 1]:
                    updated[i] += 1
                if i < n - 1 and nums[i] <= nums[i + 1]:
                    updated[i] -= 1
            nums = updated[:]
        return nums
