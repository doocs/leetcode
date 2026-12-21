---
comments: true
difficulty: Hard
rating: 2208
source: Biweekly Contest 195 Q4
tags:
    - Math
    - String
    - Number Theory
    - String Matching
---

<!-- problem:start -->

# [4105. Repeated String Match II](https://leetcode.com/problems/repeated-string-match-ii)

[中文文档](/solution/4100-4199/4105.Repeated%20String%20Match%20II/README.md)

## Description

<!-- description:start -->

<p>You are given two strings <code>a</code> and <code>b</code> consisting of lowercase English letters, and two integers <code>x</code> and <code>y</code>.</p>

<p>Return <code>true</code> if the string formed by repeating <code>b</code> <strong>exactly</strong> <code>y</code> times (<code>b * y</code>) is a <strong><span data-keyword="substring-nonempty">substring</span></strong> of the string formed by repeating <code>a</code> <strong>exactly</strong> <code>x</code> times (<code>a * x</code>). Otherwise, return <code>false</code>.</p>

<p>&nbsp;</p>
<p><strong class="example">Example 1:</strong></p>

<div class="example-block">
<p><strong>Input:</strong> <span class="example-io">a = &quot;ab&quot;, b = &quot;abab&quot;, x = 2, y = 1</span></p>

<p><strong>Output:</strong> <span class="example-io">true</span></p>

<p><strong>Explanation:</strong></p>

<ul>
	<li><code>a * x = &quot;ab&quot; * 2 = &quot;abab&quot;</code></li>
	<li><code>b * y = &quot;abab&quot; * 1 = &quot;abab&quot;</code></li>
	<li>They are identical, so <code>b * y</code> is a substring of <code>a * x</code>. Thus, the answer is <code>true</code>.</li>
</ul>
</div>

<p><strong class="example">Example 2:</strong></p>

<div class="example-block">
<p><strong>Input:</strong> <span class="example-io">a = &quot;abc&quot;, b = &quot;bc&quot;, x = 2, y = 3</span></p>

<p><strong>Output:</strong> <span class="example-io">false</span></p>

<p><strong>Explanation:</strong></p>

<ul>
	<li><code>a * x = &quot;abc&quot; * 2 = &quot;abcabc&quot;</code></li>
	<li><code>b * y = &quot;bc&quot; * 3 = &quot;bcbcbc&quot;</code></li>
	<li>The answer is <code>false</code> as <code>b * y = &quot;bcbcbc&quot;</code> is not a substring of <code>a * x = &quot;abcabc&quot;</code>.</li>
</ul>
</div>

<p><strong class="example">Example 3:</strong></p>

<div class="example-block">
<p><strong>Input:</strong> <span class="example-io">a = &quot;abcd&quot;, b = &quot;cdab&quot;, x = 2, y = 1</span></p>

<p><strong>Output:</strong> <span class="example-io">true</span></p>

<p><strong>Explanation:</strong></p>

<ul>
	<li><code>a * x = &quot;abcd&quot; * 2 = &quot;abcdabcd&quot;</code></li>
	<li><code>b * y = &quot;cdab&quot;</code> appears in <code>a * x = &quot;abcdabcd&quot;</code> at indices <code>[2..5]</code>. Thus, the answer is <code>true</code>.</li>
</ul>
</div>

<p>&nbsp;</p>
<p><strong>Constraints:</strong></p>

<ul>
	<li><code>1 &lt;= a.length &lt;= 100</code></li>
	<li><code>1 &lt;= b.length &lt;= 100</code></li>
	<li><code>1 &lt;= x &lt;= 10<sup>9</sup></code></li>
	<li><code>1 &lt;= y &lt;= 10<sup>9</sup></code>​​​​​​​</li>
	<li><code>a</code> and <code>b</code> consist of lowercase English letters.</li>
</ul>

<!-- description:end -->

## Solutions

<!-- solution:start -->

### Solution 1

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
