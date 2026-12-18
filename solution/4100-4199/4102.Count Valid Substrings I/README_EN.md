---
comments: true
difficulty: Medium
rating: 1535
source: Biweekly Contest 195 Q1
tags:
    - String
    - Enumeration
---

<!-- problem:start -->

# [4102. Count Valid Substrings I](https://leetcode.com/problems/count-valid-substrings-i)

[中文文档](/solution/4100-4199/4102.Count%20Valid%20Substrings%20I/README.md)

## Description

<!-- description:start -->

<p>You are given a string <code>s</code> consisting only of the characters <code>&#39;a&#39;</code>, <code>&#39;b&#39;</code>, and <code>&#39;c&#39;</code>.</p>

<p>A string is called <strong>valid</strong> if it does not contain <code>&quot;abc&quot;</code> as a <strong><span data-keyword="substring-nonempty">substring</span></strong>.</p>

<p>Return the number of <strong>valid substrings</strong> in <code>s</code>. Substrings with different starting or ending indices are counted separately.</p>

<p>&nbsp;</p>
<p><strong class="example">Example 1:</strong></p>

<div class="example-block">
<p><strong>Input:</strong> <span class="example-io">s = &quot;abac&quot;</span></p>

<p><strong>Output:</strong> <span class="example-io">10</span></p>

<p><strong>Explanation:</strong></p>

<p>The following substrings don&#39;t contain <code>&quot;abc&quot;</code>​​​​​​​ as a substring:</p>

<ul>
	<li><code>s[0..0] = &quot;a&quot;</code></li>
	<li><code>s[0..1] = &quot;ab&quot;</code></li>
	<li><code>s[0..2] = &quot;aba&quot;</code></li>
	<li><code>s[0..3] = &quot;abac&quot;</code>​​​​​​​</li>
	<li><code>s[1..1] = &quot;b&quot;</code></li>
	<li><code>s[1..2] = &quot;ba&quot;</code></li>
	<li><code>s[1..3] = &quot;bac&quot;</code></li>
	<li><code>s[2..2] = &quot;a&quot;</code></li>
	<li><code>s[2..3] = &quot;ac&quot;</code></li>
	<li><code>s[3..3] = &quot;c&quot;</code></li>
</ul>

<p>Thus, the answer is 10.</p>
</div>

<p><strong class="example">Example 2:</strong></p>

<div class="example-block">
<p><strong>Input:</strong> <span class="example-io">s = &quot;abc&quot;</span></p>

<p><strong>Output:</strong> <span class="example-io">5</span></p>

<p><strong>Explanation:</strong></p>

<p>The following substrings don&#39;t contain <code>&quot;abc&quot;</code>​​​​​​​ as a substring:</p>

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

<p>All substrings in <code>s</code> don&#39;t contain <code>&quot;abc&quot;</code> as a substring​​​​​​​. Thus, the answer is 3.</p>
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

### Solution 1: One Pass

<!-- thinking:start -->

> **Thinking**
>
> A substring is invalid exactly when it covers an `abc`. Checking every pair of endpoints is $O(n^2)$, and $n \le 10^5$.
>
> Once an `abc` ends at index $j$, every substring that starts at or before its first character is invalid. Later characters only push that barrier to the right.
>
> Let $\textit{last}$ be the start of the rightmost `abc` that ends at or before $j$, or $-1$ when none exists. The valid substrings ending at $j$ are those whose start lies in $(\textit{last},j]$, so there are $j-\textit{last}$ of them.

<!-- thinking:end -->

Scan $s$ from left to right. When $s[j-2..j]$ is `abc`, set $\textit{lastInvalid}=j-2$. Add $j-\textit{lastInvalid}$ to the answer. The initial value $-1$ means no `abc` has appeared yet, so every substring so far is valid.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of $s$.

<!-- tabs:start -->

#### Python3

```python
class Solution:
    def countValidSubstrings(self, s: str) -> int:
        count = 0
        last_invalid = -1

        for j, ch in enumerate(s):
            if ch == 'c' and j >= 2 and s[j - 1] == 'b' and s[j - 2] == 'a':
                last_invalid = j - 2
            count += j - last_invalid

        return count
```

#### Java

```java
class Solution {
    public long countValidSubstrings(String s) {
        long count = 0;
        int lastInvalid = -1;
        int n = s.length();

        for (int j = 0; j < n; j++) {
            if (s.charAt(j) == 'c' && j >= 2 && s.charAt(j - 1) == 'b' && s.charAt(j - 2) == 'a') {
                lastInvalid = j - 2;
            }
            count += (j - lastInvalid);
        }

        return count;
    }
}
```

#### C++

```cpp
class Solution {
public:
    long long countValidSubstrings(const string& s) {
        long long count = 0;
        int last_invalid = -1;
        int n = s.size();

        for (int j = 0; j < n; ++j) {
            if (s[j] == 'c' && j >= 2 && s[j - 1] == 'b' && s[j - 2] == 'a') {
                last_invalid = j - 2;
            }
            count += (j - last_invalid);
        }

        return count;
    }
};
```

#### Go

```go
func countValidSubstrings(s string) int64 {
	var count int64 = 0
	lastInvalid := -1
	n := len(s)

	for j := 0; j < n; j++ {
		if s[j] == 'c' && j >= 2 && s[j-1] == 'b' && s[j-2] == 'a' {
			lastInvalid = j - 2
		}
		count += int64(j - lastInvalid)
	}

	return count
}
```

#### TypeScript

```ts
function countValidSubstrings(s: string): number {
    let count = 0;
    let lastInvalid = -1;
    const n = s.length;

    for (let j = 0; j < n; j++) {
        if (s[j] === 'c' && j >= 2 && s[j - 1] === 'b' && s[j - 2] === 'a') {
            lastInvalid = j - 2;
        }
        count += j - lastInvalid;
    }

    return count;
}
```

#### JavaScript

```js
/**
 * @param {string} s
 * @return {number}
 */
var countValidSubstrings = function (s) {
    let count = 0;
    let lastInvalid = -1;
    const n = s.length;

    for (let j = 0; j < n; j++) {
        if (s[j] === 'c' && j >= 2 && s[j - 1] === 'b' && s[j - 2] === 'a') {
            lastInvalid = j - 2;
        }
        count += j - lastInvalid;
    }

    return count;
};
```

#### C#

```cs
public class Solution {
    public long CountValidSubstrings(string s) {
        long count = 0;
        int lastInvalid = -1;
        int n = s.Length;

        for (int j = 0; j < n; j++) {
            if (s[j] == 'c' && j >= 2 && s[j - 1] == 'b' && s[j - 2] == 'a') {
                lastInvalid = j - 2;
            }
            count += (j - lastInvalid);
        }

        return count;
    }
}
```

<!-- tabs:end -->

<!-- solution:end -->

<!-- problem:end -->
