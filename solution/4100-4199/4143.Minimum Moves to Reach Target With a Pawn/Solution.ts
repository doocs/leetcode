function minMoves(start: number[], target: number[]): number {
    const knight = (r1: number, c1: number, r2: number, c2: number): number => {
        const dx = [1, 1, 2, 2, -1, -1, -2, -2];
        const dy = [2, -2, 1, -1, 2, -2, 1, -1];
        const dist: number[][] = Array.from({ length: 9 }, () => Array(9).fill(-1));
        dist[r1][c1] = 0;
        const q: number[][] = [[r1, c1]];
        while (q.length) {
            const [r, c] = q.shift()!;
            for (let k = 0; k < 8; ++k) {
                const nr = r + dx[k];
                const nc = c + dy[k];
                if (nr >= 1 && nr <= 8 && nc >= 1 && nc <= 8 && dist[nr][nc] < 0) {
                    dist[nr][nc] = dist[r][c] + 1;
                    if (nr === r2 && nc === c2) {
                        return dist[nr][nc];
                    }
                    q.push([nr, nc]);
                }
            }
        }
        return Infinity;
    };

    const sr = start[0];
    const sc = start[1];
    const tr = target[0];
    const tc = target[1];
    if (sr === tr && sc === tc) {
        return 0;
    }
    let ans = Infinity;
    if (sc === tc && tr > sr) {
        if (sr === 2) {
            ans = tr === 3 ? 1 : tr - 3;
        } else {
            ans = tr - sr;
        }
    }
    const pawn = sr === 8 ? 0 : sr === 2 ? 5 : 8 - sr;
    if (tr === 8 && tc === sc) {
        return Math.min(ans, pawn);
    }
    const rook = tr === 8 || tc === sc ? 1 : 2;
    let bishop = Infinity;
    if ((8 + sc) % 2 === (tr + tc) % 2) {
        bishop = Math.abs(8 - tr) === Math.abs(sc - tc) ? 1 : 2;
    }
    const queen = tr === 8 || tc === sc || Math.abs(8 - tr) === Math.abs(sc - tc) ? 1 : 2;
    const piece = Math.min(rook, bishop, queen, knight(8, sc, tr, tc));
    return Math.min(ans, pawn + piece);
}
