class Solution:
    def findPermutationDifference(self, s: str, t: str) -> int:
        pos = defaultdict(deque)
        for i, c in enumerate(t):
            pos[c].append(i)
        ans = 0
        for i, c in enumerate(s):
            j = pos[c].popleft()
            ans += abs(i - j)
        return ans
