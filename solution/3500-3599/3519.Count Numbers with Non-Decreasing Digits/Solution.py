class Solution:
    def countNumbers(self, l: str, r: str, b: int) -> int:
        MOD = 1_000_000_007

        c = [[0] * 12 for _ in range(405)]
        for i in range(401):
            c[i][0] = 1
            for j in range(1, min(i, 11) + 1):
                c[i][j] = (c[i - 1][j - 1] + c[i - 1][j]) % MOD

        def to_base_b(s: str) -> list[int]:
            val = int(s)
            res = []
            while val > 0:
                res.append(val % b)
                val //= b
            return res[::-1]

        def count_valid_up_to(digits: list[int]) -> int:
            m = len(digits)
            ans = 0

            for length in range(1, m):
                for d in range(1, b):
                    rem = length - 1
                    k = b - d
                    ans = (ans + c[rem + k - 1][k - 1]) % MOD

            for i in range(m):
                low = 1 if i == 0 else digits[i - 1]
                high = digits[i] - 1
                for d in range(low, high + 1):
                    rem = m - 1 - i
                    k = b - d
                    ans = (ans + c[rem + k - 1][k - 1]) % MOD

                if i > 0 and digits[i] < digits[i - 1]:
                    break
                if i == m - 1:
                    ans = (ans + 1) % MOD

            return ans

        def is_valid(digits: list[int]) -> bool:
            return all(digits[i] >= digits[i - 1] for i in range(1, len(digits)))

        dl = to_base_b(l)
        dr = to_base_b(r)

        right = count_valid_up_to(dr)
        left = count_valid_up_to(dl)
        valid_left = 1 if is_valid(dl) else 0

        return (right - left + valid_left + MOD) % MOD
