---
comments: true
difficulty: 困难
rating: 2281
source: 第 526 场周赛 Q4
tags:
    - 位运算
    - 树
    - 深度优先搜索
    - 数组
    - 动态规划
---

<!-- problem:start -->

# [4100. 平衡异或路径的最小开销](https://leetcode.cn/problems/minimum-cost-path-with-even-xor-parity)

[English Version](/solution/4100-4199/4100.Minimum%20Cost%20Path%20With%20Even%20XOR%20Parity/README_EN.md)

## 题目描述

<!-- description:start -->

<p>给你一棵含有 <code>n</code> 个节点的树，节点编号从 0 到 <code>n - 1</code>，用一个二维整数数组 <code>edges</code> 表示。<code>edges[i] = [u<sub>i</sub>, v<sub>i</sub>, c<sub>i</sub>]</code> 表示节点 <code>u<sub>i</sub></code> 和 <code>v<sub>i</sub></code> 之间的一条边，其开销为 <code>c<sub>i</sub></code>。</p>

<p>同时给你一个长度为 <code>n</code> 的整数数组 <code>values</code>，其中 <code>values[i]</code> 是节点 <code>i</code> 的值。</p>

<p>如果两个&nbsp;<strong>不同&nbsp;</strong>节点之间的路径上所有节点（包括两个端点）的值的按位异或结果在二进制表示中含有&nbsp;<strong>偶数&nbsp;</strong>个置位，则称该路径为 <strong>平衡异或</strong> 路径。</p>

<p>一条路径的&nbsp;<strong>开销&nbsp;</strong>是其所有边开销的总和。</p>

<p>返回一条平衡异或路径的&nbsp;<strong>最小开销&nbsp;</strong>。如果不存在这样的路径，返回 -1。</p>

<p><strong>置位&nbsp;</strong>是指一个数字的二进制表示中值为 1 的位。数字 0 含有零个置位。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<p><img alt="" src="https://fastly.jsdelivr.net/gh/doocs/leetcode@main/solution/4100-4199/4100.Minimum%20Cost%20Path%20With%20Even%20XOR%20Parity/images/4763e1ffdrawio.png" style="width: 300px; height: 300px;" /></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">edges = [[0,1,4],[0,2,6],[0,3,3],[3,4,5]], values = [3,1,7,1,3]</span></p>

<p><strong>输出：</strong> <span class="example-io">7</span></p>

<p><strong>解释：</strong></p>
<table>
	<thead>
		<tr>
			<th style="padding: 5px; text-align: center;">平衡异或路径</th>
			<th style="padding: 5px; text-align: center;">异或值</th>
			<th style="padding: 5px; text-align: center;">总开销</th>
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
<p>最小开销为 7，由路径 <code>1 - 0 - 3</code> 达成。因此，答案为 7。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<p><img alt="" src="https://fastly.jsdelivr.net/gh/doocs/leetcode@main/solution/4100-4199/4100.Minimum%20Cost%20Path%20With%20Even%20XOR%20Parity/images/4763e2drawio.png" style="width: 300px; height: 132px;" /></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">edges = [[0,1,5],[1,2,10]], values = [1,7,3]</span></p>

<p><strong>输出：</strong> <span class="example-io">5</span></p>

<p><strong>解释：</strong></p>

<table>
	<thead>
		<tr>
			<th style="padding: 5px; text-align: center;">平衡异或路径</th>
			<th style="padding: 5px; text-align: center;">异或值</th>
			<th style="padding: 5px; text-align: center;">总开销</th>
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

<p>最小开销为 5，由路径 <code>0 - 1</code> 达成。因此，答案为 5。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<p><img alt="" src="https://fastly.jsdelivr.net/gh/doocs/leetcode@main/solution/4100-4199/4100.Minimum%20Cost%20Path%20With%20Even%20XOR%20Parity/images/4743e3drawio.png" style="width: 300px; height: 215px;" /></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">edges = [[0,1,5],[0,2,7],[0,3,9]], values = [1,3,5,9]</span></p>

<p><strong>输出：</strong> <span class="example-io">-1</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>任意两个不同节点之间的路径异或值在二进制下都含有奇数个置位。</li>
	<li>因此，不存在平衡异或路径，所以答案为 -1。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>edges.length == n - 1</code></li>
	<li><code>edges[i] = [u<sub>i</sub>, v<sub>i</sub>, c<sub>i</sub>]</code>
	<ul>
		<li><code>0 &lt;= u<sub>i</sub>, v<sub>i</sub> &lt;= n - 1</code></li>
		<li><code>1 &lt;= c<sub>i</sub> &lt;= 10<sup>9</sup></code></li>
	</ul>
	</li>
	<li><code>values.length == n</code></li>
	<li><code>1 &lt;= values[i] &lt;= 10<sup>9</sup></code></li>
	<li><code>edges</code> 表示一棵合法的树。</li>
</ul>

<!-- description:end -->

## 解法

<!-- solution:start -->

### 方法一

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

    minCost = minActivationCost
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

    public int minCost(int[][] edges, int[] values) {
        return minActivationCost(edges, values);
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

    int minCost(vector<vector<int>>& edges, vector<int>& values) {
        return minActivationCost(edges, values);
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

func minCost(edges [][]int, values []int) int {
    return minActivationCost(edges, values)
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

const minCost = minActivationCost;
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

var minCost = minActivationCost;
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

    public int MinCost(int[][] edges, int[] values) {
        return MinActivationCost(edges, values);
    }
}
```

<!-- tabs:end -->

<!-- solution:end -->

<!-- problem:end -->
