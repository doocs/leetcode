function findPermutationDifference(s: string, t: string): number {
    const pos = Array.from({ length: 26 }, () => [] as number[]);
    for (const [i, c] of [...t].entries()) {
        pos[c.charCodeAt(0) - 97].push(i);
    }
    const idx = Array(26).fill(0);
    let ans = 0;
    for (const [i, c] of [...s].entries()) {
        const k = c.charCodeAt(0) - 97;
        const j = pos[k][idx[k]++];
        ans += Math.abs(i - j);
    }
    return ans;
}
