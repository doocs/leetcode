---
comments: true
difficulty: 中等
rating: 1861
source: 第 198 场双周赛 Q3
---

<!-- problem:start -->

# [4146. 切换和衰减惩罚下的最大得分 I](https://leetcode.cn/problems/maximum-score-with-switching-and-decay-penalties-i)

[English Version](/solution/4100-4199/4146.Maximum%20Score%20With%20Switching%20and%20Decay%20Penalties%20I/README_EN.md)

## 题目描述

<!-- description:start -->

<p>给你一个大小为 <code>n x 3</code> 的二维整数数组 <code>events</code>，一个 <code>3 x 3</code> 的整数矩阵 <code>transitionCost</code>，以及一个长度为 3 的整数数组 <code>decay</code>。</p>

<p>一共有 <code>n</code> 个时间步骤，编号为 0 到 <code>n - 1</code>。在每一个步骤中，你 <strong>恰好处于</strong> 3 个状态中的一个，分别标记为 0、1 和 2。在步骤 <code>i</code> 处于状态 <code>s</code> 可以获得 <code>events[i][s]</code> 分。</p>

<p>步骤 0 的状态由你自由选择，且不需要支付任何代价。</p>

<p>对于从 1 到 <code>n - 1</code> 的每个步骤 <code>i</code>，设 <code>prev</code> 为步骤 <code>i - 1</code> 的状态，<code>cur</code> 为步骤 <code>i</code> 的状态。你必须在步骤 <code>i</code> 支付 <strong>恰好一种</strong> 惩罚：</p>

<ul>
	<li>如果 <code>cur != prev</code>，你需要支付 <code>transitionCost[prev][cur]</code>。</li>
	<li>如果 <code>cur == prev</code>，你需要支付 <code>decay[cur] * k</code>，其中 <code>k</code> 是满足步骤 <code>i - k</code> 到步骤 <code>i - 1</code> <strong>全部</strong> 处于状态 <code>cur</code> 的 <strong>最大</strong> 整数。</li>
</ul>

<p>你的 <strong>得分</strong> 是获得的所有分数 <strong>减去</strong> 支付的所有 <strong>惩罚</strong> 的总和。</p>

<p>返回你能获得的 <strong>最大</strong> 得分。</p>

<p>请注意，<code>transitionCost</code> 不一定是 <strong>对称</strong> 的。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">events = [[9,2,1],[8,3,1],[2,7,1],[9,2,1]], transitionCost = [[0,1,6],[1,0,6],[6,6,0]], decay = [4,1,1]</span></p>

<p><strong>输出：</strong> <span class="example-io">27</span></p>

<p><strong>解释：</strong></p>

<p>选择状态 <code>[0, 0, 1, 0]</code>。</p>

<table border="1" bordercolor="#ccc" cellpadding="5" cellspacing="0" style="border-collapse:collapse;">
	<thead>
		<tr>
			<th scope="col" style="text-align:center;">步骤</th>
			<th scope="col" style="text-align:center;">状态</th>
			<th scope="col" style="text-align:center;">得分</th>
			<th scope="col" style="text-align:center;">惩罚</th>
			<th scope="col" style="text-align:center;">累积得分</th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td style="text-align:center;">0</td>
			<td style="text-align:center;">0</td>
			<td style="text-align:center;">9</td>
			<td style="text-align:center;">0 (免费)</td>
			<td style="text-align:center;">9</td>
		</tr>
		<tr>
			<td style="text-align:center;">1</td>
			<td style="text-align:center;">0</td>
			<td style="text-align:center;">8</td>
			<td style="text-align:center;">4 (保持, k = 1)</td>
			<td style="text-align:center;">13</td>
		</tr>
		<tr>
			<td style="text-align:center;">2</td>
			<td style="text-align:center;">1</td>
			<td style="text-align:center;">7</td>
			<td style="text-align:center;">1 (切换)</td>
			<td style="text-align:center;">19</td>
		</tr>
		<tr>
			<td style="text-align:center;">3</td>
			<td style="text-align:center;">0</td>
			<td style="text-align:center;">9</td>
			<td style="text-align:center;">1 (切换)</td>
			<td style="text-align:center;">27</td>
		</tr>
	</tbody>
</table>

<p>因此，答案是 27。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">events = [[5,1,1],[1,8,1],[5,1,1]], transitionCost = [[0,2,9],[9,0,9],[9,9,0]], decay = [1,1,1]</span></p>

<p><strong>输出：</strong> <span class="example-io">11</span></p>

<p><strong>解释：</strong></p>

<p>选择状态 <code>[0, 1, 1]</code>。</p>

<table border="1" bordercolor="#ccc" cellpadding="5" cellspacing="0" style="border-collapse:collapse;">
	<thead>
		<tr>
			<th scope="col" style="text-align:center;">步骤</th>
			<th scope="col" style="text-align:center;">状态</th>
			<th scope="col" style="text-align:center;">得分</th>
			<th scope="col" style="text-align:center;">惩罚</th>
			<th scope="col" style="text-align:center;">累积得分</th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td style="text-align:center;">0</td>
			<td style="text-align:center;">0</td>
			<td style="text-align:center;">5</td>
			<td style="text-align:center;">0 (免费)</td>
			<td style="text-align:center;">5</td>
		</tr>
		<tr>
			<td style="text-align:center;">1</td>
			<td style="text-align:center;">1</td>
			<td style="text-align:center;">8</td>
			<td style="text-align:center;">2 (切换)</td>
			<td style="text-align:center;">11</td>
		</tr>
		<tr>
			<td style="text-align:center;">2</td>
			<td style="text-align:center;">1</td>
			<td style="text-align:center;">1</td>
			<td style="text-align:center;">1 (保持, k = 1)</td>
			<td style="text-align:center;">11</td>
		</tr>
	</tbody>
</table>

<p>因此，答案是 11。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">events = [[6,2,1],[6,2,1],[6,2,1]], transitionCost = [[0,9,9],[9,0,9],[9,9,0]], decay = [1,1,1]</span></p>

<p><strong>输出：</strong> <span class="example-io">15</span></p>

<p><strong>解释：</strong></p>

<p>选择状态 <code>[0, 0, 0]</code>。</p>

<table border="1" bordercolor="#ccc" cellpadding="5" cellspacing="0" style="border-collapse:collapse;">
	<thead>
		<tr>
			<th scope="col" style="text-align:center;">步骤</th>
			<th scope="col" style="text-align:center;">状态</th>
			<th scope="col" style="text-align:center;">得分</th>
			<th scope="col" style="text-align:center;">惩罚</th>
			<th scope="col" style="text-align:center;">累积得分</th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td style="text-align:center;">0</td>
			<td style="text-align:center;">0</td>
			<td style="text-align:center;">6</td>
			<td style="text-align:center;">0 (免费)</td>
			<td style="text-align:center;">6</td>
		</tr>
		<tr>
			<td style="text-align:center;">1</td>
			<td style="text-align:center;">0</td>
			<td style="text-align:center;">6</td>
			<td style="text-align:center;">1 (保持, k = 1)</td>
			<td style="text-align:center;">11</td>
		</tr>
		<tr>
			<td style="text-align:center;">2</td>
			<td style="text-align:center;">0</td>
			<td style="text-align:center;">6</td>
			<td style="text-align:center;">2 (保持, k = 2)</td>
			<td style="text-align:center;">15</td>
		</tr>
	</tbody>
</table>

<p>因此，答案是 15。</p>
</div>

<p><strong class="example">示例 4：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">events = [[-1,-4,-4],[-1,-4,-4]], transitionCost = [[0,5,5],[5,0,5],[5,5,0]], decay = [3,3,3]</span></p>

<p><strong>输出：</strong> <span class="example-io">-5</span></p>

<p><strong>解释：</strong></p>

<p>选择状态 <code>[0, 0]</code>。</p>

<table border="1" bordercolor="#ccc" cellpadding="5" cellspacing="0" style="border-collapse:collapse;">
	<thead>
		<tr>
			<th scope="col" style="text-align:center;">步骤</th>
			<th scope="col" style="text-align:center;">状态</th>
			<th scope="col" style="text-align:center;">得分</th>
			<th scope="col" style="text-align:center;">惩罚</th>
			<th scope="col" style="text-align:center;">累积得分</th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td style="text-align:center;">0</td>
			<td style="text-align:center;">0</td>
			<td style="text-align:center;">-1</td>
			<td style="text-align:center;">0 (免费)</td>
			<td style="text-align:center;">-1</td>
		</tr>
		<tr>
			<td style="text-align:center;">1</td>
			<td style="text-align:center;">0</td>
			<td style="text-align:center;">-1</td>
			<td style="text-align:center;">3 (保持, k = 1)</td>
			<td style="text-align:center;">-5</td>
		</tr>
	</tbody>
</table>

<p>因此，答案是 -5。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n == events.length &lt;= 1000</code></li>
	<li><code>events[i].length == 3</code></li>
	<li><code>-10<sup>5</sup> &lt;= events[i][j] &lt;= 10<sup>5</sup></code></li>
	<li><code>transitionCost.length == transitionCost[u].length == 3</code></li>
	<li><code>0 &lt;= transitionCost[u][v] &lt;= 10<sup>9</sup></code></li>
	<li><code>transitionCost[u][u] == 0</code></li>
	<li><code>decay.length == 3</code></li>
	<li><code>0 &lt;= decay[s] &lt;= 10<sup>5</sup></code></li>
</ul>

<!-- description:end -->

## 解法

<!-- solution:start -->

### 方法一：动态规划

<!-- thinking:start -->

> **思考**
>
> $n$ 达到 $1000$，状态只有 $3$ 个。如果只记录当前步和当前状态，就无法知道已经连续停留了多久，而停留惩罚等于 $\textit{decay}[s]\times k$，其中 $k$ 是进入本步之前已经连续停留的步数。
>
> 因此把连续停留长度也放进状态。设 $f[i][\textit{cur}][k]$ 表示走到第 $i$ 步、当前状态为 $\textit{cur}$、并且已经连续处于该状态 $k$ 步时的最大得分。第 $0$ 步没有惩罚，连续长度为 $1$。
>
> 从状态 $\textit{prev}$ 切换到不同的 $\textit{cur}$ 时，新连续长度为 $1$，只需取上一步该 $\textit{prev}$ 的最优得分，再减去切换代价。继续停留时，惩罚由上一步的连续长度 $k$ 决定，新长度变成 $k+1$。
>
> $n\le 1000$，三维状态数约为 $3n^2$，转移再枚举上一状态和连续长度，总复杂度可以接受。

<!-- thinking:end -->

我们定义 $f[i][\textit{cur}][k]$ 表示处理完第 $i$ 步、当前处于状态 $\textit{cur}$、且该状态已经连续出现 $k$ 步时的最大得分。初始时 $f[0][\textit{cur}][1]=\textit{events}[0][\textit{cur}]$，其余为负无穷。

对 $i=1,\ldots,n-1$ 枚举当前状态 $\textit{cur}$ 与上一步状态 $\textit{prev}$。若二者不同，则上一步任意连续长度都可以切换，新状态的连续长度为 $1$，得分增加 $\textit{events}[i][\textit{cur}]-\textit{transitionCost}[\textit{prev}][\textit{cur}]$。若二者相同，则只能从上一步的连续长度 $k$ 转移到 $k+1$，得分增加 $\textit{events}[i][\textit{cur}]-\textit{decay}[\textit{cur}]\times k$。

最后在 $f[n-1]$ 的全部可达状态中取最大值。

时间复杂度 $O(n^2)$，空间复杂度 $O(n^2)$。其中 $n$ 是步数。

<!-- tabs:start -->

#### Python3

```python
from math import inf


class Solution:
    def maxScore(
        self, events: list[list[int]], transitionCost: list[list[int]], decay: list[int]
    ) -> int:
        n = len(events)
        f = [[[-inf] * (n + 1) for _ in range(3)] for _ in range(n)]
        for cur in range(3):
            f[0][cur][1] = events[0][cur]
        for i in range(1, n):
            for cur in range(3):
                for prev in range(3):
                    if cur != prev:
                        best = max(f[i - 1][prev])
                        score = events[i][cur] - transitionCost[prev][cur]
                        f[i][cur][1] = max(f[i][cur][1], best + score)
                    else:
                        for k in range(1, i + 1):
                            score = events[i][cur] - decay[cur] * k
                            f[i][cur][k + 1] = max(
                                f[i][cur][k + 1], f[i - 1][cur][k] + score
                            )
        return int(max(max(f[n - 1][cur][1:]) for cur in range(3)))
```

#### Java

```java
class Solution {
    public long maxScore(int[][] events, int[][] transitionCost, int[] decay) {
        int n = events.length;
        long inf = Long.MAX_VALUE / 2;
        long[][][] f = new long[n][3][n + 1];
        for (var i = 0; i < n; i++) {
            for (var cur = 0; cur < 3; cur++) {
                Arrays.fill(f[i][cur], -inf);
            }
        }
        for (var cur = 0; cur < 3; cur++) {
            f[0][cur][1] = events[0][cur];
        }
        for (var i = 1; i < n; i++) {
            for (var cur = 0; cur < 3; cur++) {
                for (var prev = 0; prev < 3; prev++) {
                    if (cur != prev) {
                        long best = -inf;
                        for (var k = 1; k <= i; k++) {
                            best = Math.max(best, f[i - 1][prev][k]);
                        }
                        var score = (long) events[i][cur] - transitionCost[prev][cur];
                        f[i][cur][1] = Math.max(f[i][cur][1], best + score);
                    } else {
                        for (var k = 1; k <= i; k++) {
                            var score = (long) events[i][cur] - (long) decay[cur] * k;
                            f[i][cur][k + 1] = Math.max(f[i][cur][k + 1], f[i - 1][cur][k] + score);
                        }
                    }
                }
            }
        }
        var ans = -inf;
        for (var cur = 0; cur < 3; cur++) {
            for (var k = 1; k <= n; k++) {
                ans = Math.max(ans, f[n - 1][cur][k]);
            }
        }
        return ans;
    }
}
```

#### C++

```cpp
class Solution {
public:
    long long maxScore(vector<vector<int>>& events, vector<vector<int>>& transitionCost, vector<int>& decay) {
        int n = events.size();
        long long inf = LLONG_MAX / 2;
        vector f(n, vector(3, vector<long long>(n + 1, -inf)));
        for (int cur = 0; cur < 3; cur++) {
            f[0][cur][1] = events[0][cur];
        }
        for (int i = 1; i < n; i++) {
            for (int cur = 0; cur < 3; cur++) {
                for (int prev = 0; prev < 3; prev++) {
                    if (cur != prev) {
                        auto best = ranges::max(f[i - 1][prev]);
                        auto score = (long long) events[i][cur] - transitionCost[prev][cur];
                        f[i][cur][1] = max(f[i][cur][1], best + score);
                    } else {
                        for (int k = 1; k <= i; k++) {
                            auto score = (long long) events[i][cur] - (long long) decay[cur] * k;
                            f[i][cur][k + 1] = max(f[i][cur][k + 1], f[i - 1][cur][k] + score);
                        }
                    }
                }
            }
        }
        auto ans = -inf;
        for (int cur = 0; cur < 3; cur++) {
            ans = max(ans, ranges::max(f[n - 1][cur]));
        }
        return ans;
    }
};
```

#### Go

```go
func maxScore(events [][]int, transitionCost [][]int, decay []int) int64 {
	n := len(events)
	inf := int64(1) << 60
	f := make([][][]int64, n)
	for i := range f {
		f[i] = make([][]int64, 3)
		for cur := 0; cur < 3; cur++ {
			f[i][cur] = make([]int64, n+1)
			for k := range f[i][cur] {
				f[i][cur][k] = -inf
			}
		}
	}
	for cur := 0; cur < 3; cur++ {
		f[0][cur][1] = int64(events[0][cur])
	}
	for i := 1; i < n; i++ {
		for cur := 0; cur < 3; cur++ {
			for prev := 0; prev < 3; prev++ {
				if cur != prev {
					best := -inf
					for k := 1; k <= i; k++ {
						best = max(best, f[i-1][prev][k])
					}
					score := int64(events[i][cur]) - int64(transitionCost[prev][cur])
					f[i][cur][1] = max(f[i][cur][1], best+score)
				} else {
					for k := 1; k <= i; k++ {
						score := int64(events[i][cur]) - int64(decay[cur])*int64(k)
						f[i][cur][k+1] = max(f[i][cur][k+1], f[i-1][cur][k]+score)
					}
				}
			}
		}
	}
	ans := -inf
	for cur := 0; cur < 3; cur++ {
		for k := 1; k <= n; k++ {
			ans = max(ans, f[n-1][cur][k])
		}
	}
	return ans
}
```

#### TypeScript

```ts
function maxScore(events: number[][], transitionCost: number[][], decay: number[]): number {
    const n = events.length;
    const inf = Infinity;
    const f: number[][][] = Array.from({ length: n }, () =>
        Array.from({ length: 3 }, () => Array(n + 1).fill(-inf)),
    );
    for (let cur = 0; cur < 3; cur++) {
        f[0][cur][1] = events[0][cur];
    }
    for (let i = 1; i < n; i++) {
        for (let cur = 0; cur < 3; cur++) {
            for (let prev = 0; prev < 3; prev++) {
                if (cur !== prev) {
                    const best = Math.max(...f[i - 1][prev].slice(1, i + 1));
                    const score = events[i][cur] - transitionCost[prev][cur];
                    f[i][cur][1] = Math.max(f[i][cur][1], best + score);
                } else {
                    for (let k = 1; k <= i; k++) {
                        const score = events[i][cur] - decay[cur] * k;
                        f[i][cur][k + 1] = Math.max(f[i][cur][k + 1], f[i - 1][cur][k] + score);
                    }
                }
            }
        }
    }
    let ans = -inf;
    for (let cur = 0; cur < 3; cur++) {
        ans = Math.max(ans, ...f[n - 1][cur].slice(1, n + 1));
    }
    return ans;
}
```

<!-- tabs:end -->

<!-- solution:end -->

<!-- problem:end -->
