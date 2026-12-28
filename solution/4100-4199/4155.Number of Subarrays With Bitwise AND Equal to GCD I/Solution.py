class Solution:
    def countSubarrays(self, nums: list[int]) -> int:
        ans = 0
        pre = []
        for x in nums:
            cur = [(x, x, 1)]
            for v, g, cnt in pre:
                v &= x
                g = gcd(g, x)
                if cur[-1][0] == v and cur[-1][1] == g:
                    cur[-1] = (v, g, cur[-1][2] + cnt)
                else:
                    cur.append((v, g, cnt))
            for v, g, cnt in cur:
                if v == g:
                    ans += cnt
            pre = cur
        return ans
