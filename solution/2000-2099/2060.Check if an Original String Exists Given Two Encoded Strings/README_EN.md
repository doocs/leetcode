---
comments: true
difficulty: Hard
rating: 2803
source: Weekly Contest 265 Q4
tags:
    - String
    - Dynamic Programming
---

<!-- problem:start -->

# [2060. Check if an Original String Exists Given Two Encoded Strings](https://leetcode.com/problems/check-if-an-original-string-exists-given-two-encoded-strings)

[中文文档](/solution/2000-2099/2060.Check%20if%20an%20Original%20String%20Exists%20Given%20Two%20Encoded%20Strings/README.md)

## Description

<!-- description:start -->

<p>An original string, consisting of lowercase English letters, can be encoded by the following steps:</p>

<ul>
	<li>Arbitrarily <strong>split</strong> it into a <strong>sequence</strong> of some number of <strong>non-empty</strong> substrings.</li>
	<li>Arbitrarily choose some elements (possibly none) of the sequence, and <strong>replace</strong> each with <strong>its length</strong> (as a numeric string).</li>
	<li><strong>Concatenate</strong> the sequence as the encoded string.</li>
</ul>

<p>For example, <strong>one way</strong> to encode an original string <code>&quot;abcdefghijklmnop&quot;</code> might be:</p>

<ul>
	<li>Split it as a sequence: <code>[&quot;ab&quot;, &quot;cdefghijklmn&quot;, &quot;o&quot;, &quot;p&quot;]</code>.</li>
	<li>Choose the second and third elements to be replaced by their lengths, respectively. The sequence becomes <code>[&quot;ab&quot;, &quot;12&quot;, &quot;1&quot;, &quot;p&quot;]</code>.</li>
	<li>Concatenate the elements of the sequence to get the encoded string: <code>&quot;ab121p&quot;</code>.</li>
</ul>

<p>Given two encoded strings <code>s1</code> and <code>s2</code>, consisting of lowercase English letters and digits <code>1-9</code> (inclusive), return <code>true</code><em> if there exists an original string that could be encoded as <strong>both</strong> </em><code>s1</code><em> and </em><code>s2</code><em>. Otherwise, return </em><code>false</code>.</p>

<p><strong>Note</strong>: The test cases are generated such that the number of consecutive digits in <code>s1</code> and <code>s2</code> does not exceed <code>3</code>.</p>

<p>&nbsp;</p>
<p><strong class="example">Example 1:</strong></p>

<pre>
<strong>Input:</strong> s1 = &quot;internationalization&quot;, s2 = &quot;i18n&quot;
<strong>Output:</strong> true
<strong>Explanation:</strong> It is possible that &quot;internationalization&quot; was the original string.
- &quot;internationalization&quot; 
  -&gt; Split:       [&quot;internationalization&quot;]
  -&gt; Do not replace any element
  -&gt; Concatenate:  &quot;internationalization&quot;, which is s1.
- &quot;internationalization&quot;
  -&gt; Split:       [&quot;i&quot;, &quot;nternationalizatio&quot;, &quot;n&quot;]
  -&gt; Replace:     [&quot;i&quot;, &quot;18&quot;,                 &quot;n&quot;]
  -&gt; Concatenate:  &quot;i18n&quot;, which is s2
</pre>

<p><strong class="example">Example 2:</strong></p>

<pre>
<strong>Input:</strong> s1 = &quot;l123e&quot;, s2 = &quot;44&quot;
<strong>Output:</strong> true
<strong>Explanation:</strong> It is possible that &quot;leetcode&quot; was the original string.
- &quot;leetcode&quot; 
  -&gt; Split:      [&quot;l&quot;, &quot;e&quot;, &quot;et&quot;, &quot;cod&quot;, &quot;e&quot;]
  -&gt; Replace:    [&quot;l&quot;, &quot;1&quot;, &quot;2&quot;,  &quot;3&quot;,   &quot;e&quot;]
  -&gt; Concatenate: &quot;l123e&quot;, which is s1.
- &quot;leetcode&quot; 
  -&gt; Split:      [&quot;leet&quot;, &quot;code&quot;]
  -&gt; Replace:    [&quot;4&quot;,    &quot;4&quot;]
  -&gt; Concatenate: &quot;44&quot;, which is s2.
</pre>

<p><strong class="example">Example 3:</strong></p>

<pre>
<strong>Input:</strong> s1 = &quot;a5b&quot;, s2 = &quot;c5b&quot;
<strong>Output:</strong> false
<strong>Explanation:</strong> It is impossible.
- The original string encoded as s1 must start with the letter &#39;a&#39;.
- The original string encoded as s2 must start with the letter &#39;c&#39;.
</pre>

<p>&nbsp;</p>
<p><strong>Constraints:</strong></p>

<ul>
	<li><code>1 &lt;= s1.length, s2.length &lt;= 40</code></li>
	<li><code>s1</code> and <code>s2</code> consist of digits <code>1-9</code> (inclusive), and lowercase English letters only.</li>
	<li>The number of consecutive digits in <code>s1</code> and <code>s2</code> does not exceed <code>3</code>.</li>
</ul>

<!-- description:end -->

## Solutions

<!-- solution:start -->

### Solution 1

<!-- thinking:start -->

> **Thinking**
>
> Encoded strings have length $\le 40$ and runs of at most three digits, each standing for a wildcard block. Expanding every original is hopeless. Alignment is a pair of indices plus a length difference: letters consume the difference, digits add or subtract a block length.
>
> A digit run may split into several actual lengths, which DFS must try. The difference is bounded, so the state memoizes.
>
> The code tabs are empty; the reasoning follows this difference-guided search.

<!-- thinking:end -->

<!-- tabs:start -->

#### Python3

```python
class Solution:
    def possiblyEquals(self, s1: str, s2: str) -> bool:
        n, m = len(s1), len(s2)

        @cache
        def dfs(i: int, j: int, diff: int) -> bool:
            if i == n and j == m:
                return diff == 0

            if diff > 0:
                if j < m and s2[j].isdigit():
                    val = 0
                    for k in range(j, min(m, j + 3)):
                        if not s2[k].isdigit():
                            break
                        val = val * 10 + int(s2[k])
                        if dfs(i, k + 1, diff - val):
                            return True
                elif j < m and not s2[j].isdigit():
                    if dfs(i, j + 1, diff - 1):
                        return True
                return False

            if diff < 0:
                if i < n and s1[i].isdigit():
                    val = 0
                    for k in range(i, min(n, i + 3)):
                        if not s1[k].isdigit():
                            break
                        val = val * 10 + int(s1[k])
                        if dfs(k + 1, j, diff + val):
                            return True
                elif i < n and not s1[i].isdigit():
                    if dfs(i + 1, j, diff + 1):
                        return True
                return False

            if i < n and s1[i].isdigit():
                val = 0
                for k in range(i, min(n, i + 3)):
                    if not s1[k].isdigit():
                        break
                    val = val * 10 + int(s1[k])
                    if dfs(k + 1, j, diff + val):
                        return True

            if j < m and s2[j].isdigit():
                val = 0
                for k in range(j, min(m, j + 3)):
                    if not s2[k].isdigit():
                        break
                    val = val * 10 + int(s2[k])
                    if dfs(i, k + 1, diff - val):
                        return True

            if i < n and j < m and not s1[i].isdigit() and not s2[j].isdigit() and s1[i] == s2[j]:
                if dfs(i + 1, j + 1, 0):
                    return True

            return False

        return dfs(0, 0, 0)
```

#### C++

```cpp
static const auto fast_io = []() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    return 0;
}();

class Solution {
    bool visited[41][41][2001];
    int n, m;
    string s1, s2;

    bool dfs(int i, int j, int diff) {
        if (i == n && j == m) return diff == 0;
        if (visited[i][j][diff + 1000]) return false;
        visited[i][j][diff + 1000] = true;

        if (diff > 0) {
            if (j < m && isdigit(s2[j])) {
                int val = 0;
                for (int k = j; k < min(m, j + 3) && isdigit(s2[k]); ++k) {
                    val = val * 10 + (s2[k] - '0');
                    if (dfs(i, k + 1, diff - val)) return true;
                }
            } else if (j < m && !isdigit(s2[j])) {
                if (dfs(i, j + 1, diff - 1)) return true;
            }
            return false;
        }

        if (diff < 0) {
            if (i < n && isdigit(s1[i])) {
                int val = 0;
                for (int k = i; k < min(n, i + 3) && isdigit(s1[k]); ++k) {
                    val = val * 10 + (s1[k] - '0');
                    if (dfs(k + 1, j, diff + val)) return true;
                }
            } else if (i < n && !isdigit(s1[i])) {
                if (dfs(i + 1, j, diff + 1)) return true;
            }
            return false;
        }

        if (i < n && isdigit(s1[i])) {
            int val = 0;
            for (int k = i; k < min(n, i + 3) && isdigit(s1[k]); ++k) {
                val = val * 10 + (s1[k] - '0');
                if (dfs(k + 1, j, diff + val)) return true;
            }
        }
        if (j < m && isdigit(s2[j])) {
            int val = 0;
            for (int k = j; k < min(m, j + 3) && isdigit(s2[k]); ++k) {
                val = val * 10 + (s2[k] - '0');
                if (dfs(i, k + 1, diff - val)) return true;
            }
        }
        if (i < n && j < m && !isdigit(s1[i]) && !isdigit(s2[j]) && s1[i] == s2[j]) {
            if (dfs(i + 1, j + 1, 0)) return true;
        }

        return false;
    }

public:
    bool possiblyEquals(string s1, string s2) {
        this->s1 = s1;
        this->s2 = s2;
        this->n = s1.size();
        this->m = s2.size();
        memset(visited, 0, sizeof(visited));
        return dfs(0, 0, 0);
    }
};
```

#### Java

```java
class Solution {
    private boolean[][][] visited;
    private int n, m;
    private String s1, s2;

    private boolean dfs(int i, int j, int diff) {
        if (i == n && j == m) return diff == 0;
        if (visited[i][j][diff + 1000]) return false;
        visited[i][j][diff + 1000] = true;

        if (diff > 0) {
            if (j < m && Character.isDigit(s2.charAt(j))) {
                int val = 0;
                for (int k = j; k < Math.min(m, j + 3) && Character.isDigit(s2.charAt(k)); ++k) {
                    val = val * 10 + (s2.charAt(k) - '0');
                    if (dfs(i, k + 1, diff - val)) return true;
                }
            } else if (j < m && !Character.isDigit(s2.charAt(j))) {
                if (dfs(i, j + 1, diff - 1)) return true;
            }
            return false;
        }

        if (diff < 0) {
            if (i < n && Character.isDigit(s1.charAt(i))) {
                int val = 0;
                for (int k = i; k < Math.min(n, i + 3) && Character.isDigit(s1.charAt(k)); ++k) {
                    val = val * 10 + (s1.charAt(k) - '0');
                    if (dfs(k + 1, j, diff + val)) return true;
                }
            } else if (i < n && !Character.isDigit(s1.charAt(i))) {
                if (dfs(i + 1, j, diff + 1)) return true;
            }
            return false;
        }

        if (i < n && Character.isDigit(s1.charAt(i))) {
            int val = 0;
            for (int k = i; k < Math.min(n, i + 3) && Character.isDigit(s1.charAt(k)); ++k) {
                val = val * 10 + (s1.charAt(k) - '0');
                if (dfs(k + 1, j, diff + val)) return true;
            }
        }
        if (j < m && Character.isDigit(s2.charAt(j))) {
            int val = 0;
            for (int k = j; k < Math.min(m, j + 3) && Character.isDigit(s2.charAt(k)); ++k) {
                val = val * 10 + (s2.charAt(k) - '0');
                if (dfs(i, k + 1, diff - val)) return true;
            }
        }
        if (i < n && j < m && !Character.isDigit(s1.charAt(i)) && !Character.isDigit(s2.charAt(j)) && s1.charAt(i) == s2.charAt(j)) {
            if (dfs(i + 1, j + 1, 0)) return true;
        }

        return false;
    }

    public boolean possiblyEquals(String s1, String s2) {
        this.s1 = s1;
        this.s2 = s2;
        this.n = s1.length();
        this.m = s2.length();
        this.visited = new boolean[n + 1][m + 1][2001];
        return dfs(0, 0, 0);
    }
}
```

#### Go

```go
func possiblyEquals(s1 string, s2 string) bool {
    n, m := len(s1), len(s2)
    visited := make([]bool, (n+1)*(m+1)*2001)

    isDigit := func(b byte) bool {
        return b >= '0' && b <= '9'
    }

    var dfs func(i, j, diff int) bool
    dfs = func(i, j, diff int) bool {
        if i == n && j == m {
            return diff == 0
        }
        idx := (i*(m+1)+j)*2001 + (diff + 1000)
        if visited[idx] {
            return false
        }
        visited[idx] = true

        if diff > 0 {
            if j < m && isDigit(s2[j]) {
                val := 0
                for k := j; k < j+3 && k < m && isDigit(s2[k]); k++ {
                    val = val*10 + int(s2[k]-'0')
                    if dfs(i, k+1, diff-val) {
                        return true
                    }
                }
            } else if j < m && !isDigit(s2[j]) {
                if dfs(i, j+1, diff-1) {
                    return true
                }
            }
            return false
        }

        if diff < 0 {
            if i < n && isDigit(s1[i]) {
                val := 0
                for k := i; k < i+3 && k < n && isDigit(s1[k]); k++ {
                    val = val*10 + int(s1[k]-'0')
                    if dfs(k+1, j, diff+val) {
                        return true
                    }
                }
            } else if i < n && !isDigit(s1[i]) {
                if dfs(i+1, j, diff+1) {
                    return true
                }
            }
            return false
        }

        if i < n && isDigit(s1[i]) {
            val := 0
            for k := i; k < i+3 && k < n && isDigit(s1[k]); k++ {
                val = val*10 + int(s1[k]-'0')
                if dfs(k+1, j, diff+val) {
                    return true
                }
            }
        }
        if j < m && isDigit(s2[j]) {
            val := 0
            for k := j; k < j+3 && k < m && isDigit(s2[k]); k++ {
                val = val*10 + int(s2[k]-'0')
                if dfs(i, k+1, diff-val) {
                    return true
                }
            }
        }
        if i < n && j < m && !isDigit(s1[i]) && !isDigit(s2[j]) && s1[i] == s2[j] {
            if dfs(i+1, j+1, 0) {
                return true
            }
        }

        return false
    }

    return dfs(0, 0, 0)
}
```

#### TypeScript

```ts
function possiblyEquals(s1: string, s2: string): boolean {
    const n = s1.length,
        m = s2.length;
    let dp: Array<Array<Set<number>>> = Array.from({ length: n + 1 }, v =>
        Array.from({ length: m + 1 }, w => new Set()),
    );
    dp[0][0].add(0);

    for (let i = 0; i <= n; i++) {
        for (let j = 0; j <= m; j++) {
            for (let delta of dp[i][j]) {
                let num = 0;
                if (delta <= 0) {
                    for (let p = i; i < Math.min(i + 3, n); p++) {
                        if (isDigit(s1[p])) {
                            num = num * 10 + Number(s1[p]);
                            dp[p + 1][j].add(delta + num);
                        } else {
                            break;
                        }
                    }
                }

                num = 0;
                if (delta >= 0) {
                    for (let q = j; q < Math.min(j + 3, m); q++) {
                        if (isDigit(s2[q])) {
                            num = num * 10 + Number(s2[q]);
                            dp[i][q + 1].add(delta - num);
                        } else {
                            break;
                        }
                    }
                }

                if (i < n && delta < 0 && !isDigit(s1[i])) {
                    dp[i + 1][j].add(delta + 1);
                }

                if (j < m && delta > 0 && !isDigit(s2[j])) {
                    dp[i][j + 1].add(delta - 1);
                }

                if (i < n && j < m && delta == 0 && s1[i] == s2[j]) {
                    dp[i + 1][j + 1].add(0);
                }
            }
        }
    }
    return dp[n][m].has(0);
}

function isDigit(char: string): boolean {
    return /^\d{1}$/g.test(char);
}
```

#### JavaScript

```js
/**
 * @param {string} s1
 * @param {string} s2
 * @return {boolean}
 */
var possiblyEquals = function (s1, s2) {
    const n = s1.length,
        m = s2.length;
    const visited = new Uint8Array((n + 1) * (m + 1) * 2001);

    function isDigit(code) {
        return code >= 48 && code <= 57;
    }

    const c1 = new Int32Array(n);
    for (let i = 0; i < n; i++) c1[i] = s1.charCodeAt(i);
    const c2 = new Int32Array(m);
    for (let j = 0; j < m; j++) c2[j] = s2.charCodeAt(j);

    function dfs(i, j, diff) {
        if (i === n && j === m) return diff === 0;
        const idx = (i * (m + 1) + j) * 2001 + (diff + 1000);
        if (visited[idx]) return false;
        visited[idx] = 1;

        if (diff > 0) {
            if (j < m && isDigit(c2[j])) {
                let val = 0;
                for (let k = j; k < Math.min(m, j + 3) && isDigit(c2[k]); ++k) {
                    val = val * 10 + (c2[k] - 48);
                    if (dfs(i, k + 1, diff - val)) return true;
                }
            } else if (j < m && !isDigit(c2[j])) {
                if (dfs(i, j + 1, diff - 1)) return true;
            }
            return false;
        }

        if (diff < 0) {
            if (i < n && isDigit(c1[i])) {
                let val = 0;
                for (let k = i; k < Math.min(n, i + 3) && isDigit(c1[k]); ++k) {
                    val = val * 10 + (c1[k] - 48);
                    if (dfs(k + 1, j, diff + val)) return true;
                }
            } else if (i < n && !isDigit(c1[i])) {
                if (dfs(i + 1, j, diff + 1)) return true;
            }
            return false;
        }

        if (i < n && isDigit(c1[i])) {
            let val = 0;
            for (let k = i; k < Math.min(n, i + 3) && isDigit(c1[k]); ++k) {
                val = val * 10 + (c1[k] - 48);
                if (dfs(k + 1, j, diff + val)) return true;
            }
        }
        if (j < m && isDigit(c2[j])) {
            let val = 0;
            for (let k = j; k < Math.min(m, j + 3) && isDigit(c2[k]); ++k) {
                val = val * 10 + (c2[k] - 48);
                if (dfs(i, k + 1, diff - val)) return true;
            }
        }
        if (i < n && j < m && !isDigit(c1[i]) && !isDigit(c2[j]) && c1[i] === c2[j]) {
            if (dfs(i + 1, j + 1, 0)) return true;
        }

        return false;
    }

    return dfs(0, 0, 0);
};
```

#### C#

```cs
public class Solution {
    private bool[,,] visited;
    private int n, m;
    private string s1, s2;

    private bool Dfs(int i, int j, int diff) {
        if (i == n && j == m) return diff == 0;
        if (visited[i, j, diff + 1000]) return false;
        visited[i, j, diff + 1000] = true;

        if (diff > 0) {
            if (j < m && char.IsDigit(s2[j])) {
                int val = 0;
                for (int k = j; k < Math.Min(m, j + 3) && char.IsDigit(s2[k]); ++k) {
                    val = val * 10 + (s2[k] - '0');
                    if (Dfs(i, k + 1, diff - val)) return true;
                }
            } else if (j < m && !char.IsDigit(s2[j])) {
                if (Dfs(i, j + 1, diff - 1)) return true;
            }
            return false;
        }

        if (diff < 0) {
            if (i < n && char.IsDigit(s1[i])) {
                int val = 0;
                for (int k = i; k < Math.Min(n, i + 3) && char.IsDigit(s1[k]); ++k) {
                    val = val * 10 + (s1[k] - '0');
                    if (Dfs(k + 1, j, diff + val)) return true;
                }
            } else if (i < n && !char.IsDigit(s1[i])) {
                if (Dfs(i + 1, j, diff + 1)) return true;
            }
            return false;
        }

        if (i < n && char.IsDigit(s1[i])) {
            int val = 0;
            for (int k = i; k < Math.Min(n, i + 3) && char.IsDigit(s1[k]); ++k) {
                val = val * 10 + (s1[k] - '0');
                if (Dfs(k + 1, j, diff + val)) return true;
            }
        }
        if (j < m && char.IsDigit(s2[j])) {
            int val = 0;
            for (int k = j; k < Math.Min(m, j + 3) && char.IsDigit(s2[k]); ++k) {
                val = val * 10 + (s2[k] - '0');
                if (Dfs(i, k + 1, diff - val)) return true;
            }
        }
        if (i < n && j < m && !char.IsDigit(s1[i]) && !char.IsDigit(s2[j]) && s1[i] == s2[j]) {
            if (Dfs(i + 1, j + 1, 0)) return true;
        }

        return false;
    }

    public bool PossiblyEquals(string s1, string s2) {
        this.s1 = s1;
        this.s2 = s2;
        this.n = s1.Length;
        this.m = s2.Length;
        this.visited = new bool[n + 1, m + 1, 2001];
        return Dfs(0, 0, 0);
    }
}
```

<!-- tabs:end -->

<!-- solution:end -->

<!-- problem:end -->
