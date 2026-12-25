/**
 * @param {number[][]} edges
 * @param {number[]} values
 * @return {number}
 */
var minActivationCost = function (edges, values) {
    const n = values.length;
    const parity = new Uint8Array(n);
    for (let i = 0; i < n; i++) {
        let x = values[i];
        x ^= x >>> 16;
        x ^= x >>> 8;
        x ^= x >>> 4;
        x ^= x >>> 2;
        x ^= x >>> 1;
        parity[i] = x & 1;
    }

    const INF = 2000000001;
    const best = new Int32Array(n);
    best.fill(INF);

    let ans = INF;

    for (let i = 0; i < edges.length; i++) {
        const edge = edges[i];
        const u = edge[0];
        const v = edge[1];
        const cost = edge[2];

        if (cost >= ans) continue;

        const pu = parity[u];
        const pv = parity[v];

        if (pu === pv) {
            ans = cost;
        } else {
            const center = pu === 0 ? u : v;
            const b = best[center];
            if (b !== INF) {
                const total = b + cost;
                if (total < ans) {
                    ans = total;
                }
            }
            if (cost < b) {
                best[center] = cost;
            }
        }
    }

    return ans === INF ? -1 : ans;
};

var minCost = minActivationCost;
