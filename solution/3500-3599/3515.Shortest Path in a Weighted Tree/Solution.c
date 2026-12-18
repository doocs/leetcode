typedef struct {
    int u, v, w, index;
} Edge;

typedef struct {
    int to, weight, edge_idx;
} Neighbor;

typedef struct {
    Neighbor* neighbors;
    int size, capacity;
} AdjList;

typedef struct {
    int l, r, edge_idx;
} Interval;

typedef struct {
    int* tree;
    int* lazy;
    int n;
} LazySegTree;

static void init_seg_tree(LazySegTree* st, int n) {
    st->n = n;
    st->tree = (int*) calloc(4 * n + 1, sizeof(int));
    st->lazy = (int*) calloc(4 * n + 1, sizeof(int));
}

static void push(LazySegTree* st, int node) {
    if (st->lazy[node] != 0) {
        int left = 2 * node, right = 2 * node + 1;
        st->tree[left] += st->lazy[node];
        st->lazy[left] += st->lazy[node];
        st->tree[right] += st->lazy[node];
        st->lazy[right] += st->lazy[node];
        st->lazy[node] = 0;
    }
}

static void update_range(LazySegTree* st, int node, int l, int r, int ql, int qr, int val) {
    if (ql > r || qr < l) return;
    if (ql <= l && r <= qr) {
        st->tree[node] += val;
        st->lazy[node] += val;
        return;
    }
    push(st, node);
    int mid = l + (r - l) / 2;
    update_range(st, 2 * node, l, mid, ql, qr, val);
    update_range(st, 2 * node + 1, mid + 1, r, ql, qr, val);
    st->tree[node] = st->tree[2 * node] < st->tree[2 * node + 1] ? st->tree[2 * node] : st->tree[2 * node + 1];
}

static int query_point(LazySegTree* st, int node, int l, int r, int idx) {
    if (l == r) return st->tree[node];
    push(st, node);
    int mid = l + (r - l) / 2;
    if (idx <= mid) return query_point(st, 2 * node, l, mid, idx);
    return query_point(st, 2 * node + 1, mid + 1, r, idx);
}

static void dfs(int u, int p, int edge_idx, int w, AdjList* adj, Interval* intervals, int* timer, int* parent_edge, int* depth, int* parent_node) {
    int entry = ++(*timer);
    intervals[edge_idx].l = entry;
    for (int i = 0; i < adj[u].size; i++) {
        Neighbor nb = adj[u].neighbors[i];
        if (nb.to != p) {
            parent_edge[nb.to] = nb.edge_idx;
            depth[nb.to] = depth[u] + 1;
            parent_node[nb.to] = u;
            dfs(nb.to, u, nb.edge_idx, nb.weight, adj, intervals, timer, parent_edge, depth, parent_node);
        }
    }
    intervals[edge_idx].r = *timer;
}

int* treeQueries(int n, int** edges, int edgesSize, int* edgesColSize, int** queries, int queriesSize, int* queriesColSize, int* returnSize) {
    AdjList* adj = (AdjList*) malloc((n + 1) * sizeof(AdjList));
    for (int i = 1; i <= n; i++) {
        adj[i].size = 0;
        adj[i].capacity = 2;
        adj[i].neighbors = (Neighbor*) malloc(2 * sizeof(Neighbor));
    }

    Edge* edge_list = (Edge*) malloc(edgesSize * sizeof(Edge));
    for (int i = 0; i < edgesSize; i++) {
        int u = edges[i][0], v = edges[i][1], w = edges[i][2];
        edge_list[i] = (Edge) {u, v, w, i};

        if (adj[u].size >= adj[u].capacity) {
            adj[u].capacity *= 2;
            adj[u].neighbors = (Neighbor*) realloc(adj[u].neighbors, adj[u].capacity * sizeof(Neighbor));
        }
        adj[u].neighbors[adj[u].size++] = (Neighbor) {v, w, i};

        if (adj[v].size >= adj[v].capacity) {
            adj[v].capacity *= 2;
            adj[v].neighbors = (Neighbor*) realloc(adj[v].neighbors, adj[v].capacity * sizeof(Neighbor));
        }
        adj[v].neighbors[adj[v].size++] = (Neighbor) {u, w, i};
    }

    Interval* intervals = (Interval*) malloc(edgesSize * sizeof(Interval));
    int* parent_edge = (int*) malloc((n + 1) * sizeof(int));
    int* depth = (int*) calloc(n + 1, sizeof(int));
    int* parent_node = (int*) calloc((n + 1), sizeof(int));
    int timer = 0;

    for (int i = 0; i < adj[1].size; i++) {
        Neighbor nb = adj[1].neighbors[i];
        parent_edge[nb.to] = nb.edge_idx;
        depth[nb.to] = 1;
        parent_node[nb.to] = 1;
        dfs(nb.to, 1, nb.edge_idx, nb.weight, adj, intervals, &timer, parent_edge, depth, parent_node);
    }

    LazySegTree st;
    init_seg_tree(&st, n);

    for (int i = 0; i < edgesSize; i++) {
        update_range(&st, 1, 1, n, intervals[i].l, intervals[i].r, edge_list[i].w);
    }

    int* ans = (int*) malloc(queriesSize * sizeof(int));
    int ans_size = 0;

    for (int q = 0; q < queriesSize; q++) {
        if (queries[q][0] == 1) {
            int u = queries[q][1], v = queries[q][2], new_w = queries[q][3];
            int edge_idx = -1;
            for (int i = 0; i < adj[u].size; i++) {
                if (adj[u].neighbors[i].to == v) {
                    edge_idx = adj[u].neighbors[i].edge_idx;
                    break;
                }
            }
            int diff = new_w - edge_list[edge_idx].w;
            edge_list[edge_idx].w = new_w;
            update_range(&st, 1, 1, n, intervals[edge_idx].l, intervals[edge_idx].r, diff);
        } else {
            int x = queries[q][1];
            if (x == 1) {
                ans[ans_size++] = 0;
            } else {
                int edge_idx = parent_edge[x];
                ans[ans_size++] = query_point(&st, 1, 1, n, intervals[edge_idx].l);
            }
        }
    }

    free(adj);
    free(edge_list);
    free(intervals);
    free(parent_edge);
    free(depth);
    free(parent_node);
    free(st.tree);
    free(st.lazy);

    *returnSize = ans_size;
    return ans;
}