/**
 * @param {number} n
 * @param {number[][]} edges
 * @return {number}
 */
var numberOfEdgesAdded = function (n, edges) {
    const parent = new Int32Array(n);
    const parity = new Uint8Array(n);
    const rank = new Uint8Array(n);

    for (let i = 0; i < n; i++) {
        parent[i] = i;
    }

    function find(x) {
        if (parent[x] === x) return x;
        const p = parent[x];
        parent[x] = find(p);
        parity[x] ^= parity[p];
        return parent[x];
    }

    let count = 0;

    for (let i = 0; i < edges.length; i++) {
        const u = edges[i][0];
        const v = edges[i][1];
        const w = edges[i][2];

        const rootU = find(u);
        const rootV = find(v);

        if (rootU === rootV) {
            if ((parity[u] ^ parity[v]) === w) {
                count++;
            }
        } else {
            if (rank[rootU] < rank[rootV]) {
                parent[rootU] = rootV;
                parity[rootU] = parity[u] ^ parity[v] ^ w;
            } else {
                parent[rootV] = rootU;
                parity[rootV] = parity[u] ^ parity[v] ^ w;
                if (rank[rootU] === rank[rootV]) {
                    rank[rootU]++;
                }
            }
            count++;
        }
    }

    return count;
};
