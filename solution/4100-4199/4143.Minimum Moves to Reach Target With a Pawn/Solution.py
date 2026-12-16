class Solution:
    def minMoves(self, start: list[int], target: list[int]) -> int:
        sr, sc = start
        tr, tc = target
        if sc == tc and tr >= sr:
            d = tr - sr
            return d - (sr == 2 and d >= 2)
        moves = 8 - sr
        if sr == 2:
            moves -= 1
        dr, dc = abs(8 - tr), abs(sc - tc)
        if dr == 0 and dc == 0:
            return moves
        if dr == 0 or dc == 0 or dr == dc or (dr, dc) in ((1, 2), (2, 1)):
            return moves + 1
        return moves + 2
