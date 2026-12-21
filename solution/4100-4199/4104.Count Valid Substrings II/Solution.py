class Solution:
    def countValidSubstrings(self, s: str) -> int:
        a = b = c = -1
        res = 0

        for i, v in enumerate(s):
            if v == 'a':
                a = i
            elif v == 'b':
                b = a
            else:
                c = b
            res += i - c

        return res
