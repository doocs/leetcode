---
comments: true
difficulty: 中等
rating: 1619
source: 第 531 场周赛 Q2
---

<!-- problem:start -->

# [4135. 到达目标单元格的最少步数](https://leetcode.cn/problems/minimum-steps-to-target-cell)

[English Version](/solution/4100-4199/4135.Minimum%20Steps%20to%20Target%20Cell/README_EN.md)

## 题目描述

<!-- description:start -->

<p>给你一个大小为 <code>m × n</code> 的二维整数数组 <code>grid</code> 和一个长度为 2 的整数数组 <code>target</code>，其中 <code>target = [tr, tc]</code> 表示目标单元格。</p>

<p>每个单元格 <code>(r, c)</code> 都有四个方向：<strong>上</strong>、<strong>下</strong>、<strong>左</strong>和<strong>右</strong>。<strong>开放方向</strong>表示可以穿过单元格在该方向上的边，封闭方向则无法通行。这些方向由一个 4 位整数掩码 <code>grid[r][c]</code> 定义，其中置位表示对应方向开放：</p>

<table border="1px solid black">
	<thead>
		<tr>
			<th>位下标</th>
			<th>值</th>
			<th>方向</th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td>0</td>
			<td>1</td>
			<td>上</td>
		</tr>
		<tr>
			<td>1</td>
			<td>2</td>
			<td>右</td>
		</tr>
		<tr>
			<td>2</td>
			<td>4</td>
			<td>下</td>
		</tr>
		<tr>
			<td>3</td>
			<td>8</td>
			<td>左</td>
		</tr>
	</tbody>
</table>

<p>你可以沿开放方向从一个单元格移动到相邻单元格。对于任意两个相邻单元格，它们的公共边在两个单元格中要么都开放，要么都封闭。</p>

<p>你只能从具有朝向网格外部的开放方向的边界单元格进入网格。进入网格或在相邻单元格之间移动一次，均计为 1 步。</p>

<p>返回到达单元格 <code>target</code> 所需的 <strong>最少</strong> 步数。如果无法到达，则返回 -1。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><img alt="" src="https://fastly.jsdelivr.net/gh/doocs/leetcode@main/solution/4100-4199/4135.Minimum%20Steps%20to%20Target%20Cell/images/4803_1_fix3.png" style="height: 250px; width: 324px;" />​​​​​​​</p>

<p><strong>输入：</strong> <span class="example-io">grid = [[3,12,0],[0,3,8]], target = [1,2]</span></p>

<p><strong>输出：</strong> <span class="example-io">4</span></p>

<p><strong>解释：</strong></p>

<p>路径上相关单元格的开放方向如下：</p>

<ul>
	<li><code>grid[0][0] = 3 (0011)</code> → 上、右。由于第 0 行位于网格的上边界，向上的开放方向朝向网格外部，因此可以从这里进入。</li>
	<li><code>grid[0][1] = 12 (1100)</code> → 下、左。</li>
	<li><code>grid[1][1] = 3 (0011)</code> → 上、右。</li>
	<li><code>grid[1][2] = 8 (1000)</code> → 左。</li>
</ul>

<p>到达 <code>target = [1, 2]</code> 的最优路径如下：</p>

<ol>
	<li>从网格外部穿过单元格 <code>(0, 0)</code> 开放的上边进入该单元格（1 步）。</li>
	<li>向右移动到单元格 <code>(0, 1)</code>（1 步）。</li>
	<li>向下移动到单元格 <code>(1, 1)</code>（1 步）。</li>
	<li>向右移动到单元格 <code>(1, 2)</code>（1 步）。</li>
</ol>

<p>因此，答案为 4。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><img alt="" src="https://fastly.jsdelivr.net/gh/doocs/leetcode@main/solution/4100-4199/4135.Minimum%20Steps%20to%20Target%20Cell/images/4803_2_fix.png" style="height: 200px; width: 230px;" />​​​​​​​</p>

<p><strong>输入：</strong> <span class="example-io">grid = [[6,12],[3,9]], target = [1,1]</span></p>

<p><strong>输出：</strong> <span class="example-io">-1</span></p>

<p><strong>解释：</strong></p>

<p>各单元格的开放方向如下：</p>

<ul>
	<li><code>grid[0][0] = 6 (0110)</code> → 右、下。</li>
	<li><code>grid[0][1] = 12 (1100)</code> → 下、左。</li>
	<li><code>grid[1][0] = 3 (0011)</code> → 上、右。</li>
	<li><code>grid[1][1] = 9 (1001)</code> → 上、左。</li>
</ul>

<p>所有开放方向都通向相邻单元格，没有任何开放方向朝向网格外部。由于没有合法的入口，无法到达目标单元格。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">grid = [[1]], target = [0,0]</span></p>

<p><strong>输出：</strong> <span class="example-io">1</span></p>

<p><strong>解释：</strong></p>

<p>单元格 <code>(0, 0)</code> 的值为 1（向上开放）。由于第 0 行位于网格的上边界，这个方向朝向网格外部。直接进入该单元格，只需 1 步即可到达目标。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= m == grid.length, n == grid[i].length &lt;= 1000</code></li>
	<li><code>1 &lt;= m * n &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;= grid[r][c] &lt;= 15</code></li>
	<li><code>target = [tr, tc]</code></li>
	<li><code>0 &lt;= tr &lt; m</code></li>
	<li><code>0 &lt;= tc &lt; n</code></li>
	<li>对于任意两个相邻单元格，它们的公共边在两个单元格中要么都开放，要么都封闭。</li>
</ul>

<!-- description:end -->

## 解法

<!-- solution:start -->

### 方法一：广度优先搜索

<!-- thinking:start -->

> **思考**
>
> $m \times n$ 不超过 $10^5$，要求最少步数。把所有路径逐条展开无法通过。
>
> 每一步代价都是 $1$，从网格外走进一个格子也算一步。入口没有单独给出，而是边界上朝外开放的那一侧。
>
> 掩码从低到高四位依次是上、右、下、左。第 $0$ 行的第 $0$ 位、最后一行的第 $2$ 位、第 $0$ 列的第 $3$ 位、最后一列的第 $1$ 位朝向网格外。这些格子一进入就花费 $1$ 步，放在同一层作为起点。
>
> 公共边两侧同时开放或同时封闭，从当前格沿开放位走出去即可。广度优先搜索按层扩展，邻居入队时标记访问，第一次到达 $\textit{target}$ 的层号就是最少步数。队列走空仍未到达则返回 $-1$。

<!-- thinking:end -->

四个方向按位从低到高依次为上、右、下、左，对应位移 $(-1,0)$、 $(0,1)$、 $(1,0)$、 $(0,-1)$。

先找出所有入口并标记为已访问：第 $0$ 行且第 $0$ 位为 $1$，最后一行且第 $2$ 位为 $1$，第 $0$ 列且第 $3$ 位为 $1$，最后一列且第 $1$ 位为 $1$。它们的步数都是 $1$，放进队列的第一层。

按层取出格子。若它就是 $\textit{target}$，返回当前层号。否则检查四个开放位，沿该方向走到界内且未访问的邻居，入队时打上访问标记。一层处理完后层号加 $1$。队列变空仍未到达目标时返回 $-1$。

时间复杂度 $O(mn)$，空间复杂度 $O(mn)$。其中 $m$ 和 $n$ 分别是网格的行数和列数。

<!-- tabs:start -->

#### Python3

```python
class Solution:
    def minStepsToTarget(self, grid: list[list[int]], target: list[int]) -> int:
        dirs = (-1, 0, 1, 0, -1)
        m, n = len(grid), len(grid[0])
        q = []
        vis = [[False] * n for _ in range(m)]
        for i, row in enumerate(grid):
            for j, x in enumerate(row):
                a = i == 0 and (x >> 0 & 1) == 1
                b = i == m - 1 and (x >> 2 & 1) == 1
                c = j == 0 and (x >> 3 & 1) == 1
                d = j == n - 1 and (x >> 1 & 1) == 1
                if a or b or c or d:
                    vis[i][j] = True
                    q.append((i, j))
        ans = 1
        while q:
            nq = []
            for i, j in q:
                if i == target[0] and j == target[1]:
                    return ans
                for k in range(4):
                    if grid[i][j] >> k & 1:
                        x, y = i + dirs[k], j + dirs[k + 1]
                        if 0 <= x < m and 0 <= y < n and not vis[x][y]:
                            vis[x][y] = True
                            nq.append((x, y))
            q = nq
            ans += 1
        return -1
```

#### Java

```java
class Solution {
    public int minStepsToTarget(int[][] grid, int[] target) {
        int[] dirs = {-1, 0, 1, 0, -1};
        int m = grid.length, n = grid[0].length;
        boolean[][] vis = new boolean[m][n];
        List<int[]> q = new ArrayList<>();

        for (int i = 0; i < m; i++) {
            for (int j = 0; j < n; j++) {
                int x = grid[i][j];
                boolean a = i == 0 && (x >> 0 & 1) == 1;
                boolean b = i == m - 1 && (x >> 2 & 1) == 1;
                boolean c = j == 0 && (x >> 3 & 1) == 1;
                boolean d = j == n - 1 && (x >> 1 & 1) == 1;
                if (a || b || c || d) {
                    vis[i][j] = true;
                    q.add(new int[] {i, j});
                }
            }
        }

        int ans = 1;
        while (!q.isEmpty()) {
            List<int[]> nq = new ArrayList<>();
            for (int[] p : q) {
                int i = p[0], j = p[1];
                if (i == target[0] && j == target[1]) {
                    return ans;
                }
                for (int k = 0; k < 4; k++) {
                    if ((grid[i][j] >> k & 1) == 1) {
                        int x = i + dirs[k], y = j + dirs[k + 1];
                        if (x >= 0 && x < m && y >= 0 && y < n && !vis[x][y]) {
                            vis[x][y] = true;
                            nq.add(new int[] {x, y});
                        }
                    }
                }
            }
            q = nq;
            ans++;
        }
        return -1;
    }
}
```

#### C++

```cpp
class Solution {
public:
    int minStepsToTarget(vector<vector<int>>& grid, vector<int>& target) {
        int dirs[5] = {-1, 0, 1, 0, -1};
        int m = grid.size(), n = grid[0].size();
        vector<vector<bool>> vis(m, vector<bool>(n));
        vector<pair<int, int>> q;

        for (int i = 0; i < m; i++) {
            for (int j = 0; j < n; j++) {
                int x = grid[i][j];
                bool a = i == 0 && (x >> 0 & 1);
                bool b = i == m - 1 && (x >> 2 & 1);
                bool c = j == 0 && (x >> 3 & 1);
                bool d = j == n - 1 && (x >> 1 & 1);
                if (a || b || c || d) {
                    vis[i][j] = true;
                    q.emplace_back(i, j);
                }
            }
        }

        int ans = 1;
        while (!q.empty()) {
            vector<pair<int, int>> nq;
            for (auto [i, j] : q) {
                if (i == target[0] && j == target[1]) {
                    return ans;
                }
                for (int k = 0; k < 4; k++) {
                    if (grid[i][j] >> k & 1) {
                        int x = i + dirs[k], y = j + dirs[k + 1];
                        if (x >= 0 && x < m && y >= 0 && y < n && !vis[x][y]) {
                            vis[x][y] = true;
                            nq.emplace_back(x, y);
                        }
                    }
                }
            }
            q = move(nq);
            ans++;
        }
        return -1;
    }
};
```

#### Go

```go
func minStepsToTarget(grid [][]int, target []int) int {
	dirs := [5]int{-1, 0, 1, 0, -1}
	m, n := len(grid), len(grid[0])
	vis := make([][]bool, m)
	for i := range vis {
		vis[i] = make([]bool, n)
	}

	type pair struct {
		x, y int
	}
	q := []pair{}

	for i, row := range grid {
		for j, x := range row {
			a := i == 0 && (x>>0&1) == 1
			b := i == m-1 && (x>>2&1) == 1
			c := j == 0 && (x>>3&1) == 1
			d := j == n-1 && (x>>1&1) == 1
			if a || b || c || d {
				vis[i][j] = true
				q = append(q, pair{i, j})
			}
		}
	}

	ans := 1
	for len(q) > 0 {
		nq := []pair{}
		for _, p := range q {
			i, j := p.x, p.y
			if i == target[0] && j == target[1] {
				return ans
			}
			for k := 0; k < 4; k++ {
				if grid[i][j]>>k&1 == 1 {
					x, y := i+dirs[k], j+dirs[k+1]
					if x >= 0 && x < m && y >= 0 && y < n && !vis[x][y] {
						vis[x][y] = true
						nq = append(nq, pair{x, y})
					}
				}
			}
		}
		q = nq
		ans++
	}
	return -1
}
```

#### TypeScript

```ts
function minStepsToTarget(grid: number[][], target: number[]): number {
    const dirs = [-1, 0, 1, 0, -1];
    const m = grid.length,
        n = grid[0].length;
    const vis: boolean[][] = Array.from({ length: m }, () => Array(n).fill(false));
    let q: number[][] = [];

    for (let i = 0; i < m; i++) {
        for (let j = 0; j < n; j++) {
            const x = grid[i][j];
            const a = i === 0 && ((x >> 0) & 1) === 1;
            const b = i === m - 1 && ((x >> 2) & 1) === 1;
            const c = j === 0 && ((x >> 3) & 1) === 1;
            const d = j === n - 1 && ((x >> 1) & 1) === 1;
            if (a || b || c || d) {
                vis[i][j] = true;
                q.push([i, j]);
            }
        }
    }

    let ans = 1;
    while (q.length > 0) {
        const nq: number[][] = [];
        for (const [i, j] of q) {
            if (i === target[0] && j === target[1]) {
                return ans;
            }
            for (let k = 0; k < 4; k++) {
                if (((grid[i][j] >> k) & 1) === 1) {
                    const x = i + dirs[k],
                        y = j + dirs[k + 1];
                    if (x >= 0 && x < m && y >= 0 && y < n && !vis[x][y]) {
                        vis[x][y] = true;
                        nq.push([x, y]);
                    }
                }
            }
        }
        q = nq;
        ans++;
    }
    return -1;
}
```

<!-- tabs:end -->

<!-- solution:end -->

<!-- problem:end -->
