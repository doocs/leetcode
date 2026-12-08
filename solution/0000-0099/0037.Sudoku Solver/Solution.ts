type Board = string[][];

const solveSudoku = (board: Board): void => {
    const n = 3;
    const N = n * n;
    const FULL_MASK = (1 << (N + 1)) - 2; // bits 1..9 set

    // Use bitmasks instead of arrays for O(1) checks with less memory
    const rows: number[] = new Array(N).fill(0);
    const cols: number[] = new Array(N).fill(0);
    const boxes: number[] = new Array(N).fill(0);

    // Precompute box index and bit for each cell
    const boxIndex = (row: number, col: number): number => ((row / n) | 0) * n + ((col / n) | 0);

    // Track empty cells to avoid scanning filled cells during backtracking
    const emptyCells: Array<[number, number]> = [];

    // Initialize constraints
    for (let r = 0; r < N; r++) {
        for (let c = 0; c < N; c++) {
            const val = board[r][c];
            if (val === '.') {
                emptyCells.push([r, c]);
            } else {
                const d = Number(val);
                const bit = 1 << d;
                rows[r] |= bit;
                cols[c] |= bit;
                boxes[boxIndex(r, c)] |= bit;
            }
        }
    }

    const couldPlace = (d: number, row: number, col: number): boolean => {
        const bit = 1 << d;
        return (
            (rows[row] & bit) === 0 &&
            (cols[col] & bit) === 0 &&
            (boxes[boxIndex(row, col)] & bit) === 0
        );
    };

    const placeNumber = (d: number, row: number, col: number): void => {
        const bit = 1 << d;
        rows[row] |= bit;
        cols[col] |= bit;
        boxes[boxIndex(row, col)] |= bit;
        board[row][col] = String(d);
    };

    const removeNumber = (d: number, row: number, col: number): void => {
        const bit = ~(1 << d);
        rows[row] &= bit;
        cols[col] &= bit;
        boxes[boxIndex(row, col)] &= bit;
        board[row][col] = '.';
    };

    /**
     * Pick the next empty cell with the fewest candidates (MRV heuristic).
     * This drastically reduces branching factor and search time.
     */
    const findBestCell = (): [number, number, number] | null => {
        let bestRow = -1;
        let bestCol = -1;
        let bestMask = 0;
        let bestCount = N + 1;

        for (let i = 0; i < emptyCells.length; i++) {
            const [r, c] = emptyCells[i];
            if (board[r][c] !== '.') continue;

            const used = rows[r] | cols[c] | boxes[boxIndex(r, c)];
            const candidates = FULL_MASK & ~used;
            const count = popcount(candidates);

            if (count === 0) return [r, c, 0]; // dead end, fail fast
            if (count < bestCount) {
                bestCount = count;
                bestRow = r;
                bestCol = c;
                bestMask = candidates;
                if (count === 1) break; // can't do better
            }
        }

        if (bestRow === -1) return null; // solved
        return [bestRow, bestCol, bestMask];
    };

    const popcount = (x: number): number => {
        let count = 0;
        while (x) {
            x &= x - 1;
            count++;
        }
        return count;
    };

    const backtrack = (): boolean => {
        const next = findBestCell();
        if (next === null) return true; // all cells filled

        const [row, col, mask] = next;
        if (mask === 0) return false;

        let bits = mask;
        while (bits) {
            const bit = bits & -bits;
            bits ^= bit;
            const d = 31 - Math.clz32(bit); // extract digit from bit

            placeNumber(d, row, col);
            if (backtrack()) return true;
            removeNumber(d, row, col);
        }

        return false;
    };

    backtrack();
};
