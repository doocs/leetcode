---
comments: true
difficulty: 困难
rating: 2208
source: 第 195 场双周赛 Q4
tags:
    - 数学
    - 字符串
    - 数论
    - 字符串匹配
---

<!-- problem:start -->

# [4105. 重复字符串匹配 II](https://leetcode.cn/problems/repeated-string-match-ii)

[English Version](/solution/4100-4199/4105.Repeated%20String%20Match%20II/README_EN.md)

## 题目描述

<!-- description:start -->

<p>给你两个由小写英文字母组成的字符串 <code>a</code> 和 <code>b</code>，以及两个整数 <code>x</code> 和 <code>y</code>。</p>

<p>如果将 <code>b</code> <strong>重复恰好</strong> <code>y</code> 次得到的字符串 (<code>b * y</code>) 是将 <code>a</code> <strong>重复恰好</strong> <code>x</code> 次得到的字符串 (<code>a * x</code>) 的&nbsp;<strong><span data-keyword="substring-nonempty">子串</span>&nbsp;</strong>，返回 <code>true</code>。否则，返回 <code>false</code>。</p>
<strong>子串&nbsp;</strong>是字符串内连续的&nbsp;<strong>非空&nbsp;</strong>字符序列。

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">a = "ab", b = "abab", x = 2, y = 1</span></p>

<p><strong>输出：</strong> <span class="example-io">true</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li><code>a * x = "ab" * 2 = "abab"</code></li>
	<li><code>b * y = "abab" * 1 = "abab"</code></li>
	<li>它们完全相同，因此 <code>b * y</code> 是 <code>a * x</code> 的子串。所以，答案是 <code>true</code>。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">a = "abc", b = "bc", x = 2, y = 3</span></p>

<p><strong>输出：</strong> <span class="example-io">false</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li><code>a * x = "abc" * 2 = "abcabc"</code></li>
	<li><code>b * y = "bc" * 3 = "bcbcbc"</code></li>
	<li>答案是 <code>false</code>，因为 <code>b * y = "bcbcbc"</code> 不是 <code>a * x = "abcabc"</code> 的子串。</li>
</ul>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">a = "abcd", b = "cdab", x = 2, y = 1</span></p>

<p><strong>输出：</strong> <span class="example-io">true</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li><code>a * x = "abcd" * 2 = "abcdabcd"</code></li>
	<li><code>b * y = "cdab"</code> 出现在 <code>a * x = "abcdabcd"</code> 的下标 <code>[2..5]</code> 处。因此，答案是 <code>true</code>。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= a.length &lt;= 100</code></li>
	<li><code>1 &lt;= b.length &lt;= 100</code></li>
	<li><code>1 &lt;= x &lt;= 10<sup>9</sup></code></li>
	<li><code>1 &lt;= y &lt;= 10<sup>9</sup></code></li>
	<li><code>a</code> 和 <code>b</code> 仅由小写英文字母组成。</li>
</ul>

<!-- description:end -->

## 解法

<!-- solution:start -->

### 方法一

<!-- tabs:start -->

#### Python3

```python
class Solution:
        def repeatedStringMatch(self, a: str, b: str, x: int, y: int) -> bool:
        n, m = len(a), len(b)
        s = b * min(y, n // m + 2)
        end = min(n - 1, n * x - m * y) + len(s)
        return end >= len(s) and s in (a * ((end + n - 1) // n))[:end]
```

#### Java

```java
class Solution {
        public boolean repeatedStringMatch(String a, String b, int x, int y) {
        int n = a.length(), m = b.length();
        String s = b.repeat((int) Math.min(y, n / m + 2));
        long end = Math.min(n - 1L, 1L * n * x - 1L * m * y)
                + s.length();
        if (end < s.length()) return false;
        int k = (int) ((end + n - 1) / n);
        return a.repeat(k).substring(0, (int) end).contains(s);
    }
}
```

#### C++

```cpp
class Solution {
public:
        bool repeatedStringMatch(string a, string b, int x, int y) {
        long long n = a.size(), m = b.size();
        string s, t;
        for (int i = 0; i < min<long long>(y, n / m + 2); ++i)
            s += b;
        long long end = min(n - 1, n * x - m * y) + s.size();
        if (end < (long long)s.size()) return false;
        while ((long long)t.size() < end) t += a;
        t.resize(end);
        return t.find(s) != string::npos;
    }
};
```

#### Go

```go
func repeatedStringMatch(a string, b string, x int, y int) bool {
    n, m := int64(len(a)), int64(len(b))
    if n*int64(x) < m*int64(y) {
        return false
    }

    repeatCount := int64(y)
    if bound := n/m + 2; bound < repeatCount {
        repeatCount = bound
    }
    s := strings.Repeat(b, int(repeatCount))

    diff := n*int64(x) - m*int64(y)
    minOffset := n - 1
    if diff < minOffset {
        minOffset = diff
    }
    endLen := int(minOffset) + len(s)

    k := (endLen + int(n) - 1) / int(n)
    t := strings.Repeat(a, k)[:endLen]

    return strings.Contains(t, s)
}
```

#### TypeScript

```ts
function repeatedStringMatch(a: string, b: string, x: number, y: number): boolean {
    const n = a.length;
    const m = b.length;

    if (n * x < m * y) {
        return false;
    }

    const repeatCount = Math.min(y, Math.floor(n / m) + 2);
    const s = b.repeat(repeatCount);

    const endLen = Math.min(n - 1, n * x - m * y) + s.length;
    const k = Math.ceil(endLen / n);
    const t = a.repeat(k).slice(0, endLen);

    return t.includes(s);
}
```

#### JavaScript

```js
/**
 * @param {string} a
 * @param {string} b
 * @param {number} x
 * @param {number} y
 * @return {boolean}
 */
var repeatedStringMatch = function (a, b, x, y) {
    const n = a.length;
    const m = b.length;

    if (n * x < m * y) {
        return false;
    }

    const repeatCount = Math.min(y, Math.floor(n / m) + 2);
    const s = b.repeat(repeatCount);

    const endLen = Math.min(n - 1, n * x - m * y) + s.length;
    const k = Math.ceil(endLen / n);
    const t = a.repeat(k).slice(0, endLen);

    return t.includes(s);
};
```

#### C#

```cs
public class Solution {
    public bool RepeatedStringMatch(string a, string b, int x, int y) {
        long n = a.Length, m = b.Length;
        if (n * x < m * y) return false;

        int repeatCount = (int)Math.Min((long)y, n / m + 2);
        StringBuilder sbS = new StringBuilder((int)m * repeatCount);
        for (int i = 0; i < repeatCount; i++) {
            sbS.Append(b);
        }
        string s = sbS.ToString();

        int endLen = (int)Math.Min(n - 1, n * x - m * y) + s.Length;
        StringBuilder sbT = new StringBuilder(endLen + (int)n);
        while (sbT.Length < endLen) {
            sbT.Append(a);
        }
        string t = sbT.ToString(0, endLen);

        return t.Contains(s);
    }
}
```

<!-- tabs:end -->

<!-- solution:end -->

<!-- problem:end -->
