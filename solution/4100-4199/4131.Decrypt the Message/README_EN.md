---
comments: true
difficulty: Medium
rating: 1483
source: Biweekly Contest 197 Q2
---

<!-- problem:start -->

# [4131. Decrypt the Message](https://leetcode.com/problems/decrypt-the-message)

[中文文档](/solution/4100-4199/4131.Decrypt%20the%20Message/README.md)

## Description

<!-- description:start -->

<p>You are given a string <code>s</code> representing an encrypted message consisting of one or more tokens.</p>

<p>Each token consists of lowercase English letters, followed by <code>&#39;#&#39;</code> and an integer representing its encryption key. The tokens are separated by single spaces.</p>

<p>To <strong>decrypt</strong> a token, shift each letter <strong>backward</strong> by the number of positions specified by its key. The alphabet wraps around, so shifting <code>&#39;a&#39;</code> backward by one position produces <code>&#39;z&#39;</code>.</p>

<p>Return the <strong>decrypted message</strong>, with the keys removed and the decrypted words in their original order, separated by single spaces.</p>

<p>&nbsp;</p>
<p><strong class="example">Example 1:</strong></p>

<div class="example-block">
<p><strong>Input:</strong> <span class="example-io">s = &quot;abc#1&quot;</span></p>

<p><strong>Output:</strong> <span class="example-io">&quot;zab&quot;</span></p>

<p><strong>Explanation:</strong></p>

<ul>
	<li>The token <code>&quot;abc#1&quot;</code> has a key of 1, so each letter is shifted backward by one position.</li>
	<li>The letter <code>&#39;a&#39;</code> wraps around to <code>&#39;z&#39;</code>, while <code>&#39;b&#39;</code> and <code>&#39;c&#39;</code> become <code>&#39;a&#39;</code> and <code>&#39;b&#39;</code>, respectively.</li>
	<li>Thus, the decrypted message is <code>&quot;zab&quot;</code>.</li>
</ul>
</div>

<p><strong class="example">Example 2:</strong></p>

<div class="example-block">
<p><strong>Input:</strong> <span class="example-io">s = &quot;az#2 bcd#27&quot;</span></p>

<p><strong>Output:</strong> <span class="example-io">&quot;yx abc&quot;</span></p>

<p><strong>Explanation:</strong></p>

<ul>
	<li>The token <code>&quot;az#2&quot;</code> has a key of 2, so its letters are shifted backward by two positions, becoming <code>&quot;yx&quot;</code>.</li>
	<li>The token <code>&quot;bcd#27&quot;</code> has a key of 27, which is equivalent to shifting backward by one position. Its letters become <code>&quot;abc&quot;</code>.</li>
	<li>Thus, the decrypted message is <code>&quot;yx abc&quot;</code>.</li>
</ul>
</div>

<p>&nbsp;</p>
<p><strong>Constraints:</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 10<sup>5</sup></code></li>
	<li><code>s</code> consists of lowercase English letters, <code>&#39;#&#39;</code>, digits, and spaces.</li>
	<li>Tokens are separated by exactly one space, with no leading or trailing spaces.</li>
	<li>Each token contains one or more lowercase English letters, followed by <code>&#39;#&#39;</code> and an integer in the range <code>[1, 10<sup>9</sup>]</code> without leading zeros.</li>
</ul>

<!-- description:end -->

## Solutions

<!-- solution:start -->

### Solution 1: Simulation

<!-- thinking:start -->

> **Thinking**
>
> The length of $s$ reaches $10^5$, and a key can be as large as $10^9$. Shifting each letter one step at a time does not fit.
>
> The alphabet has only $26$ letters, so moving backward by $x$ is the same as moving by $x \bmod 26$. The cost of a token then depends only on how many letters it contains.
>
> A token is a run of letters, a `#`, and a key. After splitting on spaces, the text before `#` is the ciphertext and the integer after it is $x$. Letter $c$ decrypts to the lowercase letter at index $(c-\text{'a'}-x \bmod 26+26) \bmod 26$. Adding $26$ before the modulo keeps the index non-negative.
>
> Tokens do not affect one another. Decrypt them in order and join the words with a single space.

<!-- thinking:end -->

Split $s$ into tokens on spaces. In each token, the letters before `#` are the ciphertext and the integer after `#` is the key $x$. The alphabet has length $26$, so the shift is $x \bmod 26$.

For each letter $c$, subtract that shift from its alphabetic index. The index may be negative, so add $26$ before reducing modulo $26$. Drop the keys, keep the original order, and join the words with a single space.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of $s$.

<!-- tabs:start -->

#### Python3

```python
class Solution:
    def decryptMessage(self, s: str) -> str:
        ans = []
        for w in s.split():
            i = w.find("#")
            x = int(w[i + 1 :])
            t = []
            for c in w[:i]:
                t.append(chr(ord("a") + (ord(c) - ord("a") - x % 26 + 26) % 26))
            ans.append("".join(t))
        return " ".join(ans)
```

#### Java

```java
class Solution {
    public String decryptMessage(String s) {
        StringBuilder ans = new StringBuilder();
        for (String w : s.split(" ")) {
            int i = w.indexOf('#');
            int x = Integer.parseInt(w.substring(i + 1)) % 26;
            for (int j = 0; j < i; j++) {
                char c = (char) ('a' + (w.charAt(j) - 'a' - x + 26) % 26);
                ans.append(c);
            }
            ans.append(' ');
        }
        return ans.substring(0, ans.length() - 1);
    }
}
```

#### C++

```cpp
class Solution {
public:
    string decryptMessage(string s) {
        stringstream ss(s);
        string w, ans;
        while (ss >> w) {
            int i = w.find('#');
            int x = stoi(w.substr(i + 1)) % 26;
            for (int j = 0; j < i; j++) {
                ans += 'a' + (w[j] - 'a' - x + 26) % 26;
            }
            ans += ' ';
        }
        ans.pop_back();
        return ans;
    }
};
```

#### Go

```go
func decryptMessage(s string) string {
	words := strings.Fields(s)
	ans := make([]string, 0, len(words))
	for _, w := range words {
		i := strings.IndexByte(w, '#')
		x, _ := strconv.Atoi(w[i+1:])
		x %= 26
		t := make([]byte, i)
		for j := 0; j < i; j++ {
			t[j] = byte('a' + (int(w[j]-'a')-x+26)%26)
		}
		ans = append(ans, string(t))
	}
	return strings.Join(ans, " ")
}
```

#### TypeScript

```ts
function decryptMessage(s: string): string {
    return s
        .split(/\s+/)
        .map(w => {
            const i = w.indexOf('#');
            const x = Number(w.slice(i + 1)) % 26;
            return Array.from(w.slice(0, i), c =>
                String.fromCharCode('a'.charCodeAt(0) + ((c.charCodeAt(0) - 97 - x + 26) % 26)),
            ).join('');
        })
        .join(' ');
}
```

<!-- tabs:end -->

<!-- solution:end -->

<!-- problem:end -->
