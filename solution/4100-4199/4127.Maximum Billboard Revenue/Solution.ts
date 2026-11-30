function maxRevenue(positions: number[], revenue: number[], gap: number, boost: number): number {
    const n = positions.length;
    const left = new Array(n + 1).fill(0);
    const right = new Array(n + 1).fill(0);

    for (let i = 0; i < n; i++) {
        const k = _.sortedIndex(positions, positions[i] - gap + 1);
        left[i + 1] = Math.max(left[i], left[k] + revenue[i]);
    }

    for (let i = n - 1; i >= 0; i--) {
        const k = _.sortedIndex(positions, positions[i] + gap);
        right[i] = Math.max(right[i + 1], revenue[i] + right[k]);
    }

    let ans = left[n];
    for (let i = 0; i < n; i++) {
        const l = _.sortedIndex(positions, positions[i] - gap * 2 + 1);
        const r = _.sortedIndex(positions, positions[i] + gap * 2);
        ans = Math.max(ans, left[l] + boost * revenue[i] + right[r]);
    }

    return ans;
}
