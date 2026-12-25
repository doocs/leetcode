---
comments: true
difficulty: 困难
rating: 2803
source: 第 265 场周赛 Q4
tags:
    - 字符串
    - 动态规划
---

<!-- problem:start -->

# [2060. 同源字符串检测](https://leetcode.cn/problems/check-if-an-original-string-exists-given-two-encoded-strings)

[English Version](/solution/2000-2099/2060.Check%20if%20an%20Original%20String%20Exists%20Given%20Two%20Encoded%20Strings/README_EN.md)

## 题目描述

<!-- description:start -->

<p>原字符串由小写字母组成，可以按下述步骤编码：</p>

<ul>
	<li>任意将其 <strong>分割</strong> 为由若干 <strong>非空</strong> 子字符串组成的一个 <strong>序列</strong> 。</li>
	<li>任意选择序列中的一些元素（也可能不选择），然后将这些元素替换为元素各自的长度（作为一个数字型的字符串）。</li>
	<li>重新 <strong>顺次连接</strong> 序列，得到编码后的字符串。</li>
</ul>

<p>例如，编码 <code>"abcdefghijklmnop"</code> 的一种方法可以描述为：</p>

<ul>
	<li>将原字符串分割得到一个序列：<code>["ab", "cdefghijklmn", "o", "p"]</code> 。</li>
	<li>选出其中第二个和第三个元素并分别替换为它们自身的长度。序列变为 <code>["ab", "12", "1", "p"]</code> 。</li>
	<li>重新顺次连接序列中的元素，得到编码后的字符串：<code>"ab121p"</code> 。</li>
</ul>

<p>给你两个编码后的字符串 <code>s1</code> 和 <code>s2</code> ，由小写英文字母和数字 <code>1-9</code> 组成。如果存在能够同时编码得到 <code>s1</code> 和 <code>s2</code> 原字符串，返回 <code>true</code> ；否则，返回 <code>false</code>。</p>

<p><strong>注意：</strong>生成的测试用例满足 <code>s1</code> 和 <code>s2</code> 中连续数字数不超过 <code>3</code> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>s1 = "internationalization", s2 = "i18n"
<strong>输出：</strong>true
<strong>解释：</strong>"internationalization" 可以作为原字符串
- "internationalization" 
  -&gt; 分割：      ["internationalization"]
  -&gt; 不替换任何元素
  -&gt; 连接：      "internationalization"，得到 s1
- "internationalization"
  -&gt; 分割：      ["i", "nternationalizatio", "n"]
  -&gt; 替换：      ["i", "18",                 "n"]
  -&gt; 连接：      "i18n"，得到 s2
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>s1 = "l123e", s2 = "44"
<strong>输出：</strong>true
<strong>解释：</strong>"leetcode" 可以作为原字符串
- "leetcode" 
  -&gt; 分割：       ["l", "e", "et", "cod", "e"]
  -&gt; 替换：       ["l", "1", "2",  "3",   "e"]
  -&gt; 连接：       "l123e"，得到 s1
- "leetcode" 
  -&gt; 分割：       ["leet", "code"]
  -&gt; 替换：       ["4",    "4"]
  -&gt; 连接：       "44"，得到 s2
</pre>

<p><strong>示例 3：</strong></p>

<pre><strong>输入：</strong>s1 = "a5b", s2 = "c5b"
<strong>输出：</strong>false
<strong>解释：</strong>不存在这样的原字符串
- 编码为 s1 的字符串必须以字母 'a' 开头
- 编码为 s2 的字符串必须以字母 'c' 开头
</pre>

<p><strong>示例 4：</strong></p>

<pre><strong>输入：</strong>s1 = "112s", s2 = "g841"
<strong>输出：</strong>true
<strong>解释：</strong>"gaaaaaaaaaaaas" 可以作为原字符串
- "gaaaaaaaaaaaas"
  -&gt; 分割：       ["g", "aaaaaaaaaaaa", "s"]
  -&gt; 替换：       ["1", "12",           "s"]
  -&gt; 连接：       "112s"，得到 s1
- "gaaaaaaaaaaaas"
  -&gt; 分割：       ["g", "aaaaaaaa", "aaaa", "s"]
  -&gt; 替换：       ["g", "8",        "4",    "1"]
  -&gt; 连接         "g841"，得到 s2
</pre>

<p><strong>示例 5：</strong></p>

<pre><strong>输入：</strong>s1 = "ab", s2 = "a2"
<strong>输出：</strong>false
<strong>解释：</strong>不存在这样的原字符串
- 编码为 s1 的字符串由两个字母组成
- 编码为 s2 的字符串由三个字母组成
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s1.length, s2.length &lt;= 40</code></li>
	<li><code>s1</code> 和 <code>s2</code> 仅由数字 <code>1-9</code> 和小写英文字母组成</li>
	<li><code>s1</code> 和 <code>s2</code> 中连续数字数不超过 <code>3</code></li>
</ul>

<!-- description:end -->

## 解法

<!-- solution:start -->

### 方法一

<!-- thinking:start -->

> **思考**
>
> 编码串长 $\le 40$，连续数字不超过三位，数字表示一段未知长度的原文字。直接还原原串方案过多。对齐过程可用「两指针 + 当前长度差」描述：字母消耗差，数字把差加上或减去该段长度。
>
> 数字可拆成不同实际长度（如 `12` 可为 $12$、 $1$ 后接 $2$ 等），须在 DFS 中枚举。差的绝对值有上界，状态可记忆化。
>
> 题面代码栏为空，思考按这一带差的双指针搜索书写。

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
