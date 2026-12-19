#include <stdlib.h>
#include <string.h>

static void update(int* bit, int n, int x, int delta) {
    while (x <= n) {
        bit[x] += delta;
        x += x & -x;
    }
}

static int query(const int* bit, int x) {
    int s = 0;
    while (x > 0) {
        s += bit[x];
        x -= x & -x;
    }
    return s;
}

int* treeQueries(int n, int** edges, int edgesSize, int* edgesColSize, int** queries, int queriesSize,
    int* queriesColSize, int* returnSize) {
    int* head = (int*) malloc((n + 1) * sizeof(int));
    int* to = (int*) malloc(2 * n * sizeof(int));
    int* weight = (int*) malloc(2 * n * sizeof(int));
    int* nxt = (int*) malloc(2 * n * sizeof(int));
    for (int i = 0; i <= n; ++i) {
        head[i] = -1;
    }

    int edgeCnt = 0;
    for (int i = 0; i < edgesSize; ++i) {
        int u = edges[i][0], v = edges[i][1], w = edges[i][2];
        to[edgeCnt] = v;
        weight[edgeCnt] = w;
        nxt[edgeCnt] = head[u];
        head[u] = edgeCnt++;

        to[edgeCnt] = u;
        weight[edgeCnt] = w;
        nxt[edgeCnt] = head[v];
        head[v] = edgeCnt++;
    }

    int* tin = (int*) calloc(n + 1, sizeof(int));
    int* tout = (int*) calloc(n + 1, sizeof(int));
    int* depth = (int*) calloc(n + 1, sizeof(int));
    int* edgeWeight = (int*) calloc(n + 1, sizeof(int));
    int* parent = (int*) calloc(n + 1, sizeof(int));
    int* initialDist = (int*) calloc(n + 1, sizeof(int));
    int* currEdge = (int*) malloc((n + 1) * sizeof(int));
    memcpy(currEdge, head, (n + 1) * sizeof(int));

    int* stack = (int*) malloc((n + 1) * sizeof(int));
    int top = 0;
    stack[top] = 1;
    int timer = 1;
    tin[1] = 1;

    while (top >= 0) {
        int u = stack[top];
        int e = currEdge[u];
        if (e != -1) {
            currEdge[u] = nxt[e];
            int v = to[e];
            if (v != parent[u]) {
                parent[v] = u;
                depth[v] = depth[u] + 1;
                edgeWeight[v] = weight[e];
                initialDist[v] = initialDist[u] + weight[e];
                ++timer;
                tin[v] = timer;
                stack[++top] = v;
            }
        } else {
            tout[u] = timer;
            --top;
        }
    }

    int* bit = (int*) calloc(n + 2, sizeof(int));
    int* ans = (int*) malloc((queriesSize > 0 ? queriesSize : 1) * sizeof(int));
    int ansSize = 0;

    for (int qi = 0; qi < queriesSize; ++qi) {
        if (queries[qi][0] == 1) {
            int u = queries[qi][1], v = queries[qi][2], wNew = queries[qi][3];
            int c = depth[u] > depth[v] ? u : v;
            int delta = wNew - edgeWeight[c];
            edgeWeight[c] = wNew;
            update(bit, n + 1, tin[c], delta);
            update(bit, n + 1, tout[c] + 1, -delta);
        } else {
            int x = queries[qi][1];
            ans[ansSize++] = initialDist[x] + query(bit, tin[x]);
        }
    }

    *returnSize = ansSize;
    free(head);
    free(to);
    free(weight);
    free(nxt);
    free(tin);
    free(tout);
    free(depth);
    free(edgeWeight);
    free(parent);
    free(initialDist);
    free(currEdge);
    free(stack);
    free(bit);
    return ans;
}
