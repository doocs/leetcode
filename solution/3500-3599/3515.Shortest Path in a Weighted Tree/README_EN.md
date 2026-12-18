---
comments: true
difficulty: Hard
rating: 2312
source: Biweekly Contest 154 Q4
tags:
    - Tree
    - Depth-First Search
    - Binary Indexed Tree
    - Segment Tree
    - Array
---

<!-- problem:start -->

# [3515. Shortest Path in a Weighted Tree](https://leetcode.com/problems/shortest-path-in-a-weighted-tree)

[中文文档](/solution/3500-3599/3515.Shortest%20Path%20in%20a%20Weighted%20Tree/README.md)

## Description

<!-- description:start -->

<p>You are given an integer <code>n</code> and an undirected, weighted tree rooted at node 1 with <code>n</code> nodes numbered from 1 to <code>n</code>. This is represented by a 2D array <code>edges</code> of length <code>n - 1</code>, where <code>edges[i] = [u<sub>i</sub>, v<sub>i</sub>, w<sub>i</sub>]</code> indicates an undirected edge from node <code>u<sub>i</sub></code> to <code>v<sub>i</sub></code> with weight <code>w<sub>i</sub></code>.</p>

<p>You are also given a 2D integer array <code>queries</code> of length <code>q</code>, where each <code>queries[i]</code> is either:</p>

<ul>
	<li><code>[1, u, v, w&#39;]</code> &ndash; <strong>Update</strong> the weight of the edge between nodes <code>u</code> and <code>v</code> to <code>w&#39;</code>, where <code>(u, v)</code> is guaranteed to be an edge present in <code>edges</code>.</li>
	<li><code>[2, x]</code> &ndash; <strong>Compute</strong> the <strong>shortest</strong> path distance from the root node 1 to node <code>x</code>.</li>
</ul>

<p>Return an integer array <code>answer</code>, where <code>answer[i]</code> is the <strong>shortest</strong> path distance from node 1 to <code>x</code> for the <code>i<sup>th</sup></code> query of <code>[2, x]</code>.</p>

<p>&nbsp;</p>
<p><strong class="example">Example 1:</strong></p>

<div class="example-block">
<p><strong>Input:</strong> <span class="example-io">n = 2, edges = [[1,2,7]], queries = [[2,2],[1,1,2,4],[2,2]]</span></p>

<p><strong>Output:</strong> <span class="example-io">[7,4]</span></p>

<p><strong>Explanation:</strong></p>

<p><img src="https://fastly.jsdelivr.net/gh/doocs/leetcode@main/solution/3500-3599/3515.Shortest%20Path%20in%20a%20Weighted%20Tree/images/screenshot-2025-03-13-at-133524.png" style="width: 200px; height: 75px;" /></p>

<ul>
	<li>Query <code>[2, 2]</code>: The shortest path from root node 1 to node 2 is 7.</li>
	<li>Query <code>[1, 1, 2, 4]</code>: The weight of edge <code>(1, 2)</code> changes from 7 to 4.</li>
	<li>Query <code>[2, 2]</code>: The shortest path from root node 1 to node 2 is 4.</li>
</ul>
</div>

<p><strong class="example">Example 2:</strong></p>

<div class="example-block">
<p><strong>Input:</strong> <span class="example-io">n = 3, edges = [[1,2,2],[1,3,4]], queries = [[2,1],[2,3],[1,1,3,7],[2,2],[2,3]]</span></p>

<p><strong>Output:</strong> <span class="example-io">[0,4,2,7]</span></p>

<p><strong>Explanation:</strong></p>

<p><img src="https://fastly.jsdelivr.net/gh/doocs/leetcode@main/solution/3500-3599/3515.Shortest%20Path%20in%20a%20Weighted%20Tree/images/screenshot-2025-03-13-at-132247.png" style="width: 180px; height: 141px;" /></p>

<ul>
	<li>Query <code>[2, 1]</code>: The shortest path from root node 1 to node 1 is 0.</li>
	<li>Query <code>[2, 3]</code>: The shortest path from root node 1 to node 3 is 4.</li>
	<li>Query <code>[1, 1, 3, 7]</code>: The weight of edge <code>(1, 3)</code> changes from 4 to 7.</li>
	<li>Query <code>[2, 2]</code>: The shortest path from root node 1 to node 2 is 2.</li>
	<li>Query <code>[2, 3]</code>: The shortest path from root node 1 to node 3 is 7.</li>
</ul>
</div>

<p><strong class="example">Example 3:</strong></p>

<div class="example-block">
<p><strong>Input:</strong> <span class="example-io">n = 4, edges = [[1,2,2],[2,3,1],[3,4,5]], queries = [[2,4],[2,3],[1,2,3,3],[2,2],[2,3]]</span></p>

<p><strong>Output:</strong> [8,3,2,5]</p>

<p><strong>Explanation:</strong></p>

<p><img src="https://fastly.jsdelivr.net/gh/doocs/leetcode@main/solution/3500-3599/3515.Shortest%20Path%20in%20a%20Weighted%20Tree/images/screenshot-2025-03-13-at-133306.png" style="width: 400px; height: 85px;" /></p>

<ul>
	<li>Query <code>[2, 4]</code>: The shortest path from root node 1 to node 4 consists of edges <code>(1, 2)</code>, <code>(2, 3)</code>, and <code>(3, 4)</code> with weights <code>2 + 1 + 5 = 8</code>.</li>
	<li>Query <code>[2, 3]</code>: The shortest path from root node 1 to node 3 consists of edges <code>(1, 2)</code> and <code>(2, 3)</code> with weights <code>2 + 1 = 3</code>.</li>
	<li>Query <code>[1, 2, 3, 3]</code>: The weight of edge <code>(2, 3)</code> changes from 1 to 3.</li>
	<li>Query <code>[2, 2]</code>: The shortest path from root node 1 to node 2 is 2.</li>
	<li>Query <code>[2, 3]</code>: The shortest path from root node 1 to node 3 consists of edges <code>(1, 2)</code> and <code>(2, 3)</code> with updated weights <code>2 + 3 = 5</code>.</li>
</ul>
</div>

<p>&nbsp;</p>
<p><strong>Constraints:</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>edges.length == n - 1</code></li>
	<li><code>edges[i] == [u<sub>i</sub>, v<sub>i</sub>, w<sub>i</sub>]</code></li>
	<li><code>1 &lt;= u<sub>i</sub>, v<sub>i</sub> &lt;= n</code></li>
	<li><code>1 &lt;= w<sub>i</sub> &lt;= 10<sup>4</sup></code></li>
	<li>The input is generated such that <code>edges</code> represents a valid tree.</li>
	<li><code>1 &lt;= queries.length == q &lt;= 10<sup>5</sup></code></li>
	<li><code>queries[i].length == 2</code> or <code>4</code>
	<ul>
		<li><code>queries[i] == [1, u, v, w&#39;]</code> or,</li>
		<li><code>queries[i] == [2, x]</code></li>
		<li><code>1 &lt;= u, v, x &lt;= n</code></li>
		<li><code>(u, v)</code> is always an edge from <code>edges</code>.</li>
		<li><code>1 &lt;= w&#39; &lt;= 10<sup>4</sup></code></li>
	</ul>
	</li>
</ul>

<!-- description:end -->

## Solutions

<!-- solution:start -->

### Solution 1

<!-- thinking:start -->

> **Thinking**
>
> Root-to-node distances change with edge updates, and $n,q \le 10^5$ forbid recomputing from the root. The path is unique, so $\textit{dist}(x)$ is the sum of edge weights on the root-to-$x$ path.
>
> On the Euler tour, updating an edge adds a value to a contiguous range; a query is a point read. A Fenwick tree or segment tree maintains it.

<!-- thinking:end -->

<!-- tabs:start -->

#### Python3

```python
class Solution:
    def treeQueries(self, n: int, edges: list[list[int]], queries: list[list[int]]) -> list[int]:
        head = [-1] * (n + 1)
        to = [0] * (2 * n)
        weight = [0] * (2 * n)
        nxt = [0] * (2 * n)
        edge_cnt = 0

        for u, v, w in edges:
            to[edge_cnt] = v
            weight[edge_cnt] = w
            nxt[edge_cnt] = head[u]
            head[u] = edge_cnt
            edge_cnt += 1

            to[edge_cnt] = u
            weight[edge_cnt] = w
            nxt[edge_cnt] = head[v]
            head[v] = edge_cnt
            edge_cnt += 1

        tin = [0] * (n + 1)
        tout = [0] * (n + 1)
        depth = [0] * (n + 1)
        edge_weight = [0] * (n + 1)
        parent = [0] * (n + 1)
        initial_dist = [0] * (n + 1)

        curr_edge = list(head)
        stack = [1]
        timer = 1
        tin[1] = 1

        while stack:
            u = stack[-1]
            e = curr_edge[u]
            if e != -1:
                curr_edge[u] = nxt[e]
                v = to[e]
                w = weight[e]
                if v != parent[u]:
                    parent[v] = u
                    depth[v] = depth[u] + 1
                    edge_weight[v] = w
                    initial_dist[v] = initial_dist[u] + w
                    timer += 1
                    tin[v] = timer
                    stack.append(v)
            else:
                tout[u] = timer
                stack.pop()

        bit = [0] * (n + 2)

        def bit_add(idx: int, val: int):
            while idx <= n + 1:
                bit[idx] += val
                idx += idx & -idx

        def bit_query(idx: int) -> int:
            s = 0
            while idx > 0:
                s += bit[idx]
                idx -= idx & -idx
            return s

        ans = []
        for q in queries:
            if q[0] == 1:
                u, v, w_new = q[1], q[2], q[3]
                c = u if depth[u] > depth[v] else v
                delta = w_new - edge_weight[c]
                edge_weight[c] = w_new
                bit_add(tin[c], delta)
                bit_add(tout[c] + 1, -delta)
            else:
                x = q[1]
                ans.append(initial_dist[x] + bit_query(tin[x]))

        return ans
```

#### Java

```java
class Solution {
    public int[] treeQueries(int n, int[][] edges, int[][] queries) {
        int[] head = new int[n + 1];
        Arrays.fill(head, -1);
        int[] to = new int[2 * n];
        int[] weight = new int[2 * n];
        int[] nxt = new int[2 * n];
        int edgeCnt = 0;

        for (int[] e : edges) {
            int u = e[0], v = e[1], w = e[2];
            to[edgeCnt] = v;
            weight[edgeCnt] = w;
            nxt[edgeCnt] = head[u];
            head[u] = edgeCnt++;

            to[edgeCnt] = u;
            weight[edgeCnt] = w;
            nxt[edgeCnt] = head[v];
            head[v] = edgeCnt++;
        }

        int[] tin = new int[n + 1];
        int[] tout = new int[n + 1];
        int[] depth = new int[n + 1];
        int[] edgeWeight = new int[n + 1];
        int[] parent = new int[n + 1];
        int[] initialDist = new int[n + 1];

        int[] currEdge = head.clone();
        int[] stack = new int[n + 1];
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
                int w = weight[e];
                if (v != parent[u]) {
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

        int[] bit = new int[n + 2];

        int qCount = 0;
        for (int[] q : queries) {
            if (q[0] == 2) qCount++;
        }

        int[] ans = new int[qCount];
        int ansIdx = 0;

        for (int[] q : queries) {
            if (q[0] == 1) {
                int u = q[1], v = q[2], wNew = q[3];
                int c = (depth[u] > depth[v]) ? u : v;
                int delta = wNew - edgeWeight[c];
                edgeWeight[c] = wNew;

                for (int idx = tin[c]; idx <= n + 1; idx += idx & -idx) bit[idx] += delta;
                for (int idx = tout[c] + 1; idx <= n + 1; idx += idx & -idx) bit[idx] -= delta;
            } else {
                int x = q[1];
                int sum = 0;
                for (int idx = tin[x]; idx > 0; idx -= idx & -idx) sum += bit[idx];
                ans[ansIdx++] = initialDist[x] + sum;
            }
        }

        return ans;
    }
}
```

#### C++

```cpp
static const auto fast_io = []() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    return 0;
}();

class Solution {
public:
    vector<int> treeQueries(int n, vector<vector<int>>& edges, vector<vector<int>>& queries) {
        vector<int> head(n + 1, -1);
        vector<int> to(2 * n);
        vector<int> weight(2 * n);
        vector<int> nxt(2 * n);
        int edge_cnt = 0;

        auto add_edge = [&](int u, int v, int w) {
            to[edge_cnt] = v;
            weight[edge_cnt] = w;
            nxt[edge_cnt] = head[u];
            head[u] = edge_cnt++;
        };

        for (const auto& e : edges) {
            add_edge(e[0], e[1], e[2]);
            add_edge(e[1], e[0], e[2]);
        }

        vector<int> tin(n + 1), tout(n + 1), depth(n + 1), edgeWeight(n + 1), parent(n + 1);
        vector<int> initialDist(n + 1);

        vector<int> curr_edge = head;
        vector<int> stack;
        stack.reserve(n);
        stack.push_back(1);
        int timer = 1;
        tin[1] = 1;

        while (!stack.empty()) {
            int u = stack.back();
            int e = curr_edge[u];
            if (e != -1) {
                curr_edge[u] = nxt[e];
                int v = to[e];
                int w = weight[e];
                if (v != parent[u]) {
                    parent[v] = u;
                    depth[v] = depth[u] + 1;
                    edgeWeight[v] = w;
                    initialDist[v] = initialDist[u] + w;
                    tin[v] = ++timer;
                    stack.push_back(v);
                }
            } else {
                tout[u] = timer;
                stack.pop_back();
            }
        }

        vector<int> bit(n + 2, 0);

        auto bit_add = [&](int idx, int val) {
            for (; idx <= n + 1; idx += idx & -idx) {
                bit[idx] += val;
            }
        };

        auto bit_query = [&](int idx) {
            int sum = 0;
            for (; idx > 0; idx -= idx & -idx) {
                sum += bit[idx];
            }
            return sum;
        };

        vector<int> ans;
        ans.reserve(queries.size());

        for (const auto& q : queries) {
            if (q[0] == 1) {
                int u = q[1], v = q[2], w_new = q[3];
                int c = (depth[u] > depth[v]) ? u : v;
                int delta = w_new - edgeWeight[c];
                edgeWeight[c] = w_new;
                bit_add(tin[c], delta);
                bit_add(tout[c] + 1, -delta);
            } else {
                int x = q[1];
                ans.push_back(initialDist[x] + bit_query(tin[x]));
            }
        }

        return ans;
    }
};
```

#### C

```c
typedef struct {
    int u, v, w, index;
} Edge;

typedef struct {
    int to, weight, edge_idx;
} Neighbor;

typedef struct {
    Neighbor *neighbors;
    int size, capacity;
} AdjList;

typedef struct {
    int l, r, edge_idx;
} Interval;

typedef struct {
    int *tree;
    int *lazy;
    int n;
} LazySegTree;

static void init_seg_tree(LazySegTree *st, int n) {
    st->n = n;
    st->tree = (int*)calloc(4 * n + 1, sizeof(int));
    st->lazy = (int*)calloc(4 * n + 1, sizeof(int));
}

static void push(LazySegTree *st, int node) {
    if (st->lazy[node] != 0) {
        int left = 2 * node, right = 2 * node + 1;
        st->tree[left] += st->lazy[node];
        st->lazy[left] += st->lazy[node];
        st->tree[right] += st->lazy[node];
        st->lazy[right] += st->lazy[node];
        st->lazy[node] = 0;
    }
}

static void update_range(LazySegTree *st, int node, int l, int r, int ql, int qr, int val) {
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

static int query_point(LazySegTree *st, int node, int l, int r, int idx) {
    if (l == r) return st->tree[node];
    push(st, node);
    int mid = l + (r - l) / 2;
    if (idx <= mid) return query_point(st, 2 * node, l, mid, idx);
    return query_point(st, 2 * node + 1, mid + 1, r, idx);
}

static void dfs(int u, int p, int edge_idx, int w, AdjList *adj, Interval *intervals, int *timer, int *parent_edge, int *depth, int *parent_node) {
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
    AdjList *adj = (AdjList*)malloc((n + 1) * sizeof(AdjList));
    for (int i = 1; i <= n; i++) {
        adj[i].size = 0;
        adj[i].capacity = 2;
        adj[i].neighbors = (Neighbor*)malloc(2 * sizeof(Neighbor));
    }

    Edge *edge_list = (Edge*)malloc(edgesSize * sizeof(Edge));
    for (int i = 0; i < edgesSize; i++) {
        int u = edges[i][0], v = edges[i][1], w = edges[i][2];
        edge_list[i] = (Edge){u, v, w, i};

        if (adj[u].size >= adj[u].capacity) {
            adj[u].capacity *= 2;
            adj[u].neighbors = (Neighbor*)realloc(adj[u].neighbors, adj[u].capacity * sizeof(Neighbor));
        }
        adj[u].neighbors[adj[u].size++] = (Neighbor){v, w, i};

        if (adj[v].size >= adj[v].capacity) {
            adj[v].capacity *= 2;
            adj[v].neighbors = (Neighbor*)realloc(adj[v].neighbors, adj[v].capacity * sizeof(Neighbor));
        }
        adj[v].neighbors[adj[v].size++] = (Neighbor){u, w, i};
    }

    Interval *intervals = (Interval*)malloc(edgesSize * sizeof(Interval));
    int *parent_edge = (int*)malloc((n + 1) * sizeof(int));
    int *depth = (int*)calloc(n + 1, sizeof(int));
    int *parent_node = (int*)calloc((n + 1), sizeof(int));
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

    int *ans = (int*)malloc(queriesSize * sizeof(int));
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
```

#### Go

```go
func treeQueries(n int, edges [][]int, queries [][]int) []int {
    head := make([]int, n+1)
    for i := range head {
        head[i] = -1
    }
    to := make([]int, 2*n)
    weight := make([]int, 2*n)
    nxt := make([]int, 2*n)
    edgeCnt := 0

    for _, e := range edges {
        u, v, w := e[0], e[1], e[2]
        to[edgeCnt] = v
        weight[edgeCnt] = w
        nxt[edgeCnt] = head[u]
        head[u] = edgeCnt
        edgeCnt++

        to[edgeCnt] = u
        weight[edgeCnt] = w
        nxt[edgeCnt] = head[v]
        head[v] = edgeCnt
        edgeCnt++
    }

    tin := make([]int, n+1)
    tout := make([]int, n+1)
    depth := make([]int, n+1)
    edgeWeight := make([]int, n+1)
    parent := make([]int, n+1)
    initialDist := make([]int, n+1)

    currEdge := make([]int, n+1)
    copy(currEdge, head)

    stack := make([]int, 0, n)
    stack = append(stack, 1)
    timer := 1
    tin[1] = 1

    for len(stack) > 0 {
        u := stack[len(stack)-1]
        e := currEdge[u]
        if e != -1 {
            currEdge[u] = nxt[e]
            v := to[e]
            w := weight[e]
            if v != parent[u] {
                parent[v] = u
                depth[v] = depth[u] + 1
                edgeWeight[v] = w
                initialDist[v] = initialDist[u] + w
                timer++
                tin[v] = timer
                stack = append(stack, v)
            }
        } else {
            tout[u] = timer
            stack = stack[:len(stack)-1]
        }
    }

    bit := make([]int, n+2)

    bitAdd := func(idx, val int) {
        for ; idx <= n+1; idx += idx & -idx {
            bit[idx] += val
        }
    }

    bitQuery := func(idx int) int {
        s := 0
        for ; idx > 0; idx -= idx & -idx {
            s += bit[idx]
        }
        return s
    }

    ans := make([]int, 0, len(queries))
    for _, q := range queries {
        if q[0] == 1 {
            u, v, wNew := q[1], q[2], q[3]
            c := v
            if depth[u] > depth[v] {
                c = u
            }
            delta := wNew - edgeWeight[c]
            edgeWeight[c] = wNew
            bitAdd(tin[c], delta)
            bitAdd(tout[c]+1, -delta)
        } else {
            x := q[1]
            ans = append(ans, initialDist[x]+bitQuery(tin[x]))
        }
    }

    return ans
}
```

#### TypeScript

```ts
function treeQueries(n: number, edges: number[][], queries: number[][]): number[] {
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
}
```

#### JavaScript

```js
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
```

#### C#

```cs
public class Solution {
    public int[] TreeQueries(int n, int[][] edges, int[][] queries) {
        int[] head = new int[n + 1];
        Array.Fill(head, -1);
        int[] to = new int[2 * n];
        int[] weight = new int[2 * n];
        int[] nxt = new int[2 * n];
        int edgeCnt = 0;

        foreach (var e in edges) {
            int u = e[0], v = e[1], w = e[2];
            to[edgeCnt] = v;
            weight[edgeCnt] = w;
            nxt[edgeCnt] = head[u];
            head[u] = edgeCnt++;

            to[edgeCnt] = u;
            weight[edgeCnt] = w;
            nxt[edgeCnt] = head[v];
            head[v] = edgeCnt++;
        }

        int[] tin = new int[n + 1];
        int[] tout = new int[n + 1];
        int[] depth = new int[n + 1];
        int[] edgeWeight = new int[n + 1];
        int[] parent = new int[n + 1];
        int[] initialDist = new int[n + 1];

        int[] currEdge = (int[])head.Clone();
        int[] stack = new int[n + 1];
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
                int w = weight[e];
                if (v != parent[u]) {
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

        int[] bit = new int[n + 2];

        int qCount = 0;
        foreach (var q in queries) {
            if (q[0] == 2) qCount++;
        }

        int[] ans = new int[qCount];
        int ansIdx = 0;

        foreach (var q in queries) {
            if (q[0] == 1) {
                int u = q[1], v = q[2], wNew = q[3];
                int c = (depth[u] > depth[v]) ? u : v;
                int delta = wNew - edgeWeight[c];
                edgeWeight[c] = wNew;

                for (int idx = tin[c]; idx <= n + 1; idx += idx & -idx) bit[idx] += delta;
                for (int idx = tout[c] + 1; idx <= n + 1; idx += idx & -idx) bit[idx] -= delta;
            } else {
                int x = q[1];
                int sum = 0;
                for (int idx = tin[x]; idx > 0; idx -= idx & -idx) sum += bit[idx];
                ans[ansIdx++] = initialDist[x] + sum;
            }
        }

        return ans;
    }
}
```

<!-- tabs:end -->

<!-- solution:end -->

<!-- problem:end -->
