class Solution:
    def balancedSplits(self, s: str, queries: list[str]) -> list[int]:
        n = len(s)
        first = [-1] * 26
        last = [-1] * 26

        for i, ch in enumerate(s):
            c = ord(ch) - 97
            if first[c] == -1:
                first[c] = i
            last[c] = i

        memo = {}
        ans = []

        for q in queries:
            c = ord(q[0]) - 97
            d = ord(q[1]) - 97
            key = (c, d)

            if key in memo:
                ans.append(memo[key])
                continue

            # Filter characters in [c, d] that actually appear in s
            active = [(first[x], last[x]) for x in range(c, d + 1) if first[x] != -1]

            if not active:
                memo[key] = 0
                ans.append(0)
                continue

            # Check diff at i = 0
            d0 = sum((1 if f <= 0 else 0) - (1 if l > 0 else 0) for f, l in active)
            if d0 > 0:
                memo[key] = -1
                ans.append(-1)
                continue
            if d0 == 0:
                memo[key] = 0
                ans.append(0)
                continue

            # Check diff at i = n - 2
            end = n - 2
            d_end = sum(
                (1 if f <= end else 0) - (1 if l > end else 0) for f, l in active
            )
            if d_end < 0:
                memo[key] = -1
                ans.append(-1)
                continue

            # Binary search for smallest split index i where diff(i) >= 0
            lo, hi = 1, end
            while lo < hi:
                mid = (lo + hi) >> 1
                diff = sum(
                    (1 if f <= mid else 0) - (1 if l > mid else 0) for f, l in active
                )
                if diff >= 0:
                    hi = mid
                else:
                    lo = mid + 1

            final_diff = sum(
                (1 if f <= lo else 0) - (1 if l > lo else 0) for f, l in active
            )
            res = lo if final_diff == 0 else -1
            memo[key] = res
            ans.append(res)

        return ans
