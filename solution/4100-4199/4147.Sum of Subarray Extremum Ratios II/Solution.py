class Solution:
    def extremumRatioSum(self, nums: list[int]) -> float:
        def dfs(l: int, r: int) -> float:
            if l == r:
                return 1.0
            mid = (l + r) // 2
            L = mid - l + 1
            R = r - mid
            lmx = [0] * L
            lmn = [0] * L
            rmx = [0] * R
            rmn = [0] * R
            mx = mn = nums[mid]
            for i in range(L):
                v = nums[mid - i]
                mx = max(mx, v)
                mn = min(mn, v)
                lmx[i] = mx
                lmn[i] = mn
            mx = mn = nums[mid + 1]
            for j in range(R):
                v = nums[mid + 1 + j]
                mx = max(mx, v)
                mn = min(mn, v)
                rmx[j] = mx
                rmn[j] = mn
            inv = [0.0] * (R + 1)
            psum = [0.0] * (R + 1)
            pratio = [0.0] * (R + 1)
            for j in range(R):
                inv[j + 1] = inv[j] + 1.0 / rmn[j]
                psum[j + 1] = psum[j] + rmx[j]
                pratio[j + 1] = pratio[j] + rmx[j] / rmn[j]
            ans = 0.0
            p1 = p2 = -1
            for i in range(L):
                while p1 + 1 < R and lmx[i] >= rmx[p1 + 1]:
                    p1 += 1
                while p2 + 1 < R and lmn[i] <= rmn[p2 + 1]:
                    p2 += 1
                a = min(p1, p2)
                b = max(p1, p2)
                ans += (a + 1) * lmx[i] / lmn[i]
                ans += pratio[R] - pratio[b + 1]
                if p2 < p1:
                    ans += lmx[i] * (inv[p1 + 1] - inv[p2 + 1])
                elif p1 < p2:
                    ans += (psum[p2 + 1] - psum[p1 + 1]) / lmn[i]
            return ans + dfs(l, mid) + dfs(mid + 1, r)

        return dfs(0, len(nums) - 1)
