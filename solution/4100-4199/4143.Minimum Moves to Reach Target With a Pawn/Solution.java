class Solution {
    public int minMoves(int[] start, int[] target) {
        int sr = start[0], sc = start[1];
        int tr = target[0], tc = target[1];
        if (sc == tc && tr >= sr) {
            int d = tr - sr;
            return d - (sr == 2 && d >= 2 ? 1 : 0);
        }
        int moves = 8 - sr;
        if (sr == 2) {
            --moves;
        }
        int dr = Math.abs(8 - tr), dc = Math.abs(sc - tc);
        if (dr == 0 && dc == 0) {
            return moves;
        }
        if (dr == 0 || dc == 0 || dr == dc || (dr == 1 && dc == 2) || (dr == 2 && dc == 1)) {
            return moves + 1;
        }
        return moves + 2;
    }
}
