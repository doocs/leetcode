function solveSudoku(board: string[][]): void {
    const row: boolean[][] = Array.from({ length: 9 }, () => Array(9).fill(false));
    const col: boolean[][] = Array.from({ length: 9 }, () => Array(9).fill(false));
    const block: boolean[][][] = Array.from({ length: 3 }, () =>
        Array.from({ length: 3 }, () => Array(9).fill(false)),
    );
    const t: number[][] = [];
    let ok = false;
    for (let i = 0; i < 9; ++i) {
        for (let j = 0; j < 9; ++j) {
            if (board[i][j] === '.') {
                t.push([i, j]);
            } else {
                const v = board[i][j].charCodeAt(0) - '1'.charCodeAt(0);
                row[i][v] = col[j][v] = block[(i / 3) | 0][(j / 3) | 0][v] = true;
            }
        }
    }
    const dfs = (k: number) => {
        if (k === t.length) {
            ok = true;
            return;
        }
        const i = t[k][0];
        const j = t[k][1];
        for (let v = 0; v < 9; ++v) {
            const bi = (i / 3) | 0;
            const bj = (j / 3) | 0;
            if (!row[i][v] && !col[j][v] && !block[bi][bj][v]) {
                row[i][v] = col[j][v] = block[bi][bj][v] = true;
                board[i][j] = String.fromCharCode('1'.charCodeAt(0) + v);
                dfs(k + 1);
                row[i][v] = col[j][v] = block[bi][bj][v] = false;
            }
            if (ok) {
                return;
            }
        }
    };
    dfs(0);
}
