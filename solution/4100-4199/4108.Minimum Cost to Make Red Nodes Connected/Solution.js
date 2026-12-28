/**
 * @param {number} n
 * @param {string} colors
 * @param {number[][]} edges
 * @return {number}
 */
var minCost = function (n, colors, edges) {
    if (n === 1) return 0;

    const m = 2 * (n - 1);
    const head = new Int32Array(n).fill(-1);
    const to = new Int32Array(m);
    const nxt = new Int32Array(m);
    let edgeCnt = 0;

    for (let i = 0; i < edges.length; i++) {
        const u = edges[i][0];
        const v = edges[i][1];

        to[edgeCnt] = v;
        nxt[edgeCnt] = head[u];
        head[u] = edgeCnt++;

        to[edgeCnt] = u;
        nxt[edgeCnt] = head[v];
        head[v] = edgeCnt++;
    }

    const order = new Int32Array(n);
    const parent = new Int32Array(n);
    parent[0] = -1;
    let headQ = 0,
        tailQ = 0;
    order[tailQ++] = 0;

    while (headQ < tailQ) {
        const u = order[headQ++];
        for (let e = head[u]; e !== -1; e = nxt[e]) {
            const v = to[e];
            if (v !== parent[u]) {
                parent[v] = u;
                order[tailQ++] = v;
            }
        }
    }

    const size = new Int32Array(n).fill(1);
    const sum0 = new Float64Array(n);
    const sum1 = new Float64Array(n);
    const INF = 1e16;
    const minDiff = new Float64Array(n).fill(INF);

    for (let i = n - 1; i >= 0; i--) {
        const u = order[i];
        const sz = size[u];
        const isRed = colors.charCodeAt(u) === 82; // 'R'
        const makeRed = isRed ? 0 : sz;
        const makeBlue = isRed ? sz : 0;

        const dp0 = makeBlue + sum0[u];
        const dp1 = makeRed + sum1[u];
        const dp2 = minDiff[u] < INF ? dp0 + minDiff[u] : INF;

        if (u === 0) {
            return Math.min(dp0, dp1, dp2);
        }

        const p = parent[u];
        size[p] += sz;
        sum0[p] += dp0;
        sum1[p] += Math.min(dp0, dp1);
        const diff = Math.min(dp1, dp2) - dp0;
        if (diff < minDiff[p]) {
            minDiff[p] = diff;
        }
    }

    return 0;
};
