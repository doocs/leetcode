---
comments: true
difficulty: Medium
rating: 1539
source: Biweekly Contest 60 Q2
tags:
    - Depth-First Search
    - Breadth-First Search
    - Array
    - Matrix
---

<!-- problem:start -->

# [1992. Find All Groups of Farmland](https://leetcode.com/problems/find-all-groups-of-farmland)

[中文文档](/solution/1900-1999/1992.Find%20All%20Groups%20of%20Farmland/README.md)

## Description

<!-- description:start -->

<p>You are given a <strong>0-indexed</strong> <code>m x n</code> binary matrix <code>land</code> where a <code>0</code> represents a hectare of forested land and a <code>1</code> represents a hectare of farmland.</p>

<p>To keep the land organized, there are designated rectangular areas of hectares that consist <strong>entirely</strong> of farmland. These rectangular areas are called <strong>groups</strong>. No two groups are adjacent, meaning farmland in one group is <strong>not</strong> four-directionally adjacent to another farmland in a different group.</p>

<p><code>land</code> can be represented by a coordinate system where the top left corner of <code>land</code> is <code>(0, 0)</code> and the bottom right corner of <code>land</code> is <code>(m-1, n-1)</code>. Find the coordinates of the top left and bottom right corner of each <strong>group</strong> of farmland. A <strong>group</strong> of farmland with a top left corner at <code>(r<sub>1</sub>, c<sub>1</sub>)</code> and a bottom right corner at <code>(r<sub>2</sub>, c<sub>2</sub>)</code> is represented by the 4-length array <code>[r<sub>1</sub>, c<sub>1</sub>, r<sub>2</sub>, c<sub>2</sub>].</code></p>

<p>Return <em>a 2D array containing the 4-length arrays described above for each <strong>group</strong> of farmland in </em><code>land</code><em>. If there are no groups of farmland, return an empty array. You may return the answer in <strong>any order</strong></em>.</p>

<p>&nbsp;</p>
<p><strong class="example">Example 1:</strong></p>
<img alt="" src="https://fastly.jsdelivr.net/gh/doocs/leetcode@main/solution/1900-1999/1992.Find%20All%20Groups%20of%20Farmland/images/screenshot-2021-07-27-at-12-23-15-copy-of-diagram-drawio-diagrams-net.png" style="width: 300px; height: 300px;" />
<pre>
<strong>Input:</strong> land = [[1,0,0],[0,1,1],[0,1,1]]
<strong>Output:</strong> [[0,0,0,0],[1,1,2,2]]
<strong>Explanation:</strong>
The first group has a top left corner at land[0][0] and a bottom right corner at land[0][0].
The second group has a top left corner at land[1][1] and a bottom right corner at land[2][2].
</pre>

<p><strong class="example">Example 2:</strong></p>
<img alt="" src="https://fastly.jsdelivr.net/gh/doocs/leetcode@main/solution/1900-1999/1992.Find%20All%20Groups%20of%20Farmland/images/screenshot-2021-07-27-at-12-30-26-copy-of-diagram-drawio-diagrams-net.png" style="width: 200px; height: 200px;" />
<pre>
<strong>Input:</strong> land = [[1,1],[1,1]]
<strong>Output:</strong> [[0,0,1,1]]
<strong>Explanation:</strong>
The first group has a top left corner at land[0][0] and a bottom right corner at land[1][1].
</pre>

<p><strong class="example">Example 3:</strong></p>
<img alt="" src="https://fastly.jsdelivr.net/gh/doocs/leetcode@main/solution/1900-1999/1992.Find%20All%20Groups%20of%20Farmland/images/screenshot-2021-07-27-at-12-32-24-copy-of-diagram-drawio-diagrams-net.png" style="width: 100px; height: 100px;" />
<pre>
<strong>Input:</strong> land = [[0]]
<strong>Output:</strong> []
<strong>Explanation:</strong>
There are no groups of farmland.
</pre>

<p>&nbsp;</p>
<p><strong>Constraints:</strong></p>

<ul>
	<li><code>m == land.length</code></li>
	<li><code>n == land[i].length</code></li>
	<li><code>1 &lt;= m, n &lt;= 300</code></li>
	<li><code>land</code> consists of only <code>0</code>&#39;s and <code>1</code>&#39;s.</li>
	<li>Groups of farmland are <strong>rectangular</strong> in shape.</li>
</ul>

<!-- description:end -->

## Solutions

<!-- solution:start -->

### Solution 1: Enumerate Rectangle Borders

<!-- thinking:start -->

> **Thinking**
>
> Both $m$ and $n$ are at most $300$, so a depth-first search from every $1$ can mark each connected component. Groups never touch, and each one is a solid rectangle, so the visited marks do not add information beyond the border.
>
> The outer scan still meets every cell inside a rectangle. Once the top-left cell is known, the right border is the run of $1$s on that row, and the bottom border is the run of $1$s down the left column.
>
> A contiguous farmland segment on a row starts a new group only when the cell above its left end is not farmland. The remaining cells of the segment belong to that same rectangle.
>
> The scan therefore records the right column as soon as the segment ends, walks down the left column only when the group is new, and then jumps the column index past the segment. Later rows drop a continuation by testing the cell above.

<!-- thinking:end -->

The scan walks the matrix row by row. On row $i$, a $0$ is skipped. A run of $1$s moves the right column $y$ to the last $1$ of that run.

If $i=0$ or $\textit{land}[i-1][j]=0$, the cell $(i, j)$ is the top-left corner of a group. Walking down column $j$ moves the row $x$ to the last $1$, and $[i, j, x, y]$ is recorded. If the cell above is already farmland, the run is only the next row of a group recorded earlier.

In either case the column index jumps to the column after $y$. Each cell is examined once in its own row, and each group is followed down its left border once more.

The time complexity is $O(mn)$, and the space complexity is $O(1)$, where $m$ and $n$ are the number of rows and columns.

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
