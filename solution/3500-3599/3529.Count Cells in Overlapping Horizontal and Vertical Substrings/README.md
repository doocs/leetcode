---
comments: true
difficulty: 中等
rating: 2105
source: 第 155 场双周赛 Q3
tags:
    - 数组
    - 字符串
    - 矩阵
    - 字符串匹配
    - 哈希函数
    - 滚动哈希
---

<!-- problem:start -->

# [3529. 统计水平子串和垂直子串重叠格子的数目](https://leetcode.cn/problems/count-cells-in-overlapping-horizontal-and-vertical-substrings)

[English Version](/solution/3500-3599/3529.Count%20Cells%20in%20Overlapping%20Horizontal%20and%20Vertical%20Substrings/README_EN.md)

## 题目描述

<!-- description:start -->

<p>给你一个由字符组成的 <code>m x n</code> 矩阵 <code>grid</code> 和一个字符串 <code>pattern</code>。</p>

<p><strong data-end="264" data-start="240">水平子串</strong> 是从左到右的一段连续字符序列。如果子串到达了某行的末尾，它将换行并从下一行的第一个字符继续。<strong>不会&nbsp;</strong>从最后一行回到第一行。</p>

<p><strong data-end="484" data-start="462">垂直子串</strong> 是从上到下的一段连续字符序列。如果子串到达了某列的底部，它将换列并从下一列的第一个字符继续。<strong>不会&nbsp;</strong>从最后一列回到第一列。</p>

<p>请统计矩阵中满足以下条件的单元格数量：</p>

<ul>
	<li>该单元格必须属于 <strong>至少</strong>&nbsp;一个等于 <code>pattern</code>&nbsp;的水平子串，且属于 <strong>至少</strong> 一个等于 <code>pattern</code>&nbsp;的垂直子串。</li>
</ul>

<p>返回满足条件的单元格数量。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>
<img alt="" src="https://fastly.jsdelivr.net/gh/doocs/leetcode@main/solution/3500-3599/3529.Count%20Cells%20in%20Overlapping%20Horizontal%20and%20Vertical%20Substrings/images/1745660164-PjoTAy-gridtwosubstringsdrawio.png" style="width: 150px; height: 187px;" />
<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">grid = [["a","a","c","c"],["b","b","b","c"],["a","a","b","a"],["c","a","a","c"],["a","a","b","a"]], pattern = "abaca"</span></p>

<p><strong>输出：</strong> <span class="example-io">1</span></p>

<p><strong>解释：</strong></p>

<p><code>"abaca"</code> 作为一个水平子串（蓝色）和一个垂直子串（红色）各出现一次，并在一个单元格（紫色）处相交。</p>
</div>

<p><strong class="example">示例 2：</strong></p>
<img alt="" src="https://fastly.jsdelivr.net/gh/doocs/leetcode@main/solution/3500-3599/3529.Count%20Cells%20in%20Overlapping%20Horizontal%20and%20Vertical%20Substrings/images/1745660201-bMoajW-gridexample2fixeddrawio.png" style="width: 150px; height: 150px;" />
<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">grid = [["c","a","a","a"],["a","a","b","a"],["b","b","a","a"],["a","a","b","a"]], pattern = "aba"</span></p>

<p><strong>输出：</strong> <span class="example-io">4</span></p>

<p><strong>解释：</strong></p>

<p>上述被标记的单元格都同时属于至少一个&nbsp;<code>"aba"</code> 的水平和垂直子串。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">grid = [["a"]], pattern = "a"</span></p>

<p><strong>输出：</strong> 1</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>m == grid.length</code></li>
	<li><code>n == grid[i].length</code></li>
	<li><code>1 &lt;= m, n &lt;= 1000</code></li>
	<li><code>1 &lt;= m * n &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= pattern.length &lt;= m * n</code></li>
	<li><code>grid</code> 和 <code>pattern</code> 仅由小写英文字母组成。</li>
</ul>

<!-- description:end -->

## 解法

<!-- solution:start -->

### 方法一：网格上的流式 KMP 与原地区间覆盖

<!-- thinking:start -->

> **思考**
>
> 在网格上沿四个方向滑动匹配太慢，因为按行、按列展平后的字符串长度都是 $M = m \times n \le 10^5$。一个单元格必须同时落在一次水平匹配和一次垂直匹配中，所以我们分别按行、按列展平网格，再对两份覆盖位置取交集。
>
> 直接拼接 $\textit{pattern} + \# + \textit{text}$ 再跑 KMP 会让内存翻倍并且需要额外分配，因此我们只为模式串计算 $\pi$ 表，再让两个方向的字符流送入同一个 KMP 状态。结束于索引 $i$ 的匹配覆盖区间 $[i - L + 1, i]$；反向扫描无需差分数组，只需维护计数器 $\textit{rem}$，在匹配结尾处将它重置为 $L$，为正时标记当前位置并递减。垂直扫描在反向覆盖的同时把被覆盖的垂直索引映射回单元格，统计已被水平扫描标记的单元格。

<!-- thinking:end -->

<!-- tabs:start -->

#### Python3

```python
class Solution:
    def countCells(self, grid: List[List[str]], pattern: str) -> int:
        m, n = len(grid), len(grid[0])
        L = len(pattern)
        mn = m * n
        if L > mn:
            return 0

        # 1. Compute KMP pi array for pattern
        pi = [0] * L
        j = 0
        for i in range(1, L):
            while j > 0 and pattern[i] != pattern[j]:
                j = pi[j - 1]
            if pattern[i] == pattern[j]:
                j += 1
            pi[i] = j

        # 2. Horizontal KMP stream
        horiz = bytearray(mn)
        j = 0
        for r in range(m):
            row = grid[r]
            r_offset = r * n
            for c in range(n):
                ch = row[c]
                while j > 0 and ch != pattern[j]:
                    j = pi[j - 1]
                if ch == pattern[j]:
                    j += 1
                if j == L:
                    horiz[r_offset + c] = 1
                    j = pi[j - 1]

        # Horizontal backward coverage sweep
        rem = 0
        for i in range(mn - 1, -1, -1):
            if horiz[i]:
                rem = max(rem, L)
            horiz[i] = 1 if rem > 0 else 0
            if rem > 0:
                rem -= 1

        # 3. Vertical KMP stream
        vert = bytearray(mn)
        j = 0
        for c in range(n):
            c_offset = c * m
            for r in range(m):
                ch = grid[r][c]
                while j > 0 and ch != pattern[j]:
                    j = pi[j - 1]
                if ch == pattern[j]:
                    j += 1
                if j == L:
                    vert[c_offset + r] = 1
                    j = pi[j - 1]

        # Vertical backward coverage sweep and intersection check
        ans = 0
        rem = 0
        for i in range(mn - 1, -1, -1):
            if vert[i]:
                rem = max(rem, L)
            if rem > 0:
                c = i // m
                r = i % m
                if horiz[r * n + c]:
                    ans += 1
                rem -= 1

        return ans
```

#### Java

```java
class Solution {
    public int countCells(char[][] grid, String pattern) {
        int m = grid.length, n = grid[0].length;
        int L = pattern.length();
        int mn = m * n;
        if (L > mn) return 0;

        // 1. Compute KMP pi array for pattern
        int[] pi = new int[L];
        for (int i = 1, j = 0; i < L; ++i) {
            while (j > 0 && pattern.charAt(i) != pattern.charAt(j)) {
                j = pi[j - 1];
            }
            if (pattern.charAt(i) == pattern.charAt(j)) {
                ++j;
            }
            pi[i] = j;
        }

        // 2. Horizontal KMP stream
        byte[] horiz = new byte[mn];
        int j = 0;
        for (int r = 0; r < m; ++r) {
            int rOffset = r * n;
            for (int c = 0; c < n; ++c) {
                char ch = grid[r][c];
                while (j > 0 && ch != pattern.charAt(j)) {
                    j = pi[j - 1];
                }
                if (ch == pattern.charAt(j)) {
                    ++j;
                }
                if (j == L) {
                    horiz[rOffset + c] = 1;
                    j = pi[j - 1];
                }
            }
        }

        // Horizontal backward coverage sweep
        int rem = 0;
        for (int i = mn - 1; i >= 0; --i) {
            if (horiz[i] == 1) rem = Math.max(rem, L);
            horiz[i] = (byte) (rem > 0 ? 1 : 0);
            if (rem > 0) --rem;
        }

        // 3. Vertical KMP stream
        byte[] vert = new byte[mn];
        j = 0;
        for (int c = 0; c < n; ++c) {
            int cOffset = c * m;
            for (int r = 0; r < m; ++r) {
                char ch = grid[r][c];
                while (j > 0 && ch != pattern.charAt(j)) {
                    j = pi[j - 1];
                }
                if (ch == pattern.charAt(j)) {
                    ++j;
                }
                if (j == L) {
                    vert[cOffset + r] = 1;
                    j = pi[j - 1];
                }
            }
        }

        // Vertical backward coverage sweep and intersection check
        int ans = 0;
        rem = 0;
        for (int i = mn - 1; i >= 0; --i) {
            if (vert[i] == 1) rem = Math.max(rem, L);
            if (rem > 0) {
                int c = i / m;
                int r = i % m;
                if (horiz[r * n + c] == 1) {
                    ans++;
                }
                --rem;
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
    int countCells(vector<vector<char>>& grid, string pattern) {
        int m = grid.size(), n = grid[0].size();
        int L = pattern.size();
        int mn = m * n;
        if (L > mn) return 0;

        // 1. Compute KMP pi array for pattern
        vector<int> pi(L, 0);
        for (int i = 1, j = 0; i < L; ++i) {
            while (j > 0 && pattern[i] != pattern[j]) j = pi[j - 1];
            if (pattern[i] == pattern[j]) ++j;
            pi[i] = j;
        }

        // 2. Horizontal KMP stream
        vector<char> horiz(mn, 0);
        int j = 0;
        for (int r = 0; r < m; ++r) {
            int r_offset = r * n;
            for (int c = 0; c < n; ++c) {
                char ch = grid[r][c];
                while (j > 0 && ch != pattern[j]) j = pi[j - 1];
                if (ch == pattern[j]) ++j;
                if (j == L) {
                    horiz[r_offset + c] = 1;
                    j = pi[j - 1];
                }
            }
        }

        // Horizontal backward coverage sweep
        int rem = 0;
        for (int i = mn - 1; i >= 0; --i) {
            if (horiz[i]) rem = max(rem, L);
            horiz[i] = (rem > 0);
            if (rem > 0) --rem;
        }

        // 3. Vertical KMP stream
        vector<char> vert(mn, 0);
        j = 0;
        for (int c = 0; c < n; ++c) {
            int c_offset = c * m;
            for (int r = 0; r < m; ++r) {
                char ch = grid[r][c];
                while (j > 0 && ch != pattern[j]) j = pi[j - 1];
                if (ch == pattern[j]) ++j;
                if (j == L) {
                    vert[c_offset + r] = 1;
                    j = pi[j - 1];
                }
            }
        }

        // Vertical backward coverage sweep and intersection check
        int ans = 0;
        rem = 0;
        for (int i = mn - 1; i >= 0; --i) {
            if (vert[i]) rem = max(rem, L);
            if (rem > 0) {
                int c = i / m;
                int r = i % m;
                if (horiz[r * n + c]) {
                    ans++;
                }
                --rem;
            }
        }

        return ans;
    }
};
```

#### Go

```go
func countCells(grid [][]byte, pattern string) int {
	m, n := len(grid), len(grid[0])
	L := len(pattern)
	mn := m * n
	if L > mn {
		return 0
	}

	// 1. Compute KMP pi array for pattern
	pi := make([]int, L)
	for i, j := 1, 0; i < L; i++ {
		for j > 0 && pattern[i] != pattern[j] {
			j = pi[j-1]
		}
		if pattern[i] == pattern[j] {
			j++
		}
		pi[i] = j
	}

	// 2. Horizontal KMP stream
	horiz := make([]byte, mn)
	j := 0
	for r := 0; r < m; r++ {
		rOffset := r * n
		for c := 0; c < n; c++ {
			ch := grid[r][c]
			for j > 0 && ch != pattern[j] {
				j = pi[j-1]
			}
			if ch == pattern[j] {
				j++
			}
			if j == L {
				horiz[rOffset+c] = 1
				j = pi[j-1]
			}
		}
	}

	// Horizontal backward coverage sweep
	rem := 0
	for i := mn - 1; i >= 0; i-- {
		if horiz[i] == 1 {
			if L > rem {
				rem = L
			}
		}
		if rem > 0 {
			horiz[i] = 1
			rem--
		} else {
			horiz[i] = 0
		}
	}

	// 3. Vertical KMP stream
	vert := make([]byte, mn)
	j = 0
	for c := 0; c < n; c++ {
		cOffset := c * m
		for r := 0; r < m; r++ {
			ch := grid[r][c]
			for j > 0 && ch != pattern[j] {
				j = pi[j-1]
			}
			if ch == pattern[j] {
				j++
			}
			if j == L {
				vert[cOffset+r] = 1
				j = pi[j-1]
			}
		}
	}

	// Vertical backward coverage sweep and intersection check
	ans := 0
	rem = 0
	for i := mn - 1; i >= 0; i-- {
		if vert[i] == 1 {
			if L > rem {
				rem = L
			}
		}
		if rem > 0 {
			c := i / m
			r := i % m
			if horiz[r*n+c] == 1 {
				ans++
			}
			rem--
		}
	}

	return ans
}
```

#### TypeScript

```ts
function countCells(grid: string[][], pattern: string): number {
    const m = grid.length;
    const n = grid[0].length;
    const L = pattern.length;
    const mn = m * n;
    if (L > mn) return 0;

    // 1. Compute KMP pi array for pattern
    const pi = new Int32Array(L);
    for (let i = 1, j = 0; i < L; ++i) {
        while (j > 0 && pattern.charCodeAt(i) !== pattern.charCodeAt(j)) {
            j = pi[j - 1];
        }
        if (pattern.charCodeAt(i) === pattern.charCodeAt(j)) {
            ++j;
        }
        pi[i] = j;
    }

    // 2. Horizontal KMP stream
    const horiz = new Uint8Array(mn);
    let j = 0;
    for (let r = 0; r < m; ++r) {
        const rOffset = r * n;
        for (let c = 0; c < n; ++c) {
            const code = grid[r][c].charCodeAt(0);
            while (j > 0 && code !== pattern.charCodeAt(j)) {
                j = pi[j - 1];
            }
            if (code === pattern.charCodeAt(j)) {
                ++j;
            }
            if (j === L) {
                horiz[rOffset + c] = 1;
                j = pi[j - 1];
            }
        }
    }

    // Horizontal backward coverage sweep
    let rem = 0;
    for (let i = mn - 1; i >= 0; --i) {
        if (horiz[i] === 1) rem = Math.max(rem, L);
        horiz[i] = rem > 0 ? 1 : 0;
        if (rem > 0) --rem;
    }

    // 3. Vertical KMP stream
    const vert = new Uint8Array(mn);
    j = 0;
    for (let c = 0; c < n; ++c) {
        const cOffset = c * m;
        for (let r = 0; r < m; ++r) {
            const code = grid[r][c].charCodeAt(0);
            while (j > 0 && code !== pattern.charCodeAt(j)) {
                j = pi[j - 1];
            }
            if (code === pattern.charCodeAt(j)) {
                ++j;
            }
            if (j === L) {
                vert[cOffset + r] = 1;
                j = pi[j - 1];
            }
        }
    }

    // Vertical backward coverage sweep and intersection check
    let ans = 0;
    rem = 0;
    for (let i = mn - 1; i >= 0; --i) {
        if (vert[i] === 1) rem = Math.max(rem, L);
        if (rem > 0) {
            const c = Math.floor(i / m);
            const r = i % m;
            if (horiz[r * n + c] === 1) {
                ans++;
            }
            --rem;
        }
    }

    return ans;
}
```

#### JavaScript

```js
/**
 * @param {character[][]} grid
 * @param {string} pattern
 * @return {number}
 */
var countCells = function (grid, pattern) {
    const m = grid.length;
    const n = grid[0].length;
    const L = pattern.length;
    const mn = m * n;
    if (L > mn) return 0;

    // 1. Compute KMP pi array for pattern
    const pi = new Int32Array(L);
    for (let i = 1, j = 0; i < L; ++i) {
        while (j > 0 && pattern.charCodeAt(i) !== pattern.charCodeAt(j)) {
            j = pi[j - 1];
        }
        if (pattern.charCodeAt(i) === pattern.charCodeAt(j)) {
            ++j;
        }
        pi[i] = j;
    }

    // 2. Horizontal KMP stream
    const horiz = new Uint8Array(mn);
    let j = 0;
    for (let r = 0; r < m; ++r) {
        const rOffset = r * n;
        for (let c = 0; c < n; ++c) {
            const code = grid[r][c].charCodeAt(0);
            while (j > 0 && code !== pattern.charCodeAt(j)) {
                j = pi[j - 1];
            }
            if (code === pattern.charCodeAt(j)) {
                ++j;
            }
            if (j === L) {
                horiz[rOffset + c] = 1;
                j = pi[j - 1];
            }
        }
    }

    // Horizontal backward coverage sweep
    let rem = 0;
    for (let i = mn - 1; i >= 0; --i) {
        if (horiz[i] === 1) rem = Math.max(rem, L);
        horiz[i] = rem > 0 ? 1 : 0;
        if (rem > 0) --rem;
    }

    // 3. Vertical KMP stream
    const vert = new Uint8Array(mn);
    j = 0;
    for (let c = 0; c < n; ++c) {
        const cOffset = c * m;
        for (let r = 0; r < m; ++r) {
            const code = grid[r][c].charCodeAt(0);
            while (j > 0 && code !== pattern.charCodeAt(j)) {
                j = pi[j - 1];
            }
            if (code === pattern.charCodeAt(j)) {
                ++j;
            }
            if (j === L) {
                vert[cOffset + r] = 1;
                j = pi[j - 1];
            }
        }
    }

    // Vertical backward coverage sweep and intersection check
    let ans = 0;
    rem = 0;
    for (let i = mn - 1; i >= 0; --i) {
        if (vert[i] === 1) rem = Math.max(rem, L);
        if (rem > 0) {
            const c = Math.floor(i / m);
            const r = i % m;
            if (horiz[r * n + c] === 1) {
                ans++;
            }
            --rem;
        }
    }

    return ans;
};
```

#### C#

```cs
public class Solution {
    public int CountCells(char[][] grid, string pattern) {
        int m = grid.Length, n = grid[0].Length;
        int L = pattern.Length;
        int mn = m * n;
        if (L > mn) return 0;

        // 1. Compute KMP pi array for pattern
        int[] pi = new int[L];
        for (int i = 1, j = 0; i < L; ++i) {
            while (j > 0 && pattern[i] != pattern[j]) {
                j = pi[j - 1];
            }
            if (pattern[i] == pattern[j]) {
                ++j;
            }
            pi[i] = j;
        }

        // 2. Horizontal KMP stream
        byte[] horiz = new byte[mn];
        int jStream = 0;
        for (int r = 0; r < m; ++r) {
            int rOffset = r * n;
            for (int c = 0; c < n; ++c) {
                char ch = grid[r][c];
                while (jStream > 0 && ch != pattern[jStream]) {
                    jStream = pi[jStream - 1];
                }
                if (ch == pattern[jStream]) {
                    ++jStream;
                }
                if (jStream == L) {
                    horiz[rOffset + c] = 1;
                    jStream = pi[jStream - 1];
                }
            }
        }

        // Horizontal backward coverage sweep
        int rem = 0;
        for (int i = mn - 1; i >= 0; --i) {
            if (horiz[i] == 1) rem = Math.Max(rem, L);
            horiz[i] = (byte)(rem > 0 ? 1 : 0);
            if (rem > 0) --rem;
        }

        // 3. Vertical KMP stream
        byte[] vert = new byte[mn];
        jStream = 0;
        for (int c = 0; c < n; ++c) {
            int cOffset = c * m;
            for (int r = 0; r < m; ++r) {
                char ch = grid[r][c];
                while (jStream > 0 && ch != pattern[jStream]) {
                    jStream = pi[jStream - 1];
                }
                if (ch == pattern[jStream]) {
                    ++jStream;
                }
                if (jStream == L) {
                    vert[cOffset + r] = 1;
                    jStream = pi[jStream - 1];
                }
            }
        }

        // Vertical backward coverage sweep and intersection check
        int ans = 0;
        rem = 0;
        for (int i = mn - 1; i >= 0; --i) {
            if (vert[i] == 1) rem = Math.Max(rem, L);
            if (rem > 0) {
                int c = i / m;
                int r = i % m;
                if (horiz[r * n + c] == 1) {
                    ans++;
                }
                --rem;
            }
        }

        return ans;
    }
}
```

<!-- tabs:end -->

<!-- solution:end -->

<!-- problem:end -->
