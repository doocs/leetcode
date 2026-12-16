class Solution:
    def minMoves(self, start: list[int], target: list[int]) -> int:
        def knight(r1: int, c1: int, r2: int, c2: int) -> int:
            dx = (1, 1, 2, 2, -1, -1, -2, -2)
            dy = (2, -2, 1, -1, 2, -2, 1, -1)
            dist = [[-1] * 9 for _ in range(9)]
            dist[r1][c1] = 0
            q = deque([(r1, c1)])
            while q:
                r, c = q.popleft()
                for k in range(8):
                    nr, nc = r + dx[k], c + dy[k]
                    if 1 <= nr <= 8 and 1 <= nc <= 8 and dist[nr][nc] < 0:
                        dist[nr][nc] = dist[r][c] + 1
                        if nr == r2 and nc == c2:
                            return dist[nr][nc]
                        q.append((nr, nc))
            return inf

        sr, sc = start
        tr, tc = target
        if sr == tr and sc == tc:
            return 0
        ans = inf
        if sc == tc and tr > sr:
            if sr == 2:
                ans = 1 if tr == 3 else tr - 3
            else:
                ans = tr - sr
        pawn = 0 if sr == 8 else (5 if sr == 2 else 8 - sr)
        if tr == 8 and tc == sc:
            return min(ans, pawn)
        rook = 1 if tr == 8 or tc == sc else 2
        if (8 + sc) % 2 != (tr + tc) % 2:
            bishop = inf
        else:
            bishop = 1 if abs(8 - tr) == abs(sc - tc) else 2
        queen = 1 if tr == 8 or tc == sc or abs(8 - tr) == abs(sc - tc) else 2
        piece = min(rook, bishop, queen, knight(8, sc, tr, tc))
        return min(ans, pawn + piece)
