class Solution:
    def countNumbers(self, l: str, r: str, b: int) -> int:
        MOD = 1_000_000_007

        C = [[0] * 12 for _ in range(405)]
        for i in range(401):
            C[i][0] = 1
            for j in range(1, min(i, 11) + 1):
                C[i][j] = (C[i - 1][j - 1] + C[i - 1][j]) % MOD

        def to_base_b(s: str) -> list[int]:
            val = int(s)
            res = []
            while val > 0:
                res.append(val % b)
                val //= b
            return res[::-1]

        def count_valid_up_to(X: list[int]) -> int:
            m = len(X)
            ans = 0

            for L in range(1, m):
                for d in range(1, b):
                    rem = L - 1
                    k = b - d
                    ans = (ans + C[rem + k - 1][k - 1]) % MOD

            for i in range(m):
                low = 1 if i == 0 else X[i - 1]
                high = X[i] - 1
                for d in range(low, high + 1):
                    rem = m - 1 - i
                    k = b - d
                    ans = (ans + C[rem + k - 1][k - 1]) % MOD

                if i > 0 and X[i] < X[i - 1]:
                    break
                if i == m - 1:
                    ans = (ans + 1) % MOD

            return ans

        def is_valid(X: list[int]) -> bool:
            return all(X[i] >= X[i - 1] for i in range(1, len(X)))

        dl = to_base_b(l)
        dr = to_base_b(r)

        right = count_valid_up_to(dr)
        left = count_valid_up_to(dl)
        valid_l = 1 if is_valid(dl) else 0

        return (right - left + valid_l + MOD) % MOD
