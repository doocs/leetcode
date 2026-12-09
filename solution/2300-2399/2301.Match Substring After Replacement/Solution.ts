function matchReplacement(s: string, sub: string, mappings: string[][]): boolean {
    const canMap: Uint8Array[] = Array.from({ length: 128 }, () => new Uint8Array(128));
    for (let c = 0; c < 128; ++c) {
        canMap[c][c] = 1;
    }
    for (const [oldChar, newChar] of mappings) {
        canMap[oldChar.charCodeAt(0)][newChar.charCodeAt(0)] = 1;
    }

    const n = s.length,
        m = sub.length;
    for (let i = 0; i <= n - m; ++i) {
        let j = 0;
        while (j < m && canMap[sub.charCodeAt(j)][s.charCodeAt(i + j)]) {
            ++j;
        }
        if (j === m) return true;
    }
    return false;
}
