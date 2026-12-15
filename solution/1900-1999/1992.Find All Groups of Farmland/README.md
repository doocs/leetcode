---
comments: true
difficulty: 中等
rating: 1539
source: 第 60 场双周赛 Q2
tags:
    - 深度优先搜索
    - 广度优先搜索
    - 数组
    - 矩阵
---

<!-- problem:start -->

# [1992. 找到所有的农场组](https://leetcode.cn/problems/find-all-groups-of-farmland)

[English Version](/solution/1900-1999/1992.Find%20All%20Groups%20of%20Farmland/README_EN.md)

## 题目描述

<!-- description:start -->

<p>给你一个下标从 <strong>0</strong>&nbsp;开始，大小为&nbsp;<code>m x n</code>&nbsp;的二进制矩阵&nbsp;<code>land</code>&nbsp;，其中 <code>0</code>&nbsp;表示一单位的森林土地，<code>1</code>&nbsp;表示一单位的农场土地。</p>

<p>为了让农场保持有序，农场土地之间以矩形的 <strong>农场组</strong> 的形式存在。每一个农场组都 <strong>仅</strong>&nbsp;包含农场土地。且题目保证不会有两个农场组相邻，也就是说一个农场组中的任何一块土地都 <strong>不会</strong>&nbsp;与另一个农场组的任何一块土地在四个方向上相邻。</p>

<p><code>land</code>&nbsp;可以用坐标系统表示，其中 <code>land</code>&nbsp;左上角坐标为&nbsp;<code>(0, 0)</code>&nbsp;，右下角坐标为&nbsp;<code>(m-1, n-1)</code>&nbsp;。请你找到所有 <b>农场组</b>&nbsp;最左上角和最右下角的坐标。一个左上角坐标为&nbsp;<code>(r<sub>1</sub>, c<sub>1</sub>)</code>&nbsp;且右下角坐标为&nbsp;<code>(r<sub>2</sub>, c<sub>2</sub>)</code>&nbsp;的 <strong>农场组</strong> 用长度为 4 的数组&nbsp;<code>[r<sub>1</sub>, c<sub>1</sub>, r<sub>2</sub>, c<sub>2</sub>]</code>&nbsp;表示。</p>

<p>请你返回一个二维数组，它包含若干个长度为 4 的子数组，每个子数组表示 <code>land</code>&nbsp;中的一个 <strong>农场组</strong>&nbsp;。如果没有任何农场组，请你返回一个空数组。可以以 <strong>任意顺序</strong>&nbsp;返回所有农场组。</p>

<p><strong>示例 1：</strong></p>

<p><img alt="" src="https://fastly.jsdelivr.net/gh/doocs/leetcode@main/solution/1900-1999/1992.Find%20All%20Groups%20of%20Farmland/images/screenshot-2021-07-27-at-12-23-15-copy-of-diagram-drawio-diagrams-net.png" style="width: 300px; height: 300px;"></p>

<pre><b>输入：</b>land = [[1,0,0],[0,1,1],[0,1,1]]
<b>输出：</b>[[0,0,0,0],[1,1,2,2]]
<strong>解释：</strong>
第一个农场组的左上角为 land[0][0] ，右下角为 land[0][0] 。
第二个农场组的左上角为 land[1][1] ，右下角为 land[2][2] 。
</pre>

<p><strong>示例 2：</strong></p>

<p><img alt="" src="https://fastly.jsdelivr.net/gh/doocs/leetcode@main/solution/1900-1999/1992.Find%20All%20Groups%20of%20Farmland/images/screenshot-2021-07-27-at-12-30-26-copy-of-diagram-drawio-diagrams-net.png" style="width: 200px; height: 200px;"></p>

<pre><b>输入：</b>land = [[1,1],[1,1]]
<b>输出：</b>[[0,0,1,1]]
<strong>解释：</strong>
第一个农场组左上角为 land[0][0] ，右下角为 land[1][1] 。
</pre>

<p><strong>示例 3：</strong></p>

<p><img alt="" src="https://fastly.jsdelivr.net/gh/doocs/leetcode@main/solution/1900-1999/1992.Find%20All%20Groups%20of%20Farmland/images/screenshot-2021-07-27-at-12-32-24-copy-of-diagram-drawio-diagrams-net.png" style="width: 100px; height: 100px;"></p>

<pre><b>输入：</b>land = [[0]]
<b>输出：</b>[]
<b>解释：</b>
没有任何农场组。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>m == land.length</code></li>
	<li><code>n == land[i].length</code></li>
	<li><code>1 &lt;= m, n &lt;= 300</code></li>
	<li><code>land</code>&nbsp;只包含&nbsp;<code>0</code>&nbsp;和&nbsp;<code>1</code>&nbsp;。</li>
	<li>农场组都是 <strong>矩形</strong>&nbsp;的形状。</li>
</ul>

<!-- description:end -->

## 解法

<!-- solution:start -->

### 方法一：枚举矩形边界

<!-- thinking:start -->

> **思考**
>
> $m$ 和 $n$ 都不超过 $300$，从每个 $1$ 出发做深度优先搜索可以把连通块圈出来。农场组互不相邻，而且保证是实心矩形，搜索过程中的访问标记并没有多给出边界之外的信息。
>
> 矩形内部的格子会被外层扫描反复碰到。左上角一旦确定，右边界就是该行这一段连续的 $1$，下边界就是左端点所在列向下的连续 $1$。
>
> 同一行里一段连续农田，只有左端点上方不是农田时才是新的一组。段内其余格子都属于这同一个矩形。
>
> 因此扫到一段后先定出右端列号，需要记录时再沿左列向下，然后把列下标直接跳到这段后面。后面的行用「上方是否为农田」滤掉延续行。

<!-- thinking:end -->

按行扫描矩阵。在第 $i$ 行从左到右遇到 $0$ 时继续前进。遇到一段连续的 $1$ 时，把右端列号 $y$ 移到这段最后一个 $1$。

当 $i=0$ 或 $\textit{land}[i-1][j]=0$ 时， $(i, j)$ 是某个农场组的左上角。再沿第 $j$ 列向下，把行号 $x$ 移到最后一个 $1$，将 $[i, j, x, y]$ 记入答案。上方已经是农田时，这段只是先前矩形的下一行，不再记录。

无论是否记录，列下标都跳到 $y$ 的下一列。每个格子只在所在行的这一次扫描中被查看，每个农场组再沿左边界向下看一列。

时间复杂度 $O(mn)$，空间复杂度 $O(1)$。其中 $m$ 和 $n$ 分别是矩阵的行数和列数。

<!-- tabs:start -->

#### Python3

```python
class Solution:
    def findFarmland(self, land: list[list[int]]) -> list[list[int]]:
        m, n = len(land), len(land[0])
        ans = []
        for i in range(m):
            j = 0
            while j < n:
                if land[i][j] == 0:
                    j += 1
                    continue
                y = j
                while y + 1 < n and land[i][y + 1] == 1:
                    y += 1
                if i == 0 or land[i - 1][j] == 0:
                    x = i
                    while x + 1 < m and land[x + 1][j] == 1:
                        x += 1
                    ans.append([i, j, x, y])
                j = y + 1
        return ans
```

#### Java

```java
class Solution {
    public int[][] findFarmland(int[][] land) {
        int m = land.length;
        int n = land[0].length;
        List<int[]> ans = new ArrayList<>();
        for (int i = 0; i < m; ++i) {
            for (int j = 0; j < n; ++j) {
                if (land[i][j] == 0) {
                    continue;
                }
                int y = j;
                while (y + 1 < n && land[i][y + 1] == 1) {
                    ++y;
                }
                if (i == 0 || land[i - 1][j] == 0) {
                    int x = i;
                    while (x + 1 < m && land[x + 1][j] == 1) {
                        ++x;
                    }
                    ans.add(new int[] {i, j, x, y});
                }
                j = y;
            }
        }
        return ans.toArray(new int[ans.size()][4]);
    }
}
```

#### C++

```cpp
class Solution {
public:
    vector<vector<int>> findFarmland(vector<vector<int>>& land) {
        int m = land.size();
        int n = land[0].size();
        vector<vector<int>> ans;
        for (int i = 0; i < m; ++i) {
            for (int j = 0; j < n; ++j) {
                if (land[i][j] == 0) continue;
                int y = j;
                while (y + 1 < n && land[i][y + 1] == 1) ++y;
                if (i == 0 || land[i - 1][j] == 0) {
                    int x = i;
                    while (x + 1 < m && land[x + 1][j] == 1) ++x;
                    ans.push_back({i, j, x, y});
                }
                j = y;
            }
        }
        return ans;
    }
};
```

#### Go

```go
func findFarmland(land [][]int) [][]int {
	m, n := len(land), len(land[0])
	var ans [][]int
	for i := 0; i < m; i++ {
		for j := 0; j < n; j++ {
			if land[i][j] == 0 {
				continue
			}
			y := j
			for y+1 < n && land[i][y+1] == 1 {
				y++
			}
			if i == 0 || land[i-1][j] == 0 {
				x := i
				for x+1 < m && land[x+1][j] == 1 {
					x++
				}
				ans = append(ans, []int{i, j, x, y})
			}
			j = y
		}
	}
	return ans
}
```

#### TypeScript

```ts
function findFarmland(land: number[][]): number[][] {
    const m = land.length;
    const n = land[0].length;
    const ans: number[][] = [];
    for (let i = 0; i < m; ++i) {
        for (let j = 0; j < n; ++j) {
            if (land[i][j] === 0) {
                continue;
            }
            let y = j;
            while (y + 1 < n && land[i][y + 1] === 1) {
                ++y;
            }
            if (i === 0 || land[i - 1][j] === 0) {
                let x = i;
                while (x + 1 < m && land[x + 1][j] === 1) {
                    ++x;
                }
                ans.push([i, j, x, y]);
            }
            j = y;
        }
    }
    return ans;
}
```

<!-- tabs:end -->

<!-- solution:end -->

<!-- problem:end -->
