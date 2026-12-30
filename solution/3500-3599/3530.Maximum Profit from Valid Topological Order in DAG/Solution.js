/**
 * @param {number} n
 * @param {number[][]} edges
 * @param {number[]} score
 * @return {number}
 */
var maxProfit = function (n, edges, score) {
    if (edges.length === 0) {
        score.sort((a, b) => a - b);
        let profit = 0;
        for (let i = 0; i < n; ++i) {
            profit += score[i] * (i + 1);
        }
        return profit;
    }

    const req = new Uint32Array(n);
    for (let i = 0; i < edges.length; ++i) {
        req[edges[i][1]] |= 1 << edges[i][0];
    }
    for (let k = 0; k < n; ++k) {
        for (let i = 0; i < n; ++i) {
            if ((req[i] >> k) & 1) {
                req[i] |= req[k];
            }
        }
    }

    function popcount(v) {
        v = v - ((v >>> 1) & 0x55555555);
        v = (v & 0x33333333) + ((v >>> 2) & 0x33333333);
        return (((v + (v >>> 4)) & 0x0f0f0f0f) * 0x01010101) >>> 24;
    }

    function ctz(v) {
        return v ? 31 - Math.clz32(v & -v) : 32;
    }

    const groups = new Uint32Array(n);
    for (let i = 0; i < n; ++i) {
        groups[popcount(req[i])] |= 1 << i;
    }

    const weight = new Int32Array(n);
    const deps = new Uint32Array(n);
    const bit = new Uint32Array(n);

    let rank = 0;
    for (let count = 0; count < n; ++count) {
        for (let x = groups[count]; x !== 0; x = (x & (x - 1)) >>> 0) {
            const i = ctz(x);
            bit[i] = 1 << rank;
            weight[rank] = score[i];
            for (let y = req[i]; y !== 0; y = (y & (y - 1)) >>> 0) {
                deps[rank] |= bit[ctz(y)];
            }
            ++rank;
        }
    }

    const dp = new Int32Array(1 << n);
    const required = new Uint32Array(33);
    const all = (1 << n) - 1;

    let visited = 0;
    let last = 0;

    while (visited !== all) {
        const i = ctz(~visited >>> 0);
        const higher = (last & (visited + 1)) >>> 0;
        required[i] = deps[i] | required[ctz(higher)];
        last = (higher | (1 << i)) >>> 0;
        visited = (last | required[i]) >>> 0;

        let best = 0;
        const pos = popcount(visited);
        for (let x = last; x !== 0; x = (x & (x - 1)) >>> 0) {
            const j = ctz(x);
            const previous = visited ^ (1 << j);
            const val = dp[previous] + weight[j] * pos;
            if (val > best) best = val;
        }
        dp[visited] = best;
    }

    return dp[all];
};
