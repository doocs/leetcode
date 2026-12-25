---
comments: true
difficulty: 中等
rating: 2015
source: 第 527 场周赛 Q3
tags:
    - 树
    - 深度优先搜索
    - 字符串
    - 动态规划
---

<!-- problem:start -->

# [4108. 使红色节点连通的最小代价](https://leetcode.cn/problems/minimum-cost-to-make-red-nodes-connected)

[English Version](/solution/4100-4199/4108.Minimum%20Cost%20to%20Make%20Red%20Nodes%20Connected/README_EN.md)

## 题目描述

<!-- description:start -->

<p>给你一个整数 <code>n</code>，表示一棵有 <code>n</code> 个节点的树，节点编号从 0 到 <code>n - 1</code>，并且树以节点 0 为&nbsp;<strong>根节点</strong>。这棵树由一个长度为 <code>n - 1</code> 的二维数组 <code>edges</code> 表示，其中 <code>edges[i] = [u<sub>i</sub>, v<sub>i</sub>]</code> 表示节点 <code>u<sub>i</sub></code> 和 <code>v<sub>i</sub></code> 之间存在一条&nbsp;<strong>无向&nbsp;</strong>边。</p>

<p>另给你一个长度为 <code>n</code> 的字符串 <code>colors</code>，其中 <code>colors[i]</code> 表示节点 <code>i</code> 的颜色：<code>'R'</code> 表示红色，<code>'B'</code> 表示蓝色。</p>

<p>你可以&nbsp;<strong>翻转&nbsp;</strong>任意节点的颜色：从 <code>'R'</code> 变为 <code>'B'</code>，或从 <code>'B'</code> 变为 <code>'R'</code>。翻转节点 <code>u</code> 的代价等于以节点 <code>u</code> 为根的<span data-keyword="subtree">子树</span>的大小。</p>

<p>你的目标是通过翻转颜色，使所有<strong>&nbsp;红色</strong>&nbsp;节点在树中形成<strong>&nbsp;一个</strong><strong>连通分量&nbsp;</strong>。蓝色节点可以不连通。没有红色节点的配置也视为有效。</p>

<p>返回实现这一目标所需的<strong>&nbsp;最小总代价&nbsp;</strong>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 3, colors = "RBR", edges = [[0,1],[1,2]]</span></p>

<p><strong>输出：</strong> <span class="example-io">1</span></p>

<p><strong>解释：</strong></p>

<p><img src="https://fastly.jsdelivr.net/gh/doocs/leetcode@main/solution/4100-4199/4108.Minimum%20Cost%20to%20Make%20Red%20Nodes%20Connected/images/screenshot-2026-07-11-at-33714am.png" style="height: 60px; width: 237px;" /></p>

<ul>
	<li>有两个红色节点（0 和 2），它们彼此不连通。</li>
	<li>可以将节点 2 从 <code>'R'</code>（红色）翻转为 <code>'B'</code>（蓝色）。节点 2 的子树大小为 1，因此代价为 1。</li>
	<li>翻转后，只有节点 0 仍为红色，恰好形成一个红色连通分量。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 3, colors = "RBR", edges = [[0,1],[0,2]]</span></p>

<p><strong>输出：</strong> <span class="example-io">0</span></p>

<p><strong>解释：</strong></p>

<p><img src="https://fastly.jsdelivr.net/gh/doocs/leetcode@main/solution/4100-4199/4108.Minimum%20Cost%20to%20Make%20Red%20Nodes%20Connected/images/screenshot-2026-07-11-at-33754am.png" style="width: 214px; height: 150px;" /></p>

<ul>
	<li>有两个红色节点（0 和 2），它们已经彼此连通。</li>
	<li>所有红色节点已经形成一个连通分量，因此无须翻转。最小总代价为 0。</li>
</ul>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 4, colors = "BRRR", edges = [[0,1],[0,2],[0,3]]</span></p>

<p><strong>输出：</strong> <span class="example-io">2</span></p>

<p><strong>解释：</strong>​​​​​​​</p>

<p><img src="https://fastly.jsdelivr.net/gh/doocs/leetcode@main/solution/4100-4199/4108.Minimum%20Cost%20to%20Make%20Red%20Nodes%20Connected/images/screenshot-2026-07-11-at-33832am.png" style="width: 242px; height: 150px;" /></p>

<ul>
	<li>有三个红色节点（1、2 和 3），它们彼此不连通。</li>
	<li>这三个红色节点都是叶节点，且互不连通。</li>
	<li>为了得到一个红色连通分量，保留一个红色叶节点，并将另外两个翻转为蓝色。</li>
	<li>每个叶节点的子树大小均为 1，因此翻转其中任意两个的总代价为 2。</li>
</ul>
</div>

<p><strong class="example">示例 4：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 3, colors = "BBB", edges = [[0,1],[1,2]]</span></p>

<p><strong>输出：</strong> <span class="example-io">0</span></p>

<p><strong>解释：</strong></p>

<p><strong>​​​​​​​</strong><img src="https://fastly.jsdelivr.net/gh/doocs/leetcode@main/solution/4100-4199/4108.Minimum%20Cost%20to%20Make%20Red%20Nodes%20Connected/images/screenshot-2026-07-11-at-33900am.png" style="width: 277px; height: 55px;" /></p>

<ul>
	<li>所有节点均为蓝色，因此没有红色节点。</li>
	<li>空的红色节点集合也视为一个连通分量，因此当前状态已经有效，代价为 0。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong>​​​​​​​</p>

<ul>
	<li><code>1 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>n == colors.length</code></li>
	<li><code>colors[i]</code> 为 <code>'R'</code> 或 <code>'B'</code>。</li>
	<li><code>edges.length == n - 1</code></li>
	<li><code>edges[i] =&nbsp;[u<sub>i</sub>, v<sub>i</sub>]</code></li>
	<li><code>0 &lt;= u<sub>i</sub>, v<sub>i</sub> &lt;= n - 1</code></li>
	<li>输入保证 <code>edges</code> 表示一棵有效的树。</li>
</ul>

<!-- description:end -->

## 解法

<!-- solution:start -->

### 方法一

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
