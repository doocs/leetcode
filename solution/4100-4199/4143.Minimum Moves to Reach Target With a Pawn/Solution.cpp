class Solution {
public:
    int minMoves(vector<int>& start, vector<int>& target) {
        int sr = start[0], sc = start[1];
        int tr = target[0], tc = target[1];
        if (sr == tr && sc == tc) return 0;
        int ans = INT_MAX;
        if (sc == tc && tr > sr) {
            if (sr == 2)
                ans = tr == 3 ? 1 : tr - 3;
            else
                ans = tr - sr;
        }
        int pawn = sr == 8 ? 0 : (sr == 2 ? 5 : 8 - sr);
        if (tr == 8 && tc == sc) return min(ans, pawn);
        int rook = tr == 8 || tc == sc ? 1 : 2;
        int bishop = INT_MAX;
        if (((8 + sc) & 1) == ((tr + tc) & 1)) bishop = abs(8 - tr) == abs(sc - tc) ? 1 : 2;
        int queen = tr == 8 || tc == sc || abs(8 - tr) == abs(sc - tc) ? 1 : 2;
        int piece = min(min(rook, bishop), min(queen, knight(8, sc, tr, tc)));
        return min(ans, pawn + piece);
    }

private:
    int knight(int r1, int c1, int r2, int c2) {
        int dx[8] = {1, 1, 2, 2, -1, -1, -2, -2};
        int dy[8] = {2, -2, 1, -1, 2, -2, 1, -1};
        int dist[9][9];
        for (int i = 1; i <= 8; ++i) {
            for (int j = 1; j <= 8; ++j) dist[i][j] = -1;
        }
        dist[r1][c1] = 0;
        queue<pair<int, int>> q;
        q.emplace(r1, c1);
        while (!q.empty()) {
            auto [r, c] = q.front();
            q.pop();
            for (int k = 0; k < 8; ++k) {
                int nr = r + dx[k], nc = c + dy[k];
                if (nr >= 1 && nr <= 8 && nc >= 1 && nc <= 8 && dist[nr][nc] < 0) {
                    dist[nr][nc] = dist[r][c] + 1;
                    if (nr == r2 && nc == c2) return dist[nr][nc];
                    q.emplace(nr, nc);
                }
            }
        }
        return INT_MAX;
    }
};
