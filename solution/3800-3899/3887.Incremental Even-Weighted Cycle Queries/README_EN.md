---
comments: true
difficulty: Hard
rating: 2128
source: Weekly Contest 495 Q4
tags:
    - Union Find
    - Graph
---

<!-- problem:start -->

# [3887. Incremental Even-Weighted Cycle Queries](https://leetcode.com/problems/incremental-even-weighted-cycle-queries)

[中文文档](/solution/3800-3899/3887.Incremental%20Even-Weighted%20Cycle%20Queries/README.md)

## Description

<!-- description:start -->

<p>You are given a positive integer <code>n</code>.</p>

<p>There is an <strong>undirected</strong> graph with <code>n</code> nodes labeled from 0 to <code>n - 1</code>. Initially, the graph has no edges.</p>

<p>You are also given a 2D integer array <code>edges</code>, where <code>edges[i] = [u<sub>i</sub>, v<sub>i</sub>, w<sub>i</sub>]</code> represents an edge between nodes <code>u<sub>i</sub></code> and <code>v<sub>i</sub></code> with weight <code>w<sub>i</sub></code>. The weight <code>w<sub>i</sub></code> is either 0 or 1.</p>

<p>Process the edges in <code>edges</code> in the given order. For each edge, add it to the graph only if, after adding it, the sum of the weights of the edges in <strong>every</strong> cycle in the resulting graph is <strong>even</strong>.</p>

<p>Return an integer denoting the number of edges that are successfully added to the graph.</p>

<p>&nbsp;</p>
<p><strong class="example">Example 1:</strong></p>

<div class="example-block">
<p><strong>Input:</strong> <span class="example-io">n = 3, edges = [[0,1,1],[1,2,1],[0,2,1]]</span></p>

<p><strong>Output:</strong> <span class="example-io">2</span></p>

<p><strong>Explanation:</strong></p>

<p><img alt="" src="https://fastly.jsdelivr.net/gh/doocs/leetcode@main/solution/3800-3899/3887.Incremental%20Even-Weighted%20Cycle%20Queries/images/hmadizgovu.png" style="width: 168px; height: 150px;" /></p>

<ul>
	<li><code>[0, 1, 1]</code>: We add the edge between vertex 0 and vertex 1 with weight 1.</li>
	<li><code>[1, 2, 1]</code>: We add the edge between vertex 1 and vertex 2 with weight 1.</li>
	<li><code>[0, 2, 1]</code>: The edge between vertex 0 and vertex 2 (the dashed edge in the diagram) is not added because the cycle <code>0 - 1 - 2 - 0</code> has total edge weight <code>1 + 1 + 1 = 3</code>, which is an odd number.</li>
</ul>
</div>

<p><strong class="example">Example 2:</strong></p>

<div class="example-block">
<p><strong>Input:</strong> <span class="example-io">n = 3, edges = [[0,1,1],[1,2,1],[0,2,0]]</span></p>

<p><strong>Output:</strong> <span class="example-io">3</span></p>

<p><strong>Explanation:</strong></p>

<p><img alt="" src="https://fastly.jsdelivr.net/gh/doocs/leetcode@main/solution/3800-3899/3887.Incremental%20Even-Weighted%20Cycle%20Queries/images/rbdgrefwok.png" style="width: 179px; height: 160px;" /></p>

<ul>
	<li><code>[0, 1, 1]</code>: We add the edge between vertex 0 and vertex 1 with weight 1.</li>
	<li><code>[1, 2, 1]</code>: We add the edge between vertex 1 and vertex 2 with weight 1.</li>
	<li><code>[0, 2, 0]</code>: We add the edge between vertex 0 and vertex 2 with weight 0.</li>
	<li>Note that the cycle <code>0 - 1 - 2 - 0</code> has total edge weight <code>1 + 1 + 0 = 2</code>, which is an even number.</li>
</ul>
</div>

<p>&nbsp;</p>
<p><strong>Constraints:</strong></p>

<ul>
	<li><code>3 &lt;= n &lt;= 5 * 10<sup>4</sup></code></li>
	<li><code>1 &lt;= edges.length &lt;= 5 * 10<sup>4</sup></code></li>
	<li><code>edges[i] = [u<sub>i</sub>, v<sub>i</sub>, w<sub>i</sub>]</code></li>
	<li><code>0 &lt;= u<sub>i</sub> &lt; v<sub>i</sub> &lt; n</code></li>
	<li>All edges are distinct.</li>
	<li><code>w<sub>i</sub> = 0 or w<sub>i</sub> = 1</code></li>
</ul>

<!-- description:end -->

## Solutions

<!-- solution:start -->

### Solution 1: Weighted Union-Find

<!-- thinking:start -->

> **Thinking**
>
> Add edges in order, keeping an edge only if every cycle weight stays even. Weights are $0/1$ and $n \le 5 \times 10^4$.
>
> Even cycle weights mean the graph is $2$-colorable along weight-$1$ edges.
>
> A parity union-find stores the XOR to the root. If the endpoints are already connected, the path XOR must match the new weight, or an odd cycle appears.
>
> Otherwise unite. Count edges that survive.

<!-- thinking:end -->

Edge weights are only $0$ and $1$. A new edge creates no odd cycle exactly when its ends are still disconnected, or they are connected and the XOR of the existing path equals the edge weight.

$\textit{parent}$ and $\textit{parity}$ store the XOR from each node to its root, and path compression rewrites that XOR against the new root. When the roots already coincide, the edge is counted only if $\textit{parity}[u] \oplus \textit{parity}[v]$ equals the weight. Otherwise the roots are linked by rank, the attached root gets parity $\textit{parity}[u] \oplus \textit{parity}[v] \oplus w$ so the new edge agrees with the existing path, and the edge is counted.

The time complexity is $O(m\alpha(n))$, and the space complexity is $O(n)$, where $n$ is the number of nodes and $m$ is the number of edges.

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
