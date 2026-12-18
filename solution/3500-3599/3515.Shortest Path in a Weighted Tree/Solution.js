/**
 * @param {number} n
 * @param {number[][]} edges
 * @param {number[][]} queries
 * @return {number[]}
 */
var treeQueries = function (n, edges, queries) {
    const head = new Int32Array(n + 1).fill(-1);
    const to = new Int32Array(2 * n);
    const weight = new Int32Array(2 * n);
    const nxt = new Int32Array(2 * n);
    let edgeCnt = 0;

    for (let i = 0; i < edges.length; i++) {
        const u = edges[i][0],
            v = edges[i][1],
            w = edges[i][2];
        to[edgeCnt] = v;
        weight[edgeCnt] = w;
        nxt[edgeCnt] = head[u];
        head[u] = edgeCnt++;

        to[edgeCnt] = u;
        weight[edgeCnt] = w;
        nxt[edgeCnt] = head[v];
        head[v] = edgeCnt++;
    }

    const tin = new Int32Array(n + 1);
    const tout = new Int32Array(n + 1);
    const depth = new Int32Array(n + 1);
    const edgeWeight = new Int32Array(n + 1);
    const parent = new Int32Array(n + 1);
    const initialDist = new Int32Array(n + 1);

    const currEdge = new Int32Array(head);
    const stack = new Int32Array(n + 1);
    let top = 0;
    stack[top] = 1;
    let timer = 1;
    tin[1] = 1;

    while (top >= 0) {
        const u = stack[top];
        const e = currEdge[u];
        if (e !== -1) {
            currEdge[u] = nxt[e];
            const v = to[e];
            const w = weight[e];
            if (v !== parent[u]) {
                parent[v] = u;
                depth[v] = depth[u] + 1;
                edgeWeight[v] = w;
                initialDist[v] = initialDist[u] + w;
                tin[v] = ++timer;
                stack[++top] = v;
            }
        } else {
            tout[u] = timer;
            top--;
        }
    }

    const bit = new Int32Array(n + 2);

    let qCount = 0;
    for (let i = 0; i < queries.length; i++) {
        if (queries[i][0] === 2) qCount++;
    }

    const ans = new Int32Array(qCount);
    let ansIdx = 0;

    for (let i = 0; i < queries.length; i++) {
        const q = queries[i];
        if (q[0] === 1) {
            const u = q[1],
                v = q[2],
                wNew = q[3];
            const c = depth[u] > depth[v] ? u : v;
            const delta = wNew - edgeWeight[c];
            edgeWeight[c] = wNew;

            for (let idx = tin[c]; idx <= n + 1; idx += idx & -idx) bit[idx] += delta;
            for (let idx = tout[c] + 1; idx <= n + 1; idx += idx & -idx) bit[idx] -= delta;
        } else {
            const x = q[1];
            let sum = 0;
            for (let idx = tin[x]; idx > 0; idx -= idx & -idx) sum += bit[idx];
            ans[ansIdx++] = initialDist[x] + sum;
        }
    }

    return Array.from(ans);
};
