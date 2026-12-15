function findFarmland(land: number[][]): number[][] {
    const m = land.length;
    const n = land[0].length;
    const ans: number[][] = [];
    for (let i = 0; i < m; ++i) {
        for (let j = 0; j < n; ++j) {
            if (land[i][j] === 0) {
                continue;
            }
            let y = j;
            while (y + 1 < n && land[i][y + 1] === 1) {
                ++y;
            }
            if (i === 0 || land[i - 1][j] === 0) {
                let x = i;
                while (x + 1 < m && land[x + 1][j] === 1) {
                    ++x;
                }
                ans.push([i, j, x, y]);
            }
            j = y;
        }
    }
    return ans;
}
