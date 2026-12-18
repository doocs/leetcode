---
comments: true
difficulty: Hard
rating: 2281
source: Weekly Contest 526 Q4
tags:
    - Bit Manipulation
    - Tree
    - Array
    - Greedy
---

<!-- problem:start -->

# [4100. Minimum Cost Path With Even XOR Parity](https://leetcode.com/problems/minimum-cost-path-with-even-xor-parity)

[中文文档](/solution/4100-4199/4100.Minimum%20Cost%20Path%20With%20Even%20XOR%20Parity/README.md)

## Description

<!-- description:start -->

<p>You are given a tree with <code>n</code> nodes numbered from 0 to <code>n - 1</code>, represented by a 2D integer array <code>edges</code>. Each <code>edges[i] = [u<sub>i</sub>, v<sub>i</sub>, c<sub>i</sub>]</code> represents an edge between nodes <code>u<sub>i</sub></code> and <code>v<sub>i</sub></code> with cost <code>c<sub>i</sub></code>.</p>

<p>You are also given an integer array <code>values</code> of length <code>n</code>, where <code>values[i]</code> is the value of node <code>i</code>.</p>

<p>A path between two <strong>distinct</strong> nodes is <strong>Balanced-XOR</strong> if the bitwise XOR of the values of all nodes on the path, including both endpoints, has an <strong>even</strong> number of <span data-keyword="set-bit">set bits</span>.</p>

<p>The <strong>cost</strong> of a path is the sum of its edge costs.</p>

<p>Return the <strong>minimum cost</strong> of a Balanced-XOR path. If no such path exists, return -1.</p>

<p>The number 0 has zero set bits.</p>

<p>&nbsp;</p>
<p><strong class="example">Example 1:</strong></p>

<p><img alt="" src="https://fastly.jsdelivr.net/gh/doocs/leetcode@main/solution/4100-4199/4100.Minimum%20Cost%20Path%20With%20Even%20XOR%20Parity/images/4763e1ffdrawio.png" style="width: 300px; height: 300px;" /></p>

<div class="example-block">
<p><strong>Input:</strong> <span class="example-io">edges = [[0,1,4],[0,2,6],[0,3,3],[3,4,5]], values = [3,1,7,1,3]</span></p>

<p><strong>Output:</strong> <span class="example-io">7</span></p>

<p><strong>Explanation:</strong></p>

<table>
	<thead>
		<tr>
			<th style="padding: 5px; text-align: center;">Balanced-XOR Path</th>
			<th style="padding: 5px; text-align: center;">XOR Value</th>
			<th style="padding: 5px; text-align: center;">Total Cost</th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td style="padding: 5px; text-align: center;"><code>1 - 0 - 2</code></td>
			<td style="padding: 5px; text-align: center;"><code>1 XOR 3 XOR 7 = 5</code></td>
			<td style="padding: 5px; text-align: center;"><code>4 + 6 = 10</code></td>
		</tr>
		<tr>
			<td style="padding: 5px; text-align: center;"><code>1 - 0 - 3</code></td>
			<td style="padding: 5px; text-align: center;"><code>1 XOR 3 XOR 1 = 3</code></td>
			<td style="padding: 5px; text-align: center;"><code>4 + 3 = 7</code></td>
		</tr>
		<tr>
			<td style="padding: 5px; text-align: center;"><code>1 - 0 - 3 - 4</code></td>
			<td style="padding: 5px; text-align: center;"><code>1 XOR 3 XOR 1 XOR 3 = 0</code></td>
			<td style="padding: 5px; text-align: center;"><code>4 + 3 + 5 = 12</code></td>
		</tr>
		<tr>
			<td style="padding: 5px; text-align: center;"><code>2 - 0 - 3</code></td>
			<td style="padding: 5px; text-align: center;"><code>7 XOR 3 XOR 1 = 5</code></td>
			<td style="padding: 5px; text-align: center;"><code>6 + 3 = 9</code></td>
		</tr>
		<tr>
			<td style="padding: 5px; text-align: center;"><code>2 - 0 - 3 - 4</code></td>
			<td style="padding: 5px; text-align: center;"><code>7 XOR 3 XOR 1 XOR 3 = 6</code></td>
			<td style="padding: 5px; text-align: center;"><code>6 + 3 + 5 = 14</code></td>
		</tr>
	</tbody>
</table>

<p>The minimum cost is 7, achieved by the path <code>1 - 0 - 3</code>. Thus, the answer is 7.</p>
</div>

<p><strong class="example">Example 2:</strong></p>

<p><img alt="" src="https://fastly.jsdelivr.net/gh/doocs/leetcode@main/solution/4100-4199/4100.Minimum%20Cost%20Path%20With%20Even%20XOR%20Parity/images/4763e2drawio.png" style="width: 300px; height: 132px;" /></p>

<div class="example-block">
<p><strong>Input:</strong> <span class="example-io">edges = [[0,1,5],[1,2,10]], values = [1,7,3]</span></p>

<p><strong>Output:</strong> <span class="example-io">5</span></p>

<p><strong>Explanation:</strong></p>

<table>
	<thead>
		<tr>
			<th style="padding: 5px; text-align: center;">Balanced-XOR Path</th>
			<th style="padding: 5px; text-align: center;">XOR Value</th>
			<th style="padding: 5px; text-align: center;">Total Cost</th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td style="padding: 5px; text-align: center;"><code>0 - 1</code></td>
			<td style="padding: 5px; text-align: center;"><code>1 XOR 7 = 6</code></td>
			<td style="padding: 5px; text-align: center;"><code>5</code></td>
		</tr>
		<tr>
			<td style="padding: 5px; text-align: center;"><code>0 - 1 - 2</code></td>
			<td style="padding: 5px; text-align: center;"><code>1 XOR 7 XOR 3 = 5</code></td>
			<td style="padding: 5px; text-align: center;"><code>5 + 10 = 15</code></td>
		</tr>
	</tbody>
</table>

<p>The minimum cost is 5, achieved by the path <code>0 - 1</code>. Thus, the answer is 5.</p>
</div>

<p><strong class="example">Example 3:</strong></p>

<p><img alt="" src="https://fastly.jsdelivr.net/gh/doocs/leetcode@main/solution/4100-4199/4100.Minimum%20Cost%20Path%20With%20Even%20XOR%20Parity/images/4743e3drawio.png" style="width: 300px; height: 215px;" /></p>

<div class="example-block">
<p><strong>Input:</strong> <span class="example-io">edges = [[0,1,5],[0,2,7],[0,3,9]], values = [1,3,5,9]</span></p>

<p><strong>Output:</strong> <span class="example-io">-1</span></p>

<p><strong>Explanation:</strong></p>

<ul>
	<li>Every path between two distinct nodes has an XOR value with an odd number of set bits.</li>
	<li>Therefore, no Balanced-XOR path exists, so the answer is -1.</li>
</ul>
</div>

<p>&nbsp;</p>
<p><strong>Constraints:</strong></p>

<ul>
	<li><code>2 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>edges.length == n - 1</code></li>
	<li><code>edges[i] = [u<sub>i</sub>, v<sub>i</sub>, c<sub>i</sub>​​​​​​​]</code>
	<ul>
		<li><code>0 &lt;= u<sub>i</sub>, v<sub>i</sub> &lt;= n - 1</code></li>
		<li><code>1 &lt;= c<sub>i</sub> &lt;= 10<sup>9</sup></code></li>
	</ul>
	</li>
	<li><code>values.length == n</code></li>
	<li><code>1 &lt;= values[i] &lt;= 10<sup>9</sup></code></li>
	<li><code>edges</code> represents a valid tree.</li>
</ul>

<!-- description:end -->

## Solutions

<!-- solution:start -->

### Solution 1: Greedy

<!-- thinking:start -->

> **Thinking**
>
> Enumerating paths is exponential. Every edge costs at least $1$, so a balanced path that contains a shorter balanced path is never optimal.
>
> The parity of the popcount of a XOR equals the XOR of the popcount parities. A path is balanced exactly when it contains an even number of odd nodes.
>
> The shortest balanced path is then one edge whose ends have the same parity, or two edges that meet at an even node and run to odd nodes. One scan keeps the cheapest edge at each even node and pairs it with every later edge.

<!-- thinking:end -->

The parity of $\textit{values}[u]$ is the low bit of its popcount. An edge whose ends have the same parity is already a balanced path, so its cost updates the answer.

An edge whose ends differ is stored on the even endpoint. If that endpoint already has an edge, the sum of the two costs is a balanced path of length $2$. Each even node keeps only the cheaper edge for a later pair. An edge that cannot improve the answer is skipped.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the number of nodes.

<!-- tabs:start -->

#### Python3

```python
class Solution:
    def minActivationCost(self, edges: list[list[int]], values: list[int]) -> int:
        parity = [v.bit_count() & 1 for v in values]

        INF = 2_000_000_001
        best = [INF] * len(values)
        ans = INF

        for u, v, cost in edges:
            if cost >= ans:
                continue

            pu = parity[u]
            pv = parity[v]

            if pu == pv:
                ans = cost
            else:
                center = u if pu == 0 else v
                b = best[center]
                if b != INF:
                    total = b + cost
                    if total < ans:
                        ans = total
                if cost < b:
                    best[center] = cost

        return -1 if ans == INF else ans
```

#### Java

```java
class Solution {
    public int minActivationCost(int[][] edges, int[] values) {
        int n = values.length;
        byte[] parity = new byte[n];
        for (int i = 0; i < n; i++) {
            parity[i] = (byte) (Integer.bitCount(values[i]) & 1);
        }

        final int INF = 2_000_000_001;
        int[] best = new int[n];
        Arrays.fill(best, INF);
        int ans = INF;

        for (int[] edge : edges) {
            int u = edge[0];
            int v = edge[1];
            int cost = edge[2];

            if (cost >= ans) continue;

            if (parity[u] == parity[v]) {
                ans = cost;
            } else {
                int center = (parity[u] == 0) ? u : v;
                int b = best[center];
                if (b != INF) {
                    ans = Math.min(ans, b + cost);
                }
                if (cost < b) {
                    best[center] = cost;
                }
            }
        }

        return (ans == INF) ? -1 : ans;
    }
}
```

#### C++

```cpp
class Solution {
public:
    int minActivationCost(vector<vector<int>>& edges, vector<int>& values) {
        int n = values.size();
        vector<uint8_t> parity(n);
        for (int i = 0; i < n; ++i) {
            parity[i] = __builtin_parity(values[i]);
        }

        const int INF = 2000000001;
        vector<int> best(n, INF);
        int ans = INF;

        for (const auto& edge : edges) {
            int u = edge[0];
            int v = edge[1];
            int cost = edge[2];

            if (cost >= ans) continue;

            if (parity[u] == parity[v]) {
                ans = cost;
            } else {
                int center = (parity[u] == 0) ? u : v;
                int b = best[center];
                if (b != INF) {
                    ans = min(ans, b + cost);
                }
                if (cost < b) {
                    best[center] = cost;
                }
            }
        }

        return (ans == INF) ? -1 : ans;
    }
};
```

#### Go

```go
func minActivationCost(edges [][]int, values []int) int {
	n := len(values)
	parity := make([]byte, n)
	for i, v := range values {
		parity[i] = byte(bits.OnesCount(uint(v)) & 1)
	}

	const INF = 2000000001
	best := make([]int, n)
	for i := range best {
		best[i] = INF
	}

	ans := INF

	for _, e := range edges {
		u, v, cost := e[0], e[1], e[2]
		if cost >= ans {
			continue
		}

		pu := parity[u]
		pv := parity[v]

		if pu == pv {
			ans = cost
		} else {
			center := u
			if pu != 0 {
				center = v
			}
			b := best[center]
			if b != INF {
				if b+cost < ans {
					ans = b + cost
				}
			}
			if cost < b {
				best[center] = cost
			}
		}
	}

	if ans == INF {
		return -1
	}
	return ans
}
```

#### TypeScript

```ts
function minActivationCost(edges: number[][], values: number[]): number {
    const n = values.length;
    const parity = new Uint8Array(n);
    for (let i = 0; i < n; i++) {
        let x = values[i];
        x ^= x >>> 16;
        x ^= x >>> 8;
        x ^= x >>> 4;
        x ^= x >>> 2;
        x ^= x >>> 1;
        parity[i] = x & 1;
    }

    const INF = 2_000_000_001;
    const best = new Int32Array(n);
    best.fill(INF);

    let ans = INF;

    for (let i = 0; i < edges.length; i++) {
        const u = edges[i][0];
        const v = edges[i][1];
        const cost = edges[i][2];

        if (cost >= ans) continue;

        const pu = parity[u];
        const pv = parity[v];

        if (pu === pv) {
            ans = cost;
        } else {
            const center = pu === 0 ? u : v;
            const b = best[center];
            if (b !== INF) {
                const total = b + cost;
                if (total < ans) {
                    ans = total;
                }
            }
            if (cost < b) {
                best[center] = cost;
            }
        }
    }

    return ans === INF ? -1 : ans;
}
```

#### JavaScript

```js
/**
 * @param {number[][]} edges
 * @param {number[]} values
 * @return {number}
 */
var minActivationCost = function (edges, values) {
    const n = values.length;
    const parity = new Uint8Array(n);
    for (let i = 0; i < n; i++) {
        let x = values[i];
        x ^= x >>> 16;
        x ^= x >>> 8;
        x ^= x >>> 4;
        x ^= x >>> 2;
        x ^= x >>> 1;
        parity[i] = x & 1;
    }

    const INF = 2000000001;
    const best = new Int32Array(n);
    best.fill(INF);

    let ans = INF;

    for (let i = 0; i < edges.length; i++) {
        const edge = edges[i];
        const u = edge[0];
        const v = edge[1];
        const cost = edge[2];

        if (cost >= ans) continue;

        const pu = parity[u];
        const pv = parity[v];

        if (pu === pv) {
            ans = cost;
        } else {
            const center = pu === 0 ? u : v;
            const b = best[center];
            if (b !== INF) {
                const total = b + cost;
                if (total < ans) {
                    ans = total;
                }
            }
            if (cost < b) {
                best[center] = cost;
            }
        }
    }

    return ans === INF ? -1 : ans;
};
```

#### C#

```cs
using System;
using System.Numerics;

public class Solution {
    public int MinActivationCost(int[][] edges, int[] values) {
        int n = values.Length;
        byte[] parity = new byte[n];
        for (int i = 0; i < n; i++) {
            parity[i] = (byte)(BitOperations.PopCount((uint)values[i]) & 1);
        }

        const int INF = 2_000_000_001;
        int[] best = new int[n];
        Array.Fill(best, INF);
        int ans = INF;

        foreach (var edge in edges) {
            int u = edge[0];
            int v = edge[1];
            int cost = edge[2];

            if (cost >= ans) continue;

            if (parity[u] == parity[v]) {
                ans = cost;
            } else {
                int center = (parity[u] == 0) ? u : v;
                int b = best[center];
                if (b != INF) {
                    ans = Math.Min(ans, b + cost);
                }
                if (cost < b) {
                    best[center] = cost;
                }
            }
        }

        return ans == INF ? -1 : ans;
    }
}
```

<!-- tabs:end -->

<!-- solution:end -->

<!-- problem:end -->
