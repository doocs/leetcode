class Solution:
    def countSuffix(self, nums: List[int], target: List[int]) -> List[int]:
        n, m = len(nums), len(target)
        ans_len = m - n + 1
        ans = [0] * ans_len

        # Step 1: Compute Z-array for nums
        z = [0] * n
        z[0] = n
        l, r = 0, 0
        for i in range(1, n):
            if i <= r:
                z[i] = min(r - i + 1, z[i - l])
            while i + z[i] < n and nums[z[i]] == nums[i + z[i]]:
                z[i] += 1
            if i + z[i] - 1 > r:
                l, r = i, i + z[i] - 1

        # Step 2: Multiset sliding window
        freq = [0] * 100001
        non_zero = 0

        for x in nums:
            if freq[x] == 0:
                non_zero += 1
            freq[x] += 1
            if freq[x] == 0:
                non_zero -= 1

        for i in range(n):
            x = target[i]
            if freq[x] == 0:
                non_zero += 1
            freq[x] -= 1
            if freq[x] == 0:
                non_zero -= 1

        last_bad = -1
        if n > 1:
            for j in range(n - 1):
                if target[j] < target[j + 1]:
                    last_bad = j

        # Step 3: ExKMP matching
        left, right = 0, -1
        for k in range(ans_len):
            if k > 0 and n > 1:
                if target[k + n - 2] < target[k + n - 1]:
                    last_bad = k + n - 2

            lcp = 0
            if k <= right:
                k_prime = k - left
                if z[k_prime] < right - k + 1:
                    lcp = z[k_prime]
                else:
                    lcp = right - k + 1
                    while k + lcp < m and lcp < n and target[k + lcp] == nums[lcp]:
                        lcp += 1
                    left, right = k, k + lcp - 1
            else:
                while k + lcp < m and lcp < n and target[k + lcp] == nums[lcp]:
                    lcp += 1
                left, right = k, k + lcp - 1

            if non_zero == 0:
                lower = (last_bad - k + 1) if (n > 1 and last_bad >= k) else 0
                upper = min(lcp, n - 1)
                if lower <= upper:
                    ans[k] = upper - lower + 1

            if k + n < m:
                out_elem = target[k]
                if freq[out_elem] == 0:
                    non_zero += 1
                freq[out_elem] += 1
                if freq[out_elem] == 0:
                    non_zero -= 1

                in_elem = target[k + n]
                if freq[in_elem] == 0:
                    non_zero += 1
                freq[in_elem] -= 1
                if freq[in_elem] == 0:
                    non_zero -= 1

        return ans
