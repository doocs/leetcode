function maxScore(events: number[][], transitionCost: number[][], decay: number[]): number {
    const n = events.length;
    const inf = Infinity;
    const f: number[][][] = Array.from({ length: n }, () =>
        Array.from({ length: 3 }, () => Array(n + 1).fill(-inf)),
    );
    for (let cur = 0; cur < 3; cur++) {
        f[0][cur][1] = events[0][cur];
    }
    for (let i = 1; i < n; i++) {
        for (let cur = 0; cur < 3; cur++) {
            for (let prev = 0; prev < 3; prev++) {
                if (cur !== prev) {
                    const best = Math.max(...f[i - 1][prev].slice(1, i + 1));
                    const score = events[i][cur] - transitionCost[prev][cur];
                    f[i][cur][1] = Math.max(f[i][cur][1], best + score);
                } else {
                    for (let k = 1; k <= i; k++) {
                        const score = events[i][cur] - decay[cur] * k;
                        f[i][cur][k + 1] = Math.max(f[i][cur][k + 1], f[i - 1][cur][k] + score);
                    }
                }
            }
        }
    }
    let ans = -inf;
    for (let cur = 0; cur < 3; cur++) {
        ans = Math.max(ans, ...f[n - 1][cur].slice(1, n + 1));
    }
    return ans;
}
