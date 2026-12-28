class Solution:
    def countValidSubstrings(self, s: str) -> int:
        count = 0
        last_invalid = -1

        for j, ch in enumerate(s):
            if ch == 'c' and j >= 2 and s[j - 1] == 'b' and s[j - 2] == 'a':
                last_invalid = j - 2
            count += j - last_invalid

        return count
