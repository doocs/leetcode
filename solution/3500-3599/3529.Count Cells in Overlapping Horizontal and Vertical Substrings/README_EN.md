---
comments: true
difficulty: Medium
rating: 2105
source: Biweekly Contest 155 Q3
tags:
    - Array
    - String
    - Matrix
    - String Matching
    - Hash Function
    - Rolling Hash
---

<!-- problem:start -->

# [3529. Count Cells in Overlapping Horizontal and Vertical Substrings](https://leetcode.com/problems/count-cells-in-overlapping-horizontal-and-vertical-substrings)

[中文文档](/solution/3500-3599/3529.Count%20Cells%20in%20Overlapping%20Horizontal%20and%20Vertical%20Substrings/README.md)

## Description

<!-- description:start -->

<p>You are given an <code>m x n</code> matrix <code>grid</code> consisting of characters and a string <code>pattern</code>.</p>

<p>A <strong data-end="264" data-start="240">horizontal substring</strong> is a contiguous sequence of characters read from left to right. If the end of a row is reached before the substring is complete, it wraps to the first column of the next row and continues as needed. You do <strong>not</strong> wrap from the bottom row back to the top.</p>

<p>A <strong data-end="484" data-start="462">vertical substring</strong> is a contiguous sequence of characters read from top to bottom. If the bottom of a column is reached before the substring is complete, it wraps to the first row of the next column and continues as needed. You do <strong>not</strong> wrap from the last column back to the first.</p>

<p>Count the number of cells in the matrix that satisfy the following condition:</p>

<ul>
	<li>The cell must be part of <strong>at least</strong> one horizontal substring and <strong>at least</strong> one vertical substring, where <strong>both</strong> substrings are equal to the given <code>pattern</code>.</li>
</ul>

<p>Return the count of these cells.</p>

<p>&nbsp;</p>
<p><strong class="example">Example 1:</strong></p>
<img alt="" src="https://fastly.jsdelivr.net/gh/doocs/leetcode@main/solution/3500-3599/3529.Count%20Cells%20in%20Overlapping%20Horizontal%20and%20Vertical%20Substrings/images/gridtwosubstringsdrawio.png" style="width: 150px; height: 187px;" />
<div class="example-block">
<p><strong>Input:</strong> <span class="example-io">grid = [[&quot;a&quot;,&quot;a&quot;,&quot;c&quot;,&quot;c&quot;],[&quot;b&quot;,&quot;b&quot;,&quot;b&quot;,&quot;c&quot;],[&quot;a&quot;,&quot;a&quot;,&quot;b&quot;,&quot;a&quot;],[&quot;c&quot;,&quot;a&quot;,&quot;a&quot;,&quot;c&quot;],[&quot;a&quot;,&quot;a&quot;,&quot;b&quot;,&quot;a&quot;]], pattern = &quot;abaca&quot;</span></p>

<p><strong>Output:</strong> <span class="example-io">1</span></p>

<p><strong>Explanation:</strong></p>

<p>The pattern <code>&quot;abaca&quot;</code> appears once as a horizontal substring (colored blue) and once as a vertical substring (colored red), intersecting at one cell (colored purple).</p>
</div>

<p><strong class="example">Example 2:</strong></p>
<img alt="" src="https://fastly.jsdelivr.net/gh/doocs/leetcode@main/solution/3500-3599/3529.Count%20Cells%20in%20Overlapping%20Horizontal%20and%20Vertical%20Substrings/images/gridexample2fixeddrawio.png" style="width: 150px; height: 150px;" />
<div class="example-block">
<p><strong>Input:</strong> <span class="example-io">grid = [[&quot;c&quot;,&quot;a&quot;,&quot;a&quot;,&quot;a&quot;],[&quot;a&quot;,&quot;a&quot;,&quot;b&quot;,&quot;a&quot;],[&quot;b&quot;,&quot;b&quot;,&quot;a&quot;,&quot;a&quot;],[&quot;a&quot;,&quot;a&quot;,&quot;b&quot;,&quot;a&quot;]], pattern = &quot;aba&quot;</span></p>

<p><strong>Output:</strong> <span class="example-io">4</span></p>

<p><strong>Explanation:</strong></p>

<p>The cells colored above are all part of at least one horizontal and one vertical substring matching the pattern <code>&quot;aba&quot;</code>.</p>
</div>

<p><strong class="example">Example 3:</strong></p>

<div class="example-block">
<p><strong>Input:</strong> <span class="example-io">grid = [[&quot;a&quot;]], pattern = &quot;a&quot;</span></p>

<p><strong>Output:</strong> 1</p>
</div>

<p>&nbsp;</p>
<p><strong>Constraints:</strong></p>

<ul>
	<li><code>m == grid.length</code></li>
	<li><code>n == grid[i].length</code></li>
	<li><code>1 &lt;= m, n &lt;= 1000</code></li>
	<li><code>1 &lt;= m * n &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= pattern.length &lt;= m * n</code></li>
	<li><code>grid</code> and <code>pattern</code> consist of only lowercase English letters.</li>
</ul>

<!-- description:end -->

## Solutions

<!-- solution:start -->

### Solution 1: Streaming KMP on Grid with In-Place Range Coverage

<!-- thinking:start -->

> **Thinking**
>
> 1. **Grid Flattening & Index Mapping:**
>     - Let the grid have dimensions $m \times n$, with total cells $M = m \times n \le 10^5$.
>     - The horizontal reading order maps cell $(r, c)$ to index $h = r \cdot n + c \in [0, M - 1]$.
>     - The vertical reading order maps cell $(r, c)$ to index $v = c \cdot m + r \in [0, M - 1]$.
>     - Given a vertical index $v$, the cell is $(r, c) = (v \bmod m, \lfloor v / m \rfloor)$, and its corresponding horizontal index is $h = r \cdot n + c$.
> 2. **Eliminating String Concatenation in KMP:**
>     - Instead of building concatenated strings like $\textit{pattern} + \text{"\#"} + \textit{text}$ (which doubles memory and takes extra allocation time), we compute the $\pi$-table (longest prefix-suffix array) solely for $\textit{pattern}$ of length $L = |\textit{pattern}|$.
>     - We then stream characters directly from $\textit{grid}$ into the KMP automaton for both horizontal and vertical passes.
> 3. **Optimal $\mathcal{O}(M)$ Coverage via Reverse Greedy Reach:**
>     - A match ending at index $i$ covers the interval $[i - L + 1, i]$.
>     - Instead of difference arrays, interval trees, or prefix-sum sweeps, we can determine coverage in a single backward pass:
>       Maintain an integer counter $\text{rem}$ initialized to $0$. Moving backwards from $M - 1$ down to $0$:
>         - If a match ends at index $i$, update $\text{rem} = \max(\text{rem}, L)$.
>         - If $\text{rem} > 0$, then index $i$ is covered; decrement $\text{rem}$ by $1$.
>     - This reduces the interval coverage check to $\mathcal{O}(1)$ time and $\mathcal{O}(1)$ auxiliary space per element.
> 4. **Single Intersection Counter:**
>     - For the vertical pass, we perform the backward coverage sweep on-the-fly: whenever vertical index $v$ is covered, map it to cell $(r, c)$ and check if horizontal index $r \cdot n + c$ was marked as covered. If so, increment the answer.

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

        // Horizontal backward coverage sweep
        int rem = 0;
        for (int i = mn - 1; i >= 0; --i) {
            if (horiz[i]) rem = max(rem, L);
            horiz[i] = (rem > 0);
            if (rem > 0) --rem;
        }

        // 3. Vertical KMP stream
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
