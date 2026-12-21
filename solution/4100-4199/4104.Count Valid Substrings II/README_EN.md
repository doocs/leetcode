---
comments: true
difficulty: Medium
rating: 1775
source: Biweekly Contest 195 Q3
tags:
    - Hash Table
    - String
    - Enumeration
---

<!-- problem:start -->

# [4104. Count Valid Substrings II](https://leetcode.com/problems/count-valid-substrings-ii)

[中文文档](/solution/4100-4199/4104.Count%20Valid%20Substrings%20II/README.md)

## Description

<!-- description:start -->

<p>You are given a string <code>s</code> consisting only of the characters <code>&#39;a&#39;</code>, <code>&#39;b&#39;</code>, and <code>&#39;c&#39;</code>.</p>

<p>A string is called <strong>valid</strong> if it does not contain <code>&quot;abc&quot;</code> as a <strong><span data-keyword="subsequence-string">subsequence</span></strong>.</p>

<p>Return the number of <strong>valid <span data-keyword="substring-nonempty">substrings</span></strong> in <code>s</code>. Substrings with different starting or ending indices are counted separately.</p>

<p>&nbsp;</p>
<p><strong class="example">Example 1:</strong></p>

<div class="example-block">
<p><strong>Input:</strong> <span class="example-io">s = &quot;abac&quot;</span></p>

<p><strong>Output:</strong> <span class="example-io">9</span></p>

<p><strong>Explanation:</strong></p>

<p>The following substrings don&#39;t contain <code>&quot;abc&quot;</code>​​​​​​​ as a subsequence:</p>

<ul>
	<li><code>s[0..0] = &quot;a&quot;</code></li>
	<li><code>s[0..1] = &quot;ab&quot;</code></li>
	<li><code>s[0..2] = &quot;aba&quot;</code></li>
	<li><code>s[1..1] = &quot;b&quot;</code></li>
	<li><code>s[1..2] = &quot;ba&quot;</code></li>
	<li><code>s[1..3] = &quot;bac&quot;</code></li>
	<li><code>s[2..2] = &quot;a&quot;</code></li>
	<li><code>s[2..3] = &quot;ac&quot;</code></li>
	<li><code>s[3..3] = &quot;c&quot;</code></li>
</ul>

<p>Thus, the answer is 9.</p>
</div>

<p><strong class="example">Example 2:</strong></p>

<div class="example-block">
<p><strong>Input:</strong> <span class="example-io">s = &quot;abc&quot;</span></p>

<p><strong>Output:</strong> <span class="example-io">5</span></p>

<p><strong>Explanation:</strong></p>

<p>The following substrings don&#39;t contain <code>&quot;abc&quot;</code>​​​​​​​ as a subsequence:</p>

<ul>
	<li><code>s[0..0] = &quot;a&quot;</code></li>
	<li><code>s[0..1] = &quot;ab&quot;</code></li>
	<li><code>s[1..1] = &quot;b&quot;</code></li>
	<li><code>s[1..2] = &quot;bc&quot;</code></li>
	<li><code>s[2..2] = &quot;c&quot;</code>​​​​​​​</li>
</ul>

<p>Thus, the answer is 5.</p>
</div>

<p><strong class="example">Example 3:</strong></p>

<div class="example-block">
<p><strong>Input:</strong> <span class="example-io">s = &quot;ac&quot;</span></p>

<p><strong>Output:</strong> <span class="example-io">3</span></p>

<p><strong>Explanation:</strong></p>

<p>All substrings in <code>s</code> don&#39;t contain <code>&quot;abc&quot;</code>​​​​​​​ as a subsequence. Thus, the answer is 3.</p>
</div>

<p>&nbsp;</p>
<p><strong>Constraints:</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 10<sup>5</sup></code>​​​​​​​</li>
	<li><code>s</code> only consists of <code>&#39;a&#39;</code>, <code>&#39;b&#39;</code>, and <code>&#39;c&#39;</code> characters.</li>
</ul>

<!-- description:end -->

## Solutions

<!-- solution:start -->

### Solution 1

<!-- tabs:start -->

#### Python3

```python
class Solution:
    def countValidSubstrings(self, s: str) -> int:
        a = b = c = -1
        res = 0

        for i, v in enumerate(s):
            if v == 'a':
                a = i
            elif v == 'b':
                b = a
            else:
                c = b
            res += i - c

        return res
```

#### Java

```java
class Solution {
    public long countValidSubstrings(String s) {
        int a = -1, b = -1, c = -1;
        long res = 0;
        int n = s.length();

        for (int i = 0; i < n; i++) {
            char v = s.charAt(i);
            if (v == 'a') {
                a = i;
            } else if (v == 'b') {
                b = a;
            } else {
                c = b;
            }
            res += (i - c);
        }

        return res;
    }
}
```

#### C++

```cpp
static const auto fast_io = []() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    return 0;
}();

class Solution {
public:
    long long countValidSubstrings(const string& s) {
        int a = -1, b = -1, c = -1;
        long long res = 0;
        int n = s.size();

        for (int i = 0; i < n; ++i) {
            char v = s[i];
            if (v == 'a') {
                a = i;
            } else if (v == 'b') {
                b = a;
            } else {
                c = b;
            }
            res += (i - c);
        }

        return res;
    }
};
```

#### Go

```go
func countValidSubstrings(s string) int64 {
    a, b, c := -1, -1, -1
    var res int64 = 0
    n := len(s)

    for i := 0; i < n; i++ {
        v := s[i]
        if v == 'a' {
            a = i
        } else if v == 'b' {
            b = a
        } else {
            c = b
        }
        res += int64(i - c)
    }

    return res
}
```

#### TypeScript

```ts
function countValidSubstrings(s: string): number {
    let a = -1,
        b = -1,
        c = -1;
    let res = 0;
    const n = s.length;

    for (let i = 0; i < n; i++) {
        const code = s.charCodeAt(i);
        if (code === 97) {
            // 'a'
            a = i;
        } else if (code === 98) {
            // 'b'
            b = a;
        } else {
            // 'c'
            c = b;
        }
        res += i - c;
    }

    return res;
}
```

#### JavaScript

```js
/**
 * @param {string} s
 * @return {number}
 */
var countValidSubstrings = function (s) {
    let a = -1,
        b = -1,
        c = -1;
    let res = 0;
    const n = s.length;

    for (let i = 0; i < n; i++) {
        const code = s.charCodeAt(i);
        if (code === 97) {
            // 'a'
            a = i;
        } else if (code === 98) {
            // 'b'
            b = a;
        } else {
            // 'c'
            c = b;
        }
        res += i - c;
    }

    return res;
};
```

#### C#

```cs
public class Solution {
    public long CountValidSubstrings(string s) {
        int a = -1, b = -1, c = -1;
        long res = 0;
        int n = s.Length;

        for (int i = 0; i < n; i++) {
            char v = s[i];
            if (v == 'a') {
                a = i;
            } else if (v == 'b') {
                b = a;
            } else {
                c = b;
            }
            res += (i - c);
        }

        return res;
    }
}
```

<!-- tabs:end -->

<!-- solution:end -->

<!-- problem:end -->
