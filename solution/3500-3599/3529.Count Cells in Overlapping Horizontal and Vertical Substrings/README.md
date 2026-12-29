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

### 方法一

<!-- thinking:start -->

> **思考**
>
> 1. **网格展平与索引映射：**
>     - 设网格维度为 $m \times n$，总单元格数为 $M = m \times n \le 10^5$。
>     - 水平读取顺序将单元格 $(r, c)$ 映射为索引 $h = r \cdot n + c \in [0, M - 1]$。
>     - 垂直读取顺序将单元格 $(r, c)$ 映射为索引 $v = c \cdot m + r \in [0, M - 1]$。
>     - 给定垂直索引 $v$，对应单元格为 $(r, c) = (v \bmod m, \lfloor v / m \rfloor)$，其对应的水平索引为 $h = r \cdot n + c$。
> 2. **消除 KMP 中的字符串拼接：**
>     - 我们不为 $\textit{pattern} + \text{"\#"} + \textit{text}$ 这样的拼接字符串构建（这会加倍内存并需要额外的分配时间），而是仅针对长度为 $L = |\textit{pattern}|$ 的 $\textit{pattern}$ 计算 $\pi$ 表（最长前缀-后缀数组）。
>     - 然后，在水平和垂直两遍扫描中，我们直接从 $\textit{grid}$ 流式读取字符送入 KMP 自动机。
> 3. **通过反向贪心可达实现最优 $\mathcal{O}(M)$ 覆盖：**
>     - 在索引 $i$ 处结束的匹配覆盖区间 $[i - L + 1, i]$。
>     - 我们不用差分数组、区间树或前缀和扫描，而是可以在单次反向遍历中确定覆盖情况：
>       维护一个初始化为 $0$ 的整数计数器 $\text{rem}$。从 $M - 1$ 向下遍历到 $0$：
>         - 如果在索引 $i$ 处有匹配结束，则更新 $\text{rem} = \max(\text{rem}, L)$。
>         - 如果 $\text{rem} > 0$，则索引 $i$ 被覆盖；将 $\text{rem}$ 减 $1$。
>     - 这将区间覆盖检查降为每个元素 $\mathcal{O}(1)$ 时间和 $\mathcal{O}(1)$ 辅助空间。
> 4. **单一交集计数器：**
>     - 对于垂直扫描，我们即时执行反向覆盖扫描：每当垂直索引 $v$ 被覆盖时，将其映射为单元格 $(r, c)$，并检查水平索引 $r \cdot n + c$ 是否被标记为已覆盖。如果是，则答案加一。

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

        int rem = 0;
        for (int i = mn - 1; i >= 0; --i) {
            if (horiz[i] == 1) rem = Math.max(rem, L);
            horiz[i] = (byte) (rem > 0 ? 1 : 0);
            if (rem > 0) --rem;
        }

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

        vector<int> pi(L, 0);
        for (int i = 1, j = 0; i < L; ++i) {
            while (j > 0 && pattern[i] != pattern[j]) j = pi[j - 1];
            if (pattern[i] == pattern[j]) ++j;
            pi[i] = j;
        }

        vector<uint8_t> horiz(mn, 0);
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

        int rem = 0;
        for (int i = mn - 1; i >= 0; --i) {
            if (horiz[i]) rem = max(rem, L);
            horiz[i] = (rem > 0);
            if (rem > 0) --rem;
        }

        vector<uint8_t> vert(mn, 0);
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

    let rem = 0;
    for (let i = mn - 1; i >= 0; --i) {
        if (horiz[i] === 1) rem = Math.max(rem, L);
        horiz[i] = rem > 0 ? 1 : 0;
        if (rem > 0) --rem;
    }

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

    let rem = 0;
    for (let i = mn - 1; i >= 0; --i) {
        if (horiz[i] === 1) rem = Math.max(rem, L);
        horiz[i] = rem > 0 ? 1 : 0;
        if (rem > 0) --rem;
    }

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

        int rem = 0;
        for (int i = mn - 1; i >= 0; --i) {
            if (horiz[i] == 1) rem = Math.Max(rem, L);
            horiz[i] = (byte)(rem > 0 ? 1 : 0);
            if (rem > 0) --rem;
        }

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
