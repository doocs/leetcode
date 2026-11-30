class Solution:
    def maxRevenue(
        self, positions: list[int], revenue: list[int], gap: int, boost: int
    ) -> int:
        n = len(positions)
        left = [0] * (n + 1)
        right = [0] * (n + 1)

        for i, pos in enumerate(positions):
            k = bisect_left(positions, pos - gap + 1)
            left[i + 1] = max(left[i], left[k] + revenue[i])

        for i in range(n - 1, -1, -1):
            k = bisect_left(positions, positions[i] + gap)
            right[i] = max(right[i + 1], revenue[i] + right[k])

        ans = left[n]
        for i, pos in enumerate(positions):
            l = bisect_left(positions, pos - gap * 2 + 1)
            r = bisect_left(positions, pos + gap * 2)
            ans = max(ans, left[l] + boost * revenue[i] + right[r])

        return ans
