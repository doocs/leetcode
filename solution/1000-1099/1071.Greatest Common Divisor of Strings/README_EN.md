---
comments: true
difficulty: Easy
rating: 1397
source: Weekly Contest 139 Q1
tags:
    - Math
    - String
    - Greatest Common Divisor
    - Euclidean Algorithm
---

<!-- problem:start -->

# [1071. Greatest Common Divisor of Strings](https://leetcode.com/problems/greatest-common-divisor-of-strings)

[中文文档](/solution/1000-1099/1071.Greatest%20Common%20Divisor%20of%20Strings/README.md)

## Description

<!-- description:start -->

<p>For two strings <code>s</code> and <code>t</code>, we say &quot;<code>t</code> divides <code>s</code>&quot; if and only if <code>s = t + t + t + ... + t + t</code> (i.e., <code>t</code> is concatenated with itself one or more times).</p>

<p>Given two strings <code>str1</code> and <code>str2</code>, return <em>the largest string </em><code>x</code><em> such that </em><code>x</code><em> divides both </em><code>str1</code><em> and </em><code>str2</code>.</p>

<p>&nbsp;</p>
<p><strong class="example">Example 1:</strong></p>

<div class="example-block">
<p><strong>Input:</strong> <span class="example-io">str1 = &quot;ABCABC&quot;, str2 = &quot;ABC&quot;</span></p>

<p><strong>Output:</strong> <span class="example-io">&quot;ABC&quot;</span></p>
</div>

<p><strong class="example">Example 2:</strong></p>

<div class="example-block">
<p><strong>Input:</strong> <span class="example-io">str1 = &quot;ABABAB&quot;, str2 = &quot;ABAB&quot;</span></p>

<p><strong>Output:</strong> <span class="example-io">&quot;AB&quot;</span></p>
</div>

<p><strong class="example">Example 3:</strong></p>

<div class="example-block">
<p><strong>Input:</strong> <span class="example-io">str1 = &quot;LEET&quot;, str2 = &quot;CODE&quot;</span></p>

<p><strong>Output:</strong> <span class="example-io">&quot;&quot;</span></p>
</div>

<p><strong class="example">Example 4:</strong></p>

<div class="example-block">
<p><strong>Input:</strong> <span class="example-io">str1 = &quot;AAAAAB&quot;, str2 = &quot;AAA&quot;</span></p>

<p><strong>Output:</strong> <span class="example-io">&quot;&quot;</span>​​​​​​​</p>
</div>

<p>&nbsp;</p>
<p><strong>Constraints:</strong></p>

<ul>
	<li><code>1 &lt;= str1.length, str2.length &lt;= 1000</code></li>
	<li><code>str1</code> and <code>str2</code> consist of English uppercase letters.</li>
</ul>

<!-- description:end -->

## Solutions

<!-- solution:start -->

### Solution 1: Enumeration

<!-- thinking:start -->

> **Thinking**
>
> A common divisor string must tile both inputs, so its length divides both lengths. Trying prefixes from the shorter length downward is enough for $m,n\le 1000$.
>
> Each candidate $t=\textit{str1}[:i]$ is repeated until it matches the target length and compared.
>
> The first $t$ that tiles both strings is the longest; otherwise the answer is empty.

<!-- thinking:end -->

Enumerate candidate prefixes $t$ from the shorter string length downward, and check whether repeating $t$ can produce $\textit{str1}$ and $\textit{str2}$. The first valid $t$ is the longest gcd string.

The time complexity is $O((m + n) \min(m, n))$, and the space complexity is $O(m + n)$, where $m$ and $n$ are the lengths of the two strings.

<!-- tabs:start -->

#### Python3

```python
class Solution:
    def gcdOfStrings(self, str1: str, str2: str) -> str:
        def check(a, b):
            c = ""
            while len(c) < len(b):
                c += a
            return c == b

        for i in range(min(len(str1), len(str2)), 0, -1):
            t = str1[:i]
            if check(t, str1) and check(t, str2):
                return t
        return ''
```

<!-- tabs:end -->

<!-- solution:end -->

<!-- solution:start -->

### Solution 2: Math

<!-- thinking:start -->

> **Thinking**
>
> Enumeration still tries many lengths. If a common divisor exists then $s_1+s_2=s_2+s_1$, and the longest length is $\gcd(|s_1|,|s_2|)$.
>
> We reject unequal concatenations and otherwise return the prefix of $s_1$ of that gcd length.

<!-- thinking:end -->

If a gcd string exists, then $s_1+s_2=s_2+s_1$. In that case the length of the longest gcd string is $\gcd(|s_1|,|s_2|)$.

The time complexity is $O(m + n)$, and the space complexity is $O(m + n)$, where $m$ and $n$ are the lengths of the two strings.

<!-- tabs:start -->

#### Python3

```python
class Solution:
    def gcdOfStrings(self, str1: str, str2: str) -> str:
        if str1 + str2 != str2 + str1:
            return ''
        n = gcd(len(str1), len(str2))
        return str1[:n]
```

#### Java

```java
class Solution {
    public String gcdOfStrings(String str1, String str2) {
        if (!(str1 + str2).equals(str2 + str1)) {
            return "";
        }
        int len = gcd(str1.length(), str2.length());
        return str1.substring(0, len);
    }

    private int gcd(int a, int b) {
        return b == 0 ? a : gcd(b, a % b);
    }
}
```

#### C++

```cpp
class Solution {
public:
    string gcdOfStrings(string str1, string str2) {
        if (str1 + str2 != str2 + str1) return "";
        int n = __gcd(str1.size(), str2.size());
        return str1.substr(0, n);
    }
};
```

#### Go

```go
func gcdOfStrings(str1 string, str2 string) string {
	if str1+str2 != str2+str1 {
		return ""
	}
	n := gcd(len(str1), len(str2))
	return str1[:n]
}

func gcd(a, b int) int {
	if b == 0 {
		return a
	}
	return gcd(b, a%b)
}
```

#### Rust

```rust
impl Solution {
    pub fn gcd_of_strings(str1: String, str2: String) -> String {
        if str1.clone() + &str2 != str2.clone() + &str1 {
            return String::from("");
        }
        fn gcd(a: usize, b: usize) -> usize {
            if b == 0 {
                return a;
            }
            gcd(b, a % b)
        }

        let (m, n) = (str1.len().max(str2.len()), str1.len().min(str2.len()));
        str1[..gcd(m, n)].to_string()
    }
}
```

#### TypeScript

```ts
function gcdOfStrings(str1: string, str2: string): string {
    const m = str1.length,
        n = str2.length;
    let a = m,
        b = n;
    while (b !== 0) {
        const t = b;
        b = a % b;
        a = t;
    }
    const g = a;

    for (let i = 0; i < g; ++i) {
        if (str1.charCodeAt(i) !== str2.charCodeAt(i)) return '';
    }
    for (let i = g; i < m; ++i) {
        if (str1.charCodeAt(i) !== str1.charCodeAt(i - g)) return '';
    }
    for (let i = g; i < n; ++i) {
        if (str2.charCodeAt(i) !== str2.charCodeAt(i - g)) return '';
    }

    return str1.slice(0, g);
}
```

#### JavaScript

```js
/**
 * @param {string} str1
 * @param {string} str2
 * @return {string}
 */
var gcdOfStrings = function (str1, str2) {
    const m = str1.length,
        n = str2.length;
    let a = m,
        b = n;
    while (b !== 0) {
        const t = b;
        b = a % b;
        a = t;
    }
    const g = a;

    for (let i = 0; i < g; ++i) {
        if (str1.charCodeAt(i) !== str2.charCodeAt(i)) return '';
    }
    for (let i = g; i < m; ++i) {
        if (str1.charCodeAt(i) !== str1.charCodeAt(i - g)) return '';
    }
    for (let i = g; i < n; ++i) {
        if (str2.charCodeAt(i) !== str2.charCodeAt(i - g)) return '';
    }

    return str1.slice(0, g);
};
```

#### CS

```cs
public class Solution {
    public string GcdOfStrings(string str1, string str2) {
        int m = str1.Length, n = str2.Length;
        int g = Gcd(m, n);

        for (int i = 0; i < g; ++i) {
            if (str1[i] != str2[i]) return "";
        }
        for (int i = g; i < m; ++i) {
            if (str1[i] != str1[i - g]) return "";
        }
        for (int i = g; i < n; ++i) {
            if (str2[i] != str2[i - g]) return "";
        }

        return str1.Substring(0, g);
    }

    private int Gcd(int a, int b) {
        while (b != 0) {
            int t = b;
            b = a % b;
            a = t;
        }
        return a;
    }
}
```

<!-- tabs:end -->

<!-- solution:end -->

<!-- problem:end -->
