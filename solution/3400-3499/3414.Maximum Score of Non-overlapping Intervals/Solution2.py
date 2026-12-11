class Solution:
    def lexGreaterPermutation(self, s: str, target: str) -> str:
        cnt = Counter(s)
        n = len(target)
        ans = []

        for ch in target:
            if cnt[ch] == 0:
                break
            cnt[ch] -= 1
            ans.append(ch)

        for i in range(len(ans), -1, -1):
            if i < n:
                t = target[i]
                for c_code in range(ord(t) + 1, ord('z') + 1):
                    c = chr(c_code)
                    if cnt[c] > 0:
                        cnt[c] -= 1
                        suffix = "".join(
                            chr(code) * cnt[chr(code)]
                            for code in range(ord('a'), ord('z') + 1)
                        )
                        return "".join(ans[:i]) + c + suffix
            if i > 0:
                cnt[ans[i - 1]] += 1

        return ""
