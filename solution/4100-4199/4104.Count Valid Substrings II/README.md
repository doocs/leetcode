---
comments: true
difficulty: 中等
rating: 1775
source: 第 195 场双周赛 Q3
tags:
    - 哈希表
    - 字符串
    - 枚举
---

<!-- problem:start -->

# [4104. 统计有效子字符串 II](https://leetcode.cn/problems/count-valid-substrings-ii)

[English Version](/solution/4100-4199/4104.Count%20Valid%20Substrings%20II/README_EN.md)

## 题目描述

<!-- description:start -->

<p>给你一个仅由字符 <code>'a'</code>、<code>'b'</code> 和 <code>'c'</code> 组成的字符串 <code>s</code>。</p>

<p>如果一个字符串不包含 <code>"abc"</code> 作为&nbsp;<strong><span data-keyword="subsequence-string">子序列</span>&nbsp;</strong>，那么它被称为&nbsp;<strong>有效的&nbsp;</strong>。</p>

<p>返回 <code>s</code> 中&nbsp;<strong>有效<span data-keyword="substring-nonempty">子串</span>&nbsp;</strong>的数量。起始或结束下标不同的子串分别计数。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "abac"</span></p>

<p><strong>输出：</strong> <span class="example-io">9</span></p>

<p><strong>解释：</strong></p>

<p>以下子串不包含 <code>"abc"</code> 作为子序列：</p>

<ul>
	<li><code>s[0..0] = "a"</code></li>
	<li><code>s[0..1] = "ab"</code></li>
	<li><code>s[0..2] = "aba"</code></li>
	<li><code>s[1..1] = "b"</code></li>
	<li><code>s[1..2] = "ba"</code></li>
	<li><code>s[1..3] = "bac"</code></li>
	<li><code>s[2..2] = "a"</code></li>
	<li><code>s[2..3] = "ac"</code></li>
	<li><code>s[3..3] = "c"</code></li>
</ul>

<p>因此，答案是 9。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "abc"</span></p>

<p><strong>输出：</strong> <span class="example-io">5</span></p>

<p><strong>解释：</strong></p>

<p>以下子串不包含 <code>"abc"</code> 作为子序列：</p>

<ul>
	<li><code>s[0..0] = "a"</code></li>
	<li><code>s[0..1] = "ab"</code></li>
	<li><code>s[1..1] = "b"</code></li>
	<li><code>s[1..2] = "bc"</code></li>
	<li><code>s[2..2] = "c"</code></li>
</ul>

<p>因此，答案是 5。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "ac"</span></p>

<p><strong>输出：</strong> <span class="example-io">3</span></p>

<p><strong>解释：</strong></p>

<p><code>s</code> 中的所有子串都不包含 <code>"abc"</code>​​​​​​​ 作为子序列。因此，答案是 3。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 10<sup>5</sup></code>​​​​​​​</li>
	<li><code>s</code> 仅由字符 <code>'a'</code>、<code>'b'</code> 和 <code>'c'</code> 组成。</li>
</ul>

<!-- description:end -->

## 解法

<!-- solution:start -->

### 方法一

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
