function matchReplacement(s: string, sub: string, mappings: string[][]): boolean {
    const d: boolean[][] = Array.from({ length: 128 }, () => Array(128).fill(false));
    for (const e of mappings) {
        d[e[0].charCodeAt(0)][e[1].charCodeAt(0)] = true;
    }
    const m = s.length;
    const n = sub.length;
    for (let i = 0; i < m - n + 1; ++i) {
        let ok = true;
        for (let j = 0; j < n && ok; ++j) {
            const a = s.charCodeAt(i + j);
            const b = sub.charCodeAt(j);
            if (a !== b && !d[b][a]) {
                ok = false;
            }
        }
        if (ok) {
            return true;
        }
    }
    return false;
}
