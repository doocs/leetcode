class Solution:
    def countCells(self, grid: List[List[str]], pattern: str) -> int:
        m, n = len(grid), len(grid[0])
        L = len(pattern)
        mn = m * n
        if L > mn:
            return 0

        # 1. Compute KMP pi array for pattern
        pi = [0] * L
        j = 0
        for i in range(1, L):
            while j > 0 and pattern[i] != pattern[j]:
                j = pi[j - 1]
            if pattern[i] == pattern[j]:
                j += 1
            pi[i] = j

        # 2. Horizontal KMP stream
        horiz = bytearray(mn)
        j = 0
        for r in range(m):
            row = grid[r]
            r_offset = r * n
            for c in range(n):
                ch = row[c]
                while j > 0 and ch != pattern[j]:
                    j = pi[j - 1]
                if ch == pattern[j]:
                    j += 1
                if j == L:
                    horiz[r_offset + c] = 1
                    j = pi[j - 1]

        # Horizontal backward coverage sweep
        rem = 0
        for i in range(mn - 1, -1, -1):
            if horiz[i]:
                rem = max(rem, L)
            horiz[i] = 1 if rem > 0 else 0
            if rem > 0:
                rem -= 1

        # 3. Vertical KMP stream
        vert = bytearray(mn)
        j = 0
        for c in range(n):
            c_offset = c * m
            for r in range(m):
                ch = grid[r][c]
                while j > 0 and ch != pattern[j]:
                    j = pi[j - 1]
                if ch == pattern[j]:
                    j += 1
                if j == L:
                    vert[c_offset + r] = 1
                    j = pi[j - 1]

        # Vertical backward coverage sweep and intersection check
        ans = 0
        rem = 0
        for i in range(mn - 1, -1, -1):
            if vert[i]:
                rem = max(rem, L)
            if rem > 0:
                c = i // m
                r = i % m
                if horiz[r * n + c]:
                    ans += 1
                rem -= 1

        return ans
