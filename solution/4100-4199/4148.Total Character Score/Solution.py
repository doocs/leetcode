class Solution:
    def calculateScore(self, word: str, chars: str, limits: list[int]) -> int:
        cnt = Counter(word)
        return sum(min(lim, cnt[c]) for lim, c in zip(limits, chars))
