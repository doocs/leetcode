function minStepsToTarget(grid: number[][], target: number[]): number {
    const dirs = [-1, 0, 1, 0, -1];
    const m = grid.length,
        n = grid[0].length;
    const vis: boolean[][] = Array.from({ length: m }, () => Array(n).fill(false));
    let q: number[][] = [];

    for (let i = 0; i < m; i++) {
        for (let j = 0; j < n; j++) {
            const x = grid[i][j];
            const a = i === 0 && ((x >> 0) & 1) === 1;
            const b = i === m - 1 && ((x >> 2) & 1) === 1;
            const c = j === 0 && ((x >> 3) & 1) === 1;
            const d = j === n - 1 && ((x >> 1) & 1) === 1;
            if (a || b || c || d) {
                vis[i][j] = true;
                q.push([i, j]);
            }
        }
    }

    let ans = 1;
    while (q.length > 0) {
        const nq: number[][] = [];
        for (const [i, j] of q) {
            if (i === target[0] && j === target[1]) {
                return ans;
            }
            for (let k = 0; k < 4; k++) {
                if (((grid[i][j] >> k) & 1) === 1) {
                    const x = i + dirs[k],
                        y = j + dirs[k + 1];
                    if (x >= 0 && x < m && y >= 0 && y < n && !vis[x][y]) {
                        vis[x][y] = true;
                        nq.push([x, y]);
                    }
                }
            }
        }
        q = nq;
        ans++;
    }
    return -1;
}
