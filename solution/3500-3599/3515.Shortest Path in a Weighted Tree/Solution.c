#include <stdlib.h>
#include <string.h>

static void bit_add(int* bit, int n, int idx, int val) {
    while (idx <= n) {
        bit[idx] += val;
        idx += idx & -idx;
    }
}

static int bit_query(const int* bit, int idx) {
    int s = 0;
    while (idx > 0) {
        s += bit[idx];
        idx -= idx & -idx;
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

    int edge_cnt = 0;
    for (int i = 0; i < edgesSize; ++i) {
        int u = edges[i][0], v = edges[i][1], w = edges[i][2];
        to[edge_cnt] = v;
        weight[edge_cnt] = w;
        nxt[edge_cnt] = head[u];
        head[u] = edge_cnt++;

        to[edge_cnt] = u;
        weight[edge_cnt] = w;
        nxt[edge_cnt] = head[v];
        head[v] = edge_cnt++;
    }

    int* tin = (int*) calloc(n + 1, sizeof(int));
    int* tout = (int*) calloc(n + 1, sizeof(int));
    int* depth = (int*) calloc(n + 1, sizeof(int));
    int* edge_weight = (int*) calloc(n + 1, sizeof(int));
    int* parent = (int*) calloc(n + 1, sizeof(int));
    int* initial_dist = (int*) calloc(n + 1, sizeof(int));
    int* curr_edge = (int*) malloc((n + 1) * sizeof(int));
    memcpy(curr_edge, head, (n + 1) * sizeof(int));

    int* stack = (int*) malloc((n + 1) * sizeof(int));
    int top = 0;
    stack[top] = 1;
    int timer = 1;
    tin[1] = 1;

    while (top >= 0) {
        int u = stack[top];
        int e = curr_edge[u];
        if (e != -1) {
            curr_edge[u] = nxt[e];
            int v = to[e];
            if (v != parent[u]) {
                parent[v] = u;
                depth[v] = depth[u] + 1;
                edge_weight[v] = weight[e];
                initial_dist[v] = initial_dist[u] + weight[e];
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
    int ans_size = 0;

    for (int qi = 0; qi < queriesSize; ++qi) {
        if (queries[qi][0] == 1) {
            int u = queries[qi][1], v = queries[qi][2], w_new = queries[qi][3];
            int c = depth[u] > depth[v] ? u : v;
            int delta = w_new - edge_weight[c];
            edge_weight[c] = w_new;
            bit_add(bit, n + 1, tin[c], delta);
            bit_add(bit, n + 1, tout[c] + 1, -delta);
        } else {
            int x = queries[qi][1];
            ans[ans_size++] = initial_dist[x] + bit_query(bit, tin[x]);
        }
    }

    *returnSize = ans_size;
    free(head);
    free(to);
    free(weight);
    free(nxt);
    free(tin);
    free(tout);
    free(depth);
    free(edge_weight);
    free(parent);
    free(initial_dist);
    free(curr_edge);
    free(stack);
    free(bit);
    return ans;
}
