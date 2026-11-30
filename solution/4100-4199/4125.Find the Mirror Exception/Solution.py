class Solution:
    def findMirrorException(self, nums: list[int]) -> int:
        st = set(nums)
        for x in nums:
            y, t = 0, x
            t = x
            while t:
                y = y * 10 + t % 10
                t //= 10
            if y not in st:
                return x
        return -1
