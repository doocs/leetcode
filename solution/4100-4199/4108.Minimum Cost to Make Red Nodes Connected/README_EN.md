---
comments: true
difficulty: Medium
rating: 2015
source: Weekly Contest 527 Q3
tags:
    - Tree
    - Depth-First Search
    - String
    - Dynamic Programming
---

<!-- problem:start -->

# [4108. Minimum Cost to Make Red Nodes Connected](https://leetcode.com/problems/minimum-cost-to-make-red-nodes-connected)

[中文文档](/solution/4100-4199/4108.Minimum%20Cost%20to%20Make%20Red%20Nodes%20Connected/README.md)

## Description

<!-- description:start -->

<p>You are given an integer <code>n</code> representing a tree with <code>n</code> nodes, where the nodes are numbered from 0 to <code>n - 1</code> and the tree is <strong>rooted</strong> at node 0. The tree is represented by a 2D array <code>edges</code> of length <code>n - 1</code>, where <code>edges[i] = [u<sub>i</sub>, v<sub>i</sub>]</code> indicates an <strong>undirected</strong> edge between nodes <code>u<sub>i</sub></code> and <code>v<sub>i</sub></code>.</p>

<p>You are also given a string <code>colors</code> of length <code>n</code>, where <code>colors[i]</code> represents the color of node <code>i</code>: <code>&#39;R&#39;</code> if it is Red, or <code>&#39;B&#39;</code> if it is Blue.</p>

<p>You may <strong>flip</strong> the color of any node: from <code>&#39;R&#39;</code> to <code>&#39;B&#39;</code>, or from <code>&#39;B&#39;</code> to <code>&#39;R&#39;</code>. Flipping node <code>u</code> incurs a cost equal to the size of the <span data-keyword="subtree">subtree</span> of node <code>u</code>.</p>

<p>Your goal is to perform flips so the <strong>Red</strong> nodes form a <strong>single</strong> <strong>connected</strong> <strong>component</strong> in the tree. Blue nodes may be disconnected. A configuration with no Red nodes is also considered valid.</p>

<p>Return the <strong>minimum total cost</strong> required to achieve this.</p>

<p>&nbsp;</p>
<p><strong class="example">Example 1:</strong></p>

<div class="example-block">
<p><strong>Input:</strong> <span class="example-io">n = 3, colors = &quot;RBR&quot;, edges = [[0,1],[1,2]]</span></p>

<p><strong>Output:</strong> <span class="example-io">1</span></p>

<p><strong>Explanation:</strong></p>

<p><img src="https://fastly.jsdelivr.net/gh/doocs/leetcode@main/solution/4100-4199/4108.Minimum%20Cost%20to%20Make%20Red%20Nodes%20Connected/images/screenshot-2026-07-11-at-33714am.png" style="height: 60px; width: 237px;" /></p>

<ul>
	<li>There are two Red nodes (0 and 2) that are not connected to each other.</li>
	<li>We can flip node 2 from <code>&#39;R&#39;</code> (Red) to <code>&#39;B&#39;</code> (Blue). The subtree size of node 2 is 1, so the cost is 1.</li>
	<li>After this flip only node 0 remains Red, forming exactly one connected Red component.</li>
</ul>
</div>

<p><strong class="example">Example 2:</strong></p>

<div class="example-block">
<p><strong>Input:</strong> <span class="example-io">n = 3, colors = &quot;RBR&quot;, edges = [[0,1],[0,2]]</span></p>

<p><strong>Output:</strong> <span class="example-io">0</span></p>

<p><strong>Explanation:</strong>​​​​​​​</p>

<p><img src="https://fastly.jsdelivr.net/gh/doocs/leetcode@main/solution/4100-4199/4108.Minimum%20Cost%20to%20Make%20Red%20Nodes%20Connected/images/screenshot-2026-07-11-at-33754am.png" style="width: 214px; height: 150px;" /></p>

<ul>
	<li>There are two Red nodes (0 and 2) that are already connected to each other.</li>
	<li>No flips are needed since all Red nodes already form a single connected group. Thus, the minimum total cost is 0.</li>
</ul>
</div>

<p><strong class="example">Example 3:</strong></p>

<div class="example-block">
<p><strong>Input:</strong> <span class="example-io">n = 4, colors = &quot;BRRR&quot;, edges = [[0,1],[0,2],[0,3]]</span></p>

<p><strong>Output:</strong> <span class="example-io">2</span></p>

<p><strong>Explanation:</strong>​​​​​​​</p>

<p><img src="https://fastly.jsdelivr.net/gh/doocs/leetcode@main/solution/4100-4199/4108.Minimum%20Cost%20to%20Make%20Red%20Nodes%20Connected/images/screenshot-2026-07-11-at-33832am.png" style="width: 242px; height: 150px;" /></p>

<ul>
	<li>There are three Red nodes (1, 2 and 3), which are not connected to each other.</li>
	<li>All three Red nodes are leaves and are disconnected from one another.</li>
	<li>To obtain a single Red group, we keep one Red leaf and flip the other two to Blue.</li>
	<li>Each leaf subtree size is 1, so flipping any two costs 2.</li>
</ul>
</div>

<p><strong class="example">Example 4:</strong></p>

<div class="example-block">
<p><strong>Input:</strong> <span class="example-io">n = 3, colors = &quot;BBB&quot;, edges = [[0,1],[1,2]]</span></p>

<p><strong>Output:</strong> <span class="example-io">0</span></p>

<p><strong>Explanation:</strong></p>

<p><strong>​​​​​​​</strong><img src="https://fastly.jsdelivr.net/gh/doocs/leetcode@main/solution/4100-4199/4108.Minimum%20Cost%20to%20Make%20Red%20Nodes%20Connected/images/screenshot-2026-07-11-at-33900am.png" style="width: 277px; height: 55px;" /></p>

<ul>
	<li>All nodes are Blue, so there are no Red nodes.</li>
	<li>An empty Red group is considered a single connected group, so this state is already valid. Thus, the cost is 0.</li>
</ul>
</div>

<p>&nbsp;</p>
<p><strong>Constraints:</strong>​​​​​​​</p>

<ul>
	<li><code>1 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>n == colors.length</code></li>
	<li><code>colors[i]</code> is either <code>&#39;R&#39;</code> or <code>&#39;B&#39;</code>.</li>
	<li><code>edges.length == n - 1</code></li>
	<li><code>edges[i] =&nbsp;[u<sub>i</sub>, v<sub>i</sub>]</code></li>
	<li><code>0 &lt;= u<sub>i</sub>, v<sub>i</sub> &lt;= n - 1</code></li>
	<li>The input is generated such that <code>edges</code> represents a valid tree.</li>
</ul>

<!-- description:end -->

## Solutions

<!-- solution:start -->

### Solution 1

<!-- tabs:start -->

#### Python3

```python
class Solution:
    def minCost(self, n: int, colors: str, edges: List[List[int]]) -> int:
        if n == 1:
            return 0

        adj = [[] for _ in range(n)]
        for u, v in edges:
            adj[u].append(v)
            adj[v].append(u)

        order = [0] * n
        parent = [-1] * n
        head_q = 0
        tail_q = 1

        while head_q < tail_q:
            u = order[head_q]
            head_q += 1
            p = parent[u]
            for v in adj[u]:
                if v != p:
                    parent[v] = u
                    order[tail_q] = v
                    tail_q += 1

        size = [1] * n
        sum0 = [0] * n
        sum1 = [0] * n
        INF = 10**16
        min_diff = [INF] * n

        for i in range(n - 1, -1, -1):
            u = order[i]
            sz = size[u]
            is_red = colors[u] == "R"
            make_red = 0 if is_red else sz
            make_blue = sz if is_red else 0

            dp0 = make_blue + sum0[u]
            dp1 = make_red + sum1[u]
            dp2 = dp0 + min_diff[u] if min_diff[u] < INF else INF

            if u == 0:
                return min(dp0, dp1, dp2)

            p = parent[u]
            size[p] += sz
            sum0[p] += dp0
            sum1[p] += dp0 if dp0 < dp1 else dp1
            diff = (dp1 if dp1 < dp2 else dp2) - dp0
            if diff < min_diff[p]:
                min_diff[p] = diff

        return 0
```

#### Java

```java
class Solution {
    public long minCost(int n, String colors, int[][] edges) {
        if (n == 1) return 0;

        int m = 2 * (n - 1);
        int[] head = new int[n];
        Arrays.fill(head, -1);
        int[] to = new int[m];
        int[] nxt = new int[m];
        int edgeCnt = 0;

        for (int[] e : edges) {
            int u = e[0], v = e[1];
            to[edgeCnt] = v;
            nxt[edgeCnt] = head[u];
            head[u] = edgeCnt++;

            to[edgeCnt] = u;
            nxt[edgeCnt] = head[v];
            head[v] = edgeCnt++;
        }

        int[] order = new int[n];
        int[] parent = new int[n];
        parent[0] = -1;
        int headQ = 0, tailQ = 0;
        order[tailQ++] = 0;

        while (headQ < tailQ) {
            int u = order[headQ++];
            for (int e = head[u]; e != -1; e = nxt[e]) {
                int v = to[e];
                if (v != parent[u]) {
                    parent[v] = u;
                    order[tailQ++] = v;
                }
            }
        }

        int[] size = new int[n];
        Arrays.fill(size, 1);
        long[] sum0 = new long[n];
        long[] sum1 = new long[n];
        long INF = 10000000000000000L;
        long[] minDiff = new long[n];
        Arrays.fill(minDiff, INF);

        char[] col = colors.toCharArray();

        for (int i = n - 1; i >= 0; --i) {
            int u = order[i];
            int sz = size[u];
            long makeRed = (col[u] == 'R') ? 0 : sz;
            long makeBlue = (col[u] == 'B') ? 0 : sz;

            long dp0 = makeBlue + sum0[u];
            long dp1 = makeRed + sum1[u];
            long dp2 = (minDiff[u] < INF) ? dp0 + minDiff[u] : INF;

            if (u == 0) {
                return Math.min(dp0, Math.min(dp1, dp2));
            }

            int p = parent[u];
            size[p] += sz;
            sum0[p] += dp0;
            sum1[p] += Math.min(dp0, dp1);
            long diff = Math.min(dp1, dp2) - dp0;
            if (diff < minDiff[p]) {
                minDiff[p] = diff;
            }
        }

        return 0;
    }
}
```

#### C++

```cpp
class Solution {
public:
    long long minCost(int n, string colors, vector<vector<int>>& edges) {
        if (n == 1) return 0;

        int m = 2 * (n - 1);
        vector<int> head(n, -1), to(m), nxt(m);
        int edge_cnt = 0;

        for (const auto& e : edges) {
            int u = e[0], v = e[1];
            to[edge_cnt] = v;
            nxt[edge_cnt] = head[u];
            head[u] = edge_cnt++;

            to[edge_cnt] = u;
            nxt[edge_cnt] = head[v];
            head[v] = edge_cnt++;
        }

        vector<int> order(n), parent(n, -1);
        int head_q = 0, tail_q = 0;
        order[tail_q++] = 0;

        while (head_q < tail_q) {
            int u = order[head_q++];
            for (int e = head[u]; e != -1; e = nxt[e]) {
                int v = to[e];
                if (v != parent[u]) {
                    parent[v] = u;
                    order[tail_q++] = v;
                }
            }
        }

        vector<int> size(n, 1);
        vector<long long> sum0(n, 0), sum1(n, 0);
        const long long INF = 1e16;
        vector<long long> min_diff(n, INF);

        for (int i = n - 1; i >= 0; --i) {
            int u = order[i];
            int sz = size[u];
            long long make_red = (colors[u] == 'R') ? 0 : sz;
            long long make_blue = (colors[u] == 'B') ? 0 : sz;

            long long dp0 = make_blue + sum0[u];
            long long dp1 = make_red + sum1[u];
            long long dp2 = (min_diff[u] < INF) ? dp0 + min_diff[u] : INF;

            if (u == 0) {
                return min({dp0, dp1, dp2});
            }

            int p = parent[u];
            size[p] += sz;
            sum0[p] += dp0;
            sum1[p] += min(dp0, dp1);
            long long diff = min(dp1, dp2) - dp0;
            if (diff < min_diff[p]) {
                min_diff[p] = diff;
            }
        }

        return 0;
    }
};
```

#### Go

```go
func minCost(n int, colors string, edges [][]int) int64 {
    if n == 1 {
        return 0
    }

    m := 2 * (n - 1)
    head := make([]int, n)
    for i := range head {
        head[i] = -1
    }
    to := make([]int, m)
    nxt := make([]int, m)
    edgeCnt := 0

    for _, e := range edges {
        u, v := e[0], e[1]
        to[edgeCnt] = v
        nxt[edgeCnt] = head[u]
        head[u] = edgeCnt
        edgeCnt++

        to[edgeCnt] = u
        nxt[edgeCnt] = head[v]
        head[v] = edgeCnt
        edgeCnt++
    }

    order := make([]int, n)
    parent := make([]int, n)
    parent[0] = -1
    headQ, tailQ := 0, 0
    order[tailQ] = 0
    tailQ++

    for headQ < tailQ {
        u := order[headQ]
        headQ++
        for e := head[u]; e != -1; e = nxt[e] {
            v := to[e]
            if v != parent[u] {
                parent[v] = u
                order[tailQ] = v
                tailQ++
            }
        }
    }

    size := make([]int, n)
    for i := range size {
        size[i] = 1
    }
    sum0 := make([]int64, n)
    sum1 := make([]int64, n)
    const INF int64 = 1e16
    minDiff := make([]int64, n)
    for i := range minDiff {
        minDiff[i] = INF
    }

    for i := n - 1; i >= 0; i-- {
        u := order[i]
        sz := int64(size[u])
        var makeRed, makeBlue int64
        if colors[u] == 'R' {
            makeRed = 0
            makeBlue = sz
        } else {
            makeRed = sz
            makeBlue = 0
        }

        dp0 := makeBlue + sum0[u]
        dp1 := makeRed + sum1[u]
        dp2 := INF
        if minDiff[u] < INF {
            dp2 = dp0 + minDiff[u]
        }

        if u == 0 {
            ans := dp0
            if dp1 < ans {
                ans = dp1
            }
            if dp2 < ans {
                ans = dp2
            }
            return ans
        }

        p := parent[u]
        size[p] += size[u]
        sum0[p] += dp0

        min01 := dp0
        if dp1 < min01 {
            min01 = dp1
        }
        sum1[p] += min01

        min12 := dp1
        if dp2 < min12 {
            min12 = dp2
        }
        diff := min12 - dp0
        if diff < minDiff[p] {
            minDiff[p] = diff
        }
    }

    return 0
}
```

#### TypeScript

```ts
function minCost(n: number, colors: string, edges: number[][]): number {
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
}
```

#### JavaScript

```js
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
```

#### C#

```cs
public class Solution {
    public long MinCost(int n, string colors, int[][] edges) {
        if (n == 1) return 0;

        int m = 2 * (n - 1);
        int[] head = new int[n];
        Array.Fill(head, -1);
        int[] to = new int[m];
        int[] nxt = new int[m];
        int edgeCnt = 0;

        foreach (var e in edges) {
            int u = e[0], v = e[1];
            to[edgeCnt] = v;
            nxt[edgeCnt] = head[u];
            head[u] = edgeCnt++;

            to[edgeCnt] = u;
            nxt[edgeCnt] = head[v];
            head[v] = edgeCnt++;
        }

        int[] order = new int[n];
        int[] parent = new int[n];
        parent[0] = -1;
        int headQ = 0, tailQ = 0;
        order[tailQ++] = 0;

        while (headQ < tailQ) {
            int u = order[headQ++];
            for (int e = head[u]; e != -1; e = nxt[e]) {
                int v = to[e];
                if (v != parent[u]) {
                    parent[v] = u;
                    order[tailQ++] = v;
                }
            }
        }

        int[] size = new int[n];
        Array.Fill(size, 1);
        long[] sum0 = new long[n];
        long[] sum1 = new long[n];
        long INF = 10000000000000000L;
        long[] minDiff = new long[n];
        Array.Fill(minDiff, INF);

        for (int i = n - 1; i >= 0; --i) {
            int u = order[i];
            int sz = size[u];
            long makeRed = (colors[u] == 'R') ? 0 : sz;
            long makeBlue = (colors[u] == 'B') ? 0 : sz;

            long dp0 = makeBlue + sum0[u];
            long dp1 = makeRed + sum1[u];
            long dp2 = (minDiff[u] < INF) ? dp0 + minDiff[u] : INF;

            if (u == 0) {
                return Math.Min(dp0, Math.Min(dp1, dp2));
            }

            int p = parent[u];
            size[p] += sz;
            sum0[p] += dp0;
            sum1[p] += Math.Min(dp0, dp1);
            long diff = Math.Min(dp1, dp2) - dp0;
            if (diff < minDiff[p]) {
                minDiff[p] = diff;
            }
        }

        return 0;
    }
}
```

<!-- tabs:end -->

<!-- solution:end -->

<!-- problem:end -->
