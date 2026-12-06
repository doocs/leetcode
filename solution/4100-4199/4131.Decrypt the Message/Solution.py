class Solution:
    def decryptMessage(self, s: str) -> str:
        ans = []
        for w in s.split():
            i = w.find("#")
            x = int(w[i + 1 :])
            t = []
            for c in w[:i]:
                t.append(chr(ord("a") + (ord(c) - ord("a") - x % 26 + 26) % 26))
            ans.append("".join(t))
        return " ".join(ans)
