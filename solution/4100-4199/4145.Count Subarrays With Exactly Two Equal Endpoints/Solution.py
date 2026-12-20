class Solution:
    def countSubarrays(self, nums: list[int]) -> int:
        st = set()
        ans = 0
        for x in nums:
            if x in st:
                ans += 1
            else:
                st.add(x)
        return ans
