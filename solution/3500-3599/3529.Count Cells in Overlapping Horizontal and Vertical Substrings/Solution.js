/**
 * @param {character[][]} grid
 * @param {string} pattern
 * @return {number}
 */
var countCells = function (grid, pattern) {
    const m = grid.length;
    const n = grid[0].length;
    const L = pattern.length;
    const mn = m * n;
    if (L > mn) return 0;

    // 1. Compute KMP pi array for pattern
    const pi = new Int32Array(L);
    for (let i = 1, j = 0; i < L; ++i) {
        while (j > 0 && pattern.charCodeAt(i) !== pattern.charCodeAt(j)) {
            j = pi[j - 1];
        }
        if (pattern.charCodeAt(i) === pattern.charCodeAt(j)) {
            ++j;
        }
        pi[i] = j;
    }

    // 2. Horizontal KMP stream
    const horiz = new Uint8Array(mn);
    let j = 0;
    for (let r = 0; r < m; ++r) {
        const rOffset = r * n;
        for (let c = 0; c < n; ++c) {
            const code = grid[r][c].charCodeAt(0);
            while (j > 0 && code !== pattern.charCodeAt(j)) {
                j = pi[j - 1];
            }
            if (code === pattern.charCodeAt(j)) {
                ++j;
            }
            if (j === L) {
                horiz[rOffset + c] = 1;
                j = pi[j - 1];
            }
        }
    }

    // Horizontal backward coverage sweep
    let rem = 0;
    for (let i = mn - 1; i >= 0; --i) {
        if (horiz[i] === 1) rem = Math.max(rem, L);
        horiz[i] = rem > 0 ? 1 : 0;
        if (rem > 0) --rem;
    }

    // 3. Vertical KMP stream
    const vert = new Uint8Array(mn);
    j = 0;
    for (let c = 0; c < n; ++c) {
        const cOffset = c * m;
        for (let r = 0; r < m; ++r) {
            const code = grid[r][c].charCodeAt(0);
            while (j > 0 && code !== pattern.charCodeAt(j)) {
                j = pi[j - 1];
            }
            if (code === pattern.charCodeAt(j)) {
                ++j;
            }
            if (j === L) {
                vert[cOffset + r] = 1;
                j = pi[j - 1];
            }
        }
    }

    // Vertical backward coverage sweep and intersection check
    let ans = 0;
    rem = 0;
    for (let i = mn - 1; i >= 0; --i) {
        if (vert[i] === 1) rem = Math.max(rem, L);
        if (rem > 0) {
            const c = Math.floor(i / m);
            const r = i % m;
            if (horiz[r * n + c] === 1) {
                ans++;
            }
            --rem;
        }
    }

    return ans;
};
