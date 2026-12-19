---
comments: true
difficulty: 困难
rating: 2128
source: 第 495 场周赛 Q4
tags:
    - 并查集
    - 图
---

<!-- problem:start -->

# [3887. 增量偶权环查询](https://leetcode.cn/problems/incremental-even-weighted-cycle-queries)

[English Version](/solution/3800-3899/3887.Incremental%20Even-Weighted%20Cycle%20Queries/README_EN.md)

## 题目描述

<!-- description:start -->

<p>给你一个正整数 <code>n</code>。</p>

<p>有一个由 <code>n</code> 个节点组成的<strong>&nbsp;无向图</strong>，节点的编号从 0 到 <code>n - 1</code>。最初，这个图没有任何边。</p>

<p>你还得到一个二维整数数组 <code>edges</code>，其中 <code>edges[i] = [u<sub>i</sub>, v<sub>i</sub>, w<sub>i</sub>]</code> 表示一条连接节点 <code>u<sub>i</sub></code> 和 <code>v<sub>i</sub></code> 的边，边的权重为 <code>w<sub>i</sub></code>。权重 <code>w<sub>i</sub></code> 要么是 0，要么是 1。</p>

<p>按照给定顺序处理 <code>edges</code> 中的每一条边。对于每条边，如果将其添加到图中后，图中的<strong>&nbsp;每个环</strong>&nbsp;的边权和依然是<strong>&nbsp;偶数</strong>，那么将这条边添加到图中。</p>

<p>返回一个整数，表示最终成功添加到图中的边的数量。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 3, edges = [[0,1,1],[1,2,1],[0,2,1]]</span></p>

<p><strong>输出：</strong> <span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<p><img alt="" src="https://fastly.jsdelivr.net/gh/doocs/leetcode@main/solution/3800-3899/3887.Incremental%20Even-Weighted%20Cycle%20Queries/images/hmadizgovu.png" style="width: 168px; height: 150px;" /></p>

<ul>
	<li><code>[0, 1, 1]</code>：添加节点 0 和节点 1 之间的边，权重为 1。</li>
	<li><code>[1, 2, 1]</code>：添加节点 1 和节点 2 之间的边，权重为 1。</li>
	<li><code>[0, 2, 1]</code>：节点 0 和节点 2 之间的边（图中的虚线）不被添加，因为环 <code>0 - 1 - 2 - 0</code> 的边权和为 <code>1 + 1 + 1 = 3</code>（奇数）。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 3, edges = [[0,1,1],[1,2,1],[0,2,0]]</span></p>

<p><strong>输出：</strong> <span class="example-io">3</span></p>

<p><strong>解释：</strong></p>

<p><img alt="" src="https://fastly.jsdelivr.net/gh/doocs/leetcode@main/solution/3800-3899/3887.Incremental%20Even-Weighted%20Cycle%20Queries/images/rbdgrefwok.png" style="width: 179px; height: 160px;" /></p>

<ul>
	<li><code>[0, 1, 1]</code>：添加节点 0 和节点 1 之间的边，权重为 1。</li>
	<li><code>[1, 2, 1]</code>：添加节点 1 和节点 2 之间的边，权重为 1。</li>
	<li><code>[0, 2, 0]</code>：添加节点 0 和节点 2 之间的边，权重为 0。</li>
	<li>注意，环 <code>0 - 1 - 2 - 0</code> 的边权和为 <code>1 + 1 + 0 = 2</code>（偶数）。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>3 &lt;= n &lt;= 5 * 10<sup>4</sup></code></li>
	<li><code>1 &lt;= edges.length &lt;= 5 * 10<sup>4</sup></code></li>
	<li><code>edges[i] = [u<sub>i</sub>, v<sub>i</sub>, w<sub>i</sub>]</code></li>
	<li><code>0 &lt;= u<sub>i</sub> &lt; v<sub>i</sub> &lt; n</code></li>
	<li>所有边都是唯一的。</li>
	<li><code>w<sub>i</sub> = 0</code> 或 <code>w<sub>i</sub> = 1</code></li>
</ul>

<!-- description:end -->

## 解法

<!-- solution:start -->

### 方法一：带权并查集

<!-- thinking:start -->

> **思考**
>
> 按顺序加边，仅当加完后每个环权和仍为偶数才真正加入。边权为 $0/1$， $n \le 5 \times 10^4$。
>
> 环权和为偶等价于图在边权意义下可 $2$ 着色：沿权为 $1$ 的边变色。
>
> 用带权并查集维护到根的奇偶；加边时若两端已连通，则路径异或须与新边权一致，否则会形成奇权环。
>
> 未连通则合并。统计成功加入的边数。

<!-- thinking:end -->

边权只有 $0$ 和 $1$。一条新边不产生奇权环，当且仅当两端还没有连通，或者已经连通且已有路径的异或等于边权。

用 $\textit{parent}$ 和 $\textit{parity}$ 记下每个点到根的异或，路径压缩时把这个异或更新到新根。两端的根相同时，仅当 $\textit{parity}[u] \oplus \textit{parity}[v]$ 等于边权才计入这条边。否则按秩合并，令被挂到另一侧的根的 $\textit{parity}$ 等于 $\textit{parity}[u] \oplus \textit{parity}[v] \oplus w$，使新边和已有路径一致，并把这条边计入。

时间复杂度 $O(m\alpha(n))$，空间复杂度 $O(n)$。其中 $n$ 是点数， $m$ 是边数。

<!-- tabs:start -->

#### Python3

```python
class Solution:
    def numberOfEdgesAdded(self, n: int, edges: list[list[int]]) -> int:
        parent = list(range(n))
        parity = [0] * n
        rank = [0] * n

        def find(x: int) -> int:
            if parent[x] == x:
                return x
            p = parent[x]
            parent[x] = find(p)
            parity[x] ^= parity[p]
            return parent[x]

        count = 0
        for u, v, w in edges:
            root_u = find(u)
            root_v = find(v)

            if root_u == root_v:
                if (parity[u] ^ parity[v]) == w:
                    count += 1
            else:
                if rank[root_u] < rank[root_v]:
                    parent[root_u] = root_v
                    parity[root_u] = parity[u] ^ parity[v] ^ w
                else:
                    parent[root_v] = root_u
                    parity[root_v] = parity[u] ^ parity[v] ^ w
                    if rank[root_u] == rank[root_v]:
                        rank[root_u] += 1
                count += 1

        return count
```

#### Java

```java
class Solution {
    private int[] parent;
    private byte[] parity;
    private byte[] rank;

    private int find(int x) {
        if (parent[x] == x) return x;
        int p = parent[x];
        parent[x] = find(p);
        parity[x] ^= parity[p];
        return parent[x];
    }

    public int numberOfEdgesAdded(int n, int[][] edges) {
        parent = new int[n];
        parity = new byte[n];
        rank = new byte[n];

        for (int i = 0; i < n; i++) {
            parent[i] = i;
        }

        int count = 0;
        for (int[] edge : edges) {
            int u = edge[0];
            int v = edge[1];
            int w = edge[2];

            int rootU = find(u);
            int rootV = find(v);

            if (rootU == rootV) {
                if ((parity[u] ^ parity[v]) == w) {
                    count++;
                }
            } else {
                if (rank[rootU] < rank[rootV]) {
                    parent[rootU] = rootV;
                    parity[rootU] = (byte) (parity[u] ^ parity[v] ^ w);
                } else {
                    parent[rootV] = rootU;
                    parity[rootV] = (byte) (parity[u] ^ parity[v] ^ w);
                    if (rank[rootU] == rank[rootV]) {
                        rank[rootU]++;
                    }
                }
                count++;
            }
        }

        return count;
    }
}
```

#### C++

```cpp
class Solution {
    vector<int> parent;
    vector<uint8_t> parity;
    vector<uint8_t> rank;

    inline int find(int x) {
        if (parent[x] == x) return x;
        int p = parent[x];
        parent[x] = find(p);
        parity[x] ^= parity[p];
        return parent[x];
    }

public:
    int numberOfEdgesAdded(int n, vector<vector<int>>& edges) {
        parent.resize(n);
        iota(parent.begin(), parent.end(), 0);
        parity.assign(n, 0);
        rank.assign(n, 0);

        int count = 0;
        for (const auto& e : edges) {
            int u = e[0], v = e[1], w = e[2];
            int rootU = find(u);
            int rootV = find(v);

            if (rootU == rootV) {
                if ((parity[u] ^ parity[v]) == w) {
                    count++;
                }
            } else {
                if (rank[rootU] < rank[rootV]) {
                    parent[rootU] = rootV;
                    parity[rootU] = parity[u] ^ parity[v] ^ w;
                } else {
                    parent[rootV] = rootU;
                    parity[rootV] = parity[u] ^ parity[v] ^ w;
                    if (rank[rootU] == rank[rootV]) {
                        rank[rootU]++;
                    }
                }
                count++;
            }
        }

        return count;
    }
};
```

#### Go

```go
func numberOfEdgesAdded(n int, edges [][]int) int {
	parent := make([]int, n)
	parity := make([]uint8, n)
	rank := make([]uint8, n)

	for i := 0; i < n; i++ {
		parent[i] = i
	}

	var find func(x int) int
	find = func(x int) int {
		if parent[x] == x {
			return x
		}
		p := parent[x]
		parent[x] = find(p)
		parity[x] ^= parity[p]
		return parent[x]
	}

	count := 0
	for _, edge := range edges {
		u, v, w := edge[0], edge[1], uint8(edge[2])
		rootU := find(u)
		rootV := find(v)

		if rootU == rootV {
			if (parity[u] ^ parity[v]) == w {
				count++
			}
		} else {
			if rank[rootU] < rank[rootV] {
				parent[rootU] = rootV
				parity[rootU] = parity[u] ^ parity[v] ^ w
			} else {
				parent[rootV] = rootU
				parity[rootV] = parity[u] ^ parity[v] ^ w
				if rank[rootU] == rank[rootV] {
					rank[rootU]++
				}
			}
			count++
		}
	}

	return count
}
```

#### TypeScript

```ts
function numberOfEdgesAdded(n: number, edges: number[][]): number {
    const parent = new Int32Array(n);
    const parity = new Uint8Array(n);
    const rank = new Uint8Array(n);

    for (let i = 0; i < n; i++) {
        parent[i] = i;
    }

    function find(x: number): number {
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
}
```

#### JavaScript

```js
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
```

#### C#

```cs
public class Solution {
    private int[] parent;
    private byte[] parity;
    private byte[] rank;

    private int Find(int x) {
        if (parent[x] == x) return x;
        int p = parent[x];
        parent[x] = Find(p);
        parity[x] ^= parity[p];
        return parent[x];
    }

    public int NumberOfEdgesAdded(int n, int[][] edges) {
        parent = new int[n];
        parity = new byte[n];
        rank = new byte[n];

        for (int i = 0; i < n; i++) {
            parent[i] = i;
        }

        int count = 0;
        foreach (var edge in edges) {
            int u = edge[0];
            int v = edge[1];
            int w = edge[2];

            int rootU = Find(u);
            int rootV = Find(v);

            if (rootU == rootV) {
                if ((parity[u] ^ parity[v]) == w) {
                    count++;
                }
            } else {
                if (rank[rootU] < rank[rootV]) {
                    parent[rootU] = rootV;
                    parity[rootU] = (byte)(parity[u] ^ parity[v] ^ w);
                } else {
                    parent[rootV] = rootU;
                    parity[rootV] = (byte)(parity[u] ^ parity[v] ^ w);
                    if (rank[rootU] == rank[rootV]) {
                        rank[rootU]++;
                    }
                }
                count++;
            }
        }

        return count;
    }
}
```

<!-- tabs:end -->

<!-- solution:end -->

<!-- problem:end -->
