---
comments: true
difficulty: 困难
rating: 2352
source: 第 155 场双周赛 Q4
tags:
    - 位运算
    - 图
    - 拓扑排序
    - 数组
    - 动态规划
    - 位掩码
---

<!-- problem:start -->

# [3530. 有向无环图中合法拓扑排序的最大利润](https://leetcode.cn/problems/maximum-profit-from-valid-topological-order-in-dag)

[English Version](/solution/3500-3599/3530.Maximum%20Profit%20from%20Valid%20Topological%20Order%20in%20DAG/README_EN.md)

## 题目描述

<!-- description:start -->

<p>给你一个由 <code>n</code> 个节点组成的<strong>有向无环图（DAG）</strong>，节点编号从 <code>0</code> 到 <code>n - 1</code>，通过二维数组 <code>edges</code> 表示，其中 <code>edges[i] = [u<sub>i</sub>, v<sub>i</sub>]</code> 表示一条从节点 <code>u<sub>i</sub></code> 指向节点 <code>v<sub>i</sub></code> 的有向边。每个节点都有一个对应的&nbsp;<strong>得分&nbsp;</strong>，由数组 <code>score</code> 给出，其中 <code>score[i]</code> 表示节点 <code>i</code> 的得分。</p>

<p>你需要以&nbsp;<strong>有效的拓扑排序&nbsp;</strong>顺序处理这些节点。每个节点在处理顺序中被分配一个编号从 <strong>1</strong> 开始的位置。</p>

<p>将每个节点的得分乘以其在拓扑排序中的位置，然后求和，得到的值称为&nbsp;<strong>利润</strong>。</p>

<p>请返回在所有合法拓扑排序中可获得的&nbsp;<strong>最大利润&nbsp;</strong>。</p>

<p><strong>拓扑排序&nbsp;</strong>是一个对 DAG 中所有节点的线性排序，使得每条有向边 <code>u → v</code> 中，节点 <code>u</code> 都出现在 <code>v</code> 之前。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 2, edges = [[0,1]], score = [2,3]</span></p>

<p><strong>输出：</strong> <span class="example-io">8</span></p>

<p><strong>解释：</strong></p>

<p><img src="https://fastly.jsdelivr.net/gh/doocs/leetcode@main/solution/3500-3599/3530.Maximum%20Profit%20from%20Valid%20Topological%20Order%20in%20DAG/images/1745660258-BXXGjv-screenshot-2025-03-11-at-021131.png" style="width: 200px; height: 89px;" /></p>

<p>节点 1 依赖于节点 0，因此一个合法顺序是 <code>[0, 1]</code>。</p>

<table style="border: 1px solid black;">
	<thead>
		<tr>
			<th style="border: 1px solid black;">节点</th>
			<th style="border: 1px solid black;">处理顺序</th>
			<th style="border: 1px solid black;">得分</th>
			<th style="border: 1px solid black;">乘数</th>
			<th style="border: 1px solid black;">利润计算</th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td style="border: 1px solid black;">0</td>
			<td style="border: 1px solid black;">第 1 个</td>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">2 × 1 = 2</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">第 2 个</td>
			<td style="border: 1px solid black;">3</td>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;">3 × 2 = 6</td>
		</tr>
	</tbody>
</table>

<p>所有合法拓扑排序中可获得的最大总利润是 <code>2 + 6 = 8</code>。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 3, edges = [[0,1],[0,2]], score = [1,6,3]</span></p>

<p><strong>输出：</strong> <span class="example-io">25</span></p>

<p><strong>解释：</strong></p>

<p><img alt="" src="https://fastly.jsdelivr.net/gh/doocs/leetcode@main/solution/3500-3599/3530.Maximum%20Profit%20from%20Valid%20Topological%20Order%20in%20DAG/images/1745660268-mJrEKY-screenshot-2025-03-11-at-023558.png" style="width: 200px; height: 124px;" /></p>

<p>节点 1 和 2 都依赖于节点 0，因此最优的合法顺序是 <code>[0, 2, 1]</code>。</p>

<table style="border: 1px solid black;">
	<thead>
		<tr>
			<th style="border: 1px solid black;">节点</th>
			<th style="border: 1px solid black;">处理顺序</th>
			<th style="border: 1px solid black;">得分</th>
			<th style="border: 1px solid black;">乘数</th>
			<th style="border: 1px solid black;">利润计算</th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td style="border: 1px solid black;">0</td>
			<td style="border: 1px solid black;">第 1 个</td>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">1 × 1 = 1</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;">第 2 个</td>
			<td style="border: 1px solid black;">3</td>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;">3 × 2 = 6</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">第 3 个</td>
			<td style="border: 1px solid black;">6</td>
			<td style="border: 1px solid black;">3</td>
			<td style="border: 1px solid black;">6 × 3 = 18</td>
		</tr>
	</tbody>
</table>

<p>所有合法拓扑排序中可获得的最大总利润是 <code>1 + 6 + 18 = 25</code>。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n == score.length &lt;= 22</code></li>
	<li><code>1 &lt;= score[i] &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;= edges.length &lt;= n * (n - 1) / 2</code></li>
	<li><code>edges[i] == [u<sub>i</sub>, v<sub>i</sub>]</code> 表示一条从 <code>u<sub>i</sub></code> 到 <code>v<sub>i</sub></code> 的有向边。</li>
	<li><code>0 &lt;= u<sub>i</sub>, v<sub>i</sub> &lt; n</code></li>
	<li><code>u<sub>i</sub> != v<sub>i</sub></code></li>
	<li>输入图&nbsp;<strong>保证&nbsp;</strong>是一个 <strong>DAG</strong>。</li>
	<li>不存在重复的边。</li>
</ul>

<!-- description:end -->

## 解法

<!-- solution:start -->

### 方法一

<!-- thinking:start -->

> **思考**
>
> 1. **空 DAG 的重排不等式：**
>    如果 $E = \emptyset$，任何排列都是合法的拓扑序。为了最大化 $\sum \text{score}[i] \times \text{pos}[i]$，我们将分数按非递减顺序排序，并按 $\mathcal{O}(n \log n)$ 的时间依次分配位置 $1, 2, \dots, n$。
>
> 2. **偏序集的向下集（理想）：**
>    合法拓扑排序中的每个前缀节点都构成该 DAG 的一个**理想 / 向下集** $S$：对于每个 $u \in S$，$u$ 的所有祖先也必须属于 $S$。
>    我们不必遍历所有 $2^n$ 个位掩码，而只需访问表示合法向下集的掩码。
>
> 3. **按祖先数量进行拓扑重编号：**
>    计算每个节点的前置条件 $\text{req}[u]$ 的传递闭包。如果 $u$ 是 $v$ 的祖先，那么 $\text{req}[u] \subsetneq \text{req}[v]$，因此 $|\text{req}[u]| < |\text{req}[v]|$。
>    通过按祖先数量 $|\text{req}[u]|$ 对节点排序，每个节点的前置条件都占据比该节点本身更低的位位置（$\text{rank}(u) < \text{rank}(v)$）。
>
> 4. **直接生成向下集的进位：**
>    我们维护当前向下集 `visited` 及其极大元素 `last`（它们构成一个反链）。
>    在每一步中，我们找到最低的未置位比特 $i = \text{ctz}(\sim \text{visited})$。
>    任何包含 $i$ 的新向下集还必须包含 $i$ 的前置闭包 $\text{deps}[i]$，以及任何被保留的更高极大节点 `higher = last & (visited + 1)` 的前置闭包。
>    直接跳到 `visited = last | required[i]` 会绕过所有缺少这些必需祖先的非法掩码。
>
> 5. **DP 状态转移：**
>    由于 `last` 包含 `visited` 的极大元素，移除任意节点 $j \in \text{last}$ 都会留下一个合法的子向下集 $\text{previous} = \text{visited} \setminus \{j\}$。
>    因为 $j$ 被放在位置 $\text{pos} = \text{popcount}(\text{visited})$：
>    $$\text{dp}[\text{visited}] = \max_{j \in \text{last}} \big(\text{dp}[\text{visited} \setminus \{j\}] + \text{weight}[j] \times \text{pos}\big)$$
>    由于 $\text{previous} < \text{visited}$ 在整数值上严格成立，$\text{dp}[\text{previous}]$ 保证已经被计算过。

<!-- thinking:end -->

<!-- tabs:start -->

#### Python3

```python
class Solution:
    def maxProfit(self, n: int, edges: List[List[int]], score: List[int]) -> int:
        if not edges:
            score.sort()
            return sum(s * i for i, s in enumerate(score, 1))

        req = [0] * n
        for u, v in edges:
            req[v] |= 1 << u

        for k in range(n):
            k_bit = 1 << k
            for i in range(n):
                if req[i] & k_bit:
                    req[i] |= req[k]

        groups = [0] * n
        for i in range(n):
            groups[req[i].bit_count()] |= 1 << i

        weight = [0] * n
        deps = [0] * n
        node_bit = [0] * n

        rank = 0
        for count in range(n):
            x = groups[count]
            while x:
                low_x = x & -x
                i = low_x.bit_length() - 1
                x ^= low_x
                node_bit[i] = 1 << rank
                weight[rank] = score[i]
                y = req[i]
                while y:
                    low_y = y & -y
                    deps[rank] |= node_bit[low_y.bit_length() - 1]
                    y ^= low_y
                rank += 1

        dp = [0] * (1 << n)
        required = [0] * 33
        all_mask = (1 << n) - 1

        visited = 0
        last = 0

        while visited != all_mask:
            i = (~visited & (visited + 1)).bit_length() - 1
            higher = last & (visited + 1)
            idx = (higher & -higher).bit_length() - 1 if higher else 32
            req_i = deps[i] | required[idx]
            required[i] = req_i
            last = higher | (1 << i)
            visited = last | req_i

            best = 0
            pos = visited.bit_count()
            x = last
            while x:
                low_x = x & -x
                j = low_x.bit_length() - 1
                x ^= low_x
                val = dp[visited ^ (1 << j)] + weight[j] * pos
                if val > best:
                    best = val
            dp[visited] = best

        return dp[all_mask]
```

#### Java

```java
class Solution {
    public int maxProfit(int n, int[][] edges, int[] score) {
        if (edges.length == 0) {
            Arrays.sort(score);
            int profit = 0;
            for (int i = 0; i < n; ++i) {
                profit += score[i] * (i + 1);
            }
            return profit;
        }

        int[] req = new int[n];
        for (int[] e : edges) {
            req[e[1]] |= (1 << e[0]);
        }
        for (int k = 0; k < n; ++k) {
            for (int i = 0; i < n; ++i) {
                if (((req[i] >> k) & 1) == 1) {
                    req[i] |= req[k];
                }
            }
        }

        int[] groups = new int[n];
        for (int i = 0; i < n; ++i) {
            groups[Integer.bitCount(req[i])] |= (1 << i);
        }

        int[] weight = new int[n];
        int[] deps = new int[n];
        int[] bit = new int[n];

        int rank = 0;
        for (int count = 0; count < n; ++count) {
            for (int x = groups[count]; x != 0; x &= x - 1) {
                int i = Integer.numberOfTrailingZeros(x);
                bit[i] = (1 << rank);
                weight[rank] = score[i];
                for (int y = req[i]; y != 0; y &= y - 1) {
                    deps[rank] |= bit[Integer.numberOfTrailingZeros(y)];
                }
                ++rank;
            }
        }

        int[] dp = new int[1 << n];
        int[] required = new int[33];
        int all = (1 << n) - 1;

        for (int visited = 0, last = 0; visited != all;) {
            int i = Integer.numberOfTrailingZeros(~visited);
            int higher = last & (visited + 1);
            required[i] = deps[i] | required[Integer.numberOfTrailingZeros(higher)];
            last = higher | (1 << i);
            visited = last | required[i];

            int best = 0;
            int pos = Integer.bitCount(visited);
            for (int x = last; x != 0; x &= x - 1) {
                int j = Integer.numberOfTrailingZeros(x);
                int previous = visited ^ (1 << j);
                best = Math.max(best, dp[previous] + weight[j] * pos);
            }
            dp[visited] = best;
        }

        return dp[all];
    }
}
```

#### C++

```cpp
class Solution {
public:
    int maxProfit(int n, vector<vector<int>>& edges, vector<int>& score) {
        if (edges.empty()) {
            sort(score.begin(), score.end());
            int profit = 0;
            for (int i = 0; i < n; ++i) {
                profit += score[i] * (i + 1);
            }
            return profit;
        }

        vector<uint32_t> req(n, 0);
        for (const auto& e : edges) {
            req[e[1]] |= (1U << e[0]);
        }
        for (int k = 0; k < n; ++k) {
            for (int i = 0; i < n; ++i) {
                if ((req[i] >> k) & 1) {
                    req[i] |= req[k];
                }
            }
        }

        vector<uint32_t> groups(n, 0);
        for (int i = 0; i < n; ++i) {
            groups[std::popcount(req[i])] |= (1U << i);
        }

        vector<int> weight(n);
        vector<uint32_t> deps(n, 0);
        vector<uint32_t> bit(n, 0);

        int rank = 0;
        for (int count = 0; count < n; ++count) {
            for (uint32_t x = groups[count]; x; x &= x - 1) {
                int i = std::countr_zero(x);
                bit[i] = (1U << rank);
                weight[rank] = score[i];
                for (uint32_t y = req[i]; y; y &= y - 1) {
                    deps[rank] |= bit[std::countr_zero(y)];
                }
                ++rank;
            }
        }

        vector<int> dp(1U << n, 0);
        uint32_t required[33] = {0};
        const uint32_t all = (1U << n) - 1;

        for (uint32_t visited = 0, last = 0; visited != all;) {
            uint32_t i = std::countr_one(visited);
            uint32_t higher = last & (visited + 1);
            required[i] = deps[i] | required[std::countr_zero(higher)];
            last = higher | (1U << i);
            visited = last | required[i];

            int best = 0;
            int pos = std::popcount(visited);
            for (uint32_t x = last; x; x &= x - 1) {
                uint32_t j = std::countr_zero(x);
                uint32_t previous = visited ^ (1U << j);
                best = max(best, dp[previous] + weight[j] * pos);
            }
            dp[visited] = best;
        }

        return dp[all];
    }
};
```

#### Go

```go
func maxProfit(n int, edges [][]int, score []int) int {
    if len(edges) == 0 {
        sort.Ints(score)
        profit := 0
        for i, s := range score {
            profit += s * (i + 1)
        }
        return profit
    }

    req := make([]uint32, n)
    for _, e := range edges {
        req[e[1]] |= 1 << e[0]
    }
    for k := 0; k < n; k++ {
        for i := 0; i < n; i++ {
            if (req[i]>>k)&1 == 1 {
                req[i] |= req[k]
            }
        }
    }

    groups := make([]uint32, n)
    for i := 0; i < n; i++ {
        groups[bits.OnesCount32(req[i])] |= 1 << i
    }

    weight := make([]int, n)
    deps := make([]uint32, n)
    bit := make([]uint32, n)

    rank := 0
    for count := 0; count < n; count++ {
        for x := groups[count]; x != 0; x &= x - 1 {
            i := bits.TrailingZeros32(x)
            bit[i] = 1 << rank
            weight[rank] = score[i]
            for y := req[i]; y != 0; y &= y - 1 {
                deps[rank] |= bit[bits.TrailingZeros32(y)]
            }
            rank++
        }
    }

    dp := make([]int, 1<<n)
    var required [33]uint32
    all := uint32((1 << n) - 1)

    for visited, last := uint32(0), uint32(0); visited != all; {
        i := bits.TrailingZeros32(^visited)
        higher := last & (visited + 1)
        required[i] = deps[i] | required[bits.TrailingZeros32(higher)]
        last = higher | (1 << i)
        visited = last | required[i]

        best := 0
        pos := bits.OnesCount32(visited)
        for x := last; x != 0; x &= x - 1 {
            j := bits.TrailingZeros32(x)
            prev := visited ^ (1 << j)
            val := dp[prev] + weight[j]*pos
            if val > best {
                best = val
            }
        }
        dp[visited] = best
    }

    return dp[all]
}
```

#### TypeScript

```ts
function maxProfit(n: number, edges: number[][], score: number[]): number {
    if (edges.length === 0) {
        score.sort((a, b) => a - b);
        let profit = 0;
        for (let i = 0; i < n; ++i) {
            profit += score[i] * (i + 1);
        }
        return profit;
    }

    const req = new Uint32Array(n);
    for (let i = 0; i < edges.length; ++i) {
        req[edges[i][1]] |= 1 << edges[i][0];
    }
    for (let k = 0; k < n; ++k) {
        for (let i = 0; i < n; ++i) {
            if ((req[i] >> k) & 1) {
                req[i] |= req[k];
            }
        }
    }

    function popcount(v: number): number {
        v = v - ((v >>> 1) & 0x55555555);
        v = (v & 0x33333333) + ((v >>> 2) & 0x33333333);
        return (((v + (v >>> 4)) & 0x0f0f0f0f) * 0x01010101) >>> 24;
    }

    function ctz(v: number): number {
        return v ? 31 - Math.clz32(v & -v) : 32;
    }

    const groups = new Uint32Array(n);
    for (let i = 0; i < n; ++i) {
        groups[popcount(req[i])] |= 1 << i;
    }

    const weight = new Int32Array(n);
    const deps = new Uint32Array(n);
    const bit = new Uint32Array(n);

    let rank = 0;
    for (let count = 0; count < n; ++count) {
        for (let x = groups[count]; x !== 0; x = (x & (x - 1)) >>> 0) {
            const i = ctz(x);
            bit[i] = 1 << rank;
            weight[rank] = score[i];
            for (let y = req[i]; y !== 0; y = (y & (y - 1)) >>> 0) {
                deps[rank] |= bit[ctz(y)];
            }
            ++rank;
        }
    }

    const dp = new Int32Array(1 << n);
    const required = new Uint32Array(33);
    const all = (1 << n) - 1;

    let visited = 0;
    let last = 0;

    while (visited !== all) {
        const i = ctz(~visited >>> 0);
        const higher = (last & (visited + 1)) >>> 0;
        required[i] = deps[i] | required[ctz(higher)];
        last = (higher | (1 << i)) >>> 0;
        visited = (last | required[i]) >>> 0;

        let best = 0;
        const pos = popcount(visited);
        for (let x = last; x !== 0; x = (x & (x - 1)) >>> 0) {
            const j = ctz(x);
            const previous = visited ^ (1 << j);
            const val = dp[previous] + weight[j] * pos;
            if (val > best) best = val;
        }
        dp[visited] = best;
    }

    return dp[all];
}
```

#### JavaScript

```js
/**
 * @param {number} n
 * @param {number[][]} edges
 * @param {number[]} score
 * @return {number}
 */
var maxProfit = function (n, edges, score) {
    if (edges.length === 0) {
        score.sort((a, b) => a - b);
        let profit = 0;
        for (let i = 0; i < n; ++i) {
            profit += score[i] * (i + 1);
        }
        return profit;
    }

    const req = new Uint32Array(n);
    for (let i = 0; i < edges.length; ++i) {
        req[edges[i][1]] |= 1 << edges[i][0];
    }
    for (let k = 0; k < n; ++k) {
        for (let i = 0; i < n; ++i) {
            if ((req[i] >> k) & 1) {
                req[i] |= req[k];
            }
        }
    }

    function popcount(v) {
        v = v - ((v >>> 1) & 0x55555555);
        v = (v & 0x33333333) + ((v >>> 2) & 0x33333333);
        return (((v + (v >>> 4)) & 0x0f0f0f0f) * 0x01010101) >>> 24;
    }

    function ctz(v) {
        return v ? 31 - Math.clz32(v & -v) : 32;
    }

    const groups = new Uint32Array(n);
    for (let i = 0; i < n; ++i) {
        groups[popcount(req[i])] |= 1 << i;
    }

    const weight = new Int32Array(n);
    const deps = new Uint32Array(n);
    const bit = new Uint32Array(n);

    let rank = 0;
    for (let count = 0; count < n; ++count) {
        for (let x = groups[count]; x !== 0; x = (x & (x - 1)) >>> 0) {
            const i = ctz(x);
            bit[i] = 1 << rank;
            weight[rank] = score[i];
            for (let y = req[i]; y !== 0; y = (y & (y - 1)) >>> 0) {
                deps[rank] |= bit[ctz(y)];
            }
            ++rank;
        }
    }

    const dp = new Int32Array(1 << n);
    const required = new Uint32Array(33);
    const all = (1 << n) - 1;

    let visited = 0;
    let last = 0;

    while (visited !== all) {
        const i = ctz(~visited >>> 0);
        const higher = (last & (visited + 1)) >>> 0;
        required[i] = deps[i] | required[ctz(higher)];
        last = (higher | (1 << i)) >>> 0;
        visited = (last | required[i]) >>> 0;

        let best = 0;
        const pos = popcount(visited);
        for (let x = last; x !== 0; x = (x & (x - 1)) >>> 0) {
            const j = ctz(x);
            const previous = visited ^ (1 << j);
            const val = dp[previous] + weight[j] * pos;
            if (val > best) best = val;
        }
        dp[visited] = best;
    }

    return dp[all];
};
```

#### C#

```cs
using System;
using System.Collections.Generic;
using System.Numerics;

public class Solution {
    public int MaxProfit(int n, int[][] edges, int[] score) {
        if (edges.Length == 0) {
            Array.Sort(score);
            int profit = 0;
            for (int i = 0; i < n; ++i) {
                profit += score[i] * (i + 1);
            }
            return profit;
        }

        uint[] req = new uint[n];
        foreach (var e in edges) {
            req[e[1]] |= (1U << e[0]);
        }
        for (int k = 0; k < n; ++k) {
            for (int i = 0; i < n; ++i) {
                if (((req[i] >> k) & 1) == 1) {
                    req[i] |= req[k];
                }
            }
        }

        uint[] groups = new uint[n];
        for (int i = 0; i < n; ++i) {
            groups[BitOperations.PopCount(req[i])] |= (1U << i);
        }

        int[] weight = new int[n];
        uint[] deps = new uint[n];
        uint[] bit = new uint[n];

        int rank = 0;
        for (int count = 0; count < n; ++count) {
            for (uint x = groups[count]; x != 0; x &= x - 1) {
                int i = BitOperations.TrailingZeroCount(x);
                bit[i] = (1U << rank);
                weight[rank] = score[i];
                for (uint y = req[i]; y != 0; y &= y - 1) {
                    deps[rank] |= bit[BitOperations.TrailingZeroCount(y)];
                }
                ++rank;
            }
        }

        int[] dp = new int[1 << n];
        uint[] required = new uint[33];
        uint all = (1U << n) - 1;

        for (uint visited = 0, last = 0; visited != all;) {
            int i = BitOperations.TrailingZeroCount(~visited);
            uint higher = last & (visited + 1);
            required[i] = deps[i] | required[BitOperations.TrailingZeroCount(higher)];
            last = higher | (1U << i);
            visited = last | required[i];

            int best = 0;
            int pos = BitOperations.PopCount(visited);
            for (uint x = last; x != 0; x &= x - 1) {
                int j = BitOperations.TrailingZeroCount(x);
                uint previous = visited ^ (1U << j);
                best = Math.Max(best, dp[previous] + weight[j] * pos);
            }
            dp[visited] = best;
        }

        return dp[all];
    }
}
```

<!-- tabs:end -->

<!-- solution:end -->

<!-- problem:end -->
