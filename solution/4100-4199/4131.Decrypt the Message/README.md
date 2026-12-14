---
comments: true
difficulty: 中等
rating: 1483
source: 第 197 场双周赛 Q2
---

<!-- problem:start -->

# [4131. 解密消息](https://leetcode.cn/problems/decrypt-the-message)

[English Version](/solution/4100-4199/4131.Decrypt%20the%20Message/README_EN.md)

## 题目描述

<!-- description:start -->

<p>给你一个字符串 <code>s</code>，表示一条由一个或多个标记（token）组成的加密消息。</p>

<p>每个标记均由小写英文字母组成，后面紧跟一个 <code>'#'</code> 和一个表示其加密密钥的整数。标记之间用单个空格分隔。</p>

<p>要&nbsp;<strong>解密&nbsp;</strong>一个标记，将每个字母向 <strong>前&nbsp;</strong>移动其密钥所指定的位数。字母表是循环的，因此将 <code>'a'</code> 向前移动一位会得到 <code>'z'</code>。</p>

<p>返回&nbsp;<strong>解密后的消息&nbsp;</strong>，其中密钥已被移除，解密后的单词保持原有顺序，并用单个空格分隔。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">s = "abc#1"</span></p>

<p><strong>输出:</strong> <span class="example-io">"zab"</span></p>

<p><strong>解释:</strong></p>

<ul>
	<li>标记 <code>"abc#1"</code> 的密钥为 1，因此每个字母都向前移动一位。</li>
	<li>字母 <code>'a'</code> 循环到 <code>'z'</code>，而 <code>'b'</code> 和 <code>'c'</code> 分别变成 <code>'a'</code> 和 <code>'b'</code>。</li>
	<li>因此，解密后的消息是 <code>"zab"</code>。</li>
</ul>
</div>

<p><strong class="example">示例 2:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">s = "az#2 bcd#27"</span></p>

<p><strong>输出:</strong> <span class="example-io">"yx abc"</span></p>

<p><strong>解释:</strong></p>

<ul>
	<li>标记 <code>"az#2"</code> 的密钥为 2，因此其字母向前移动两位，变成 <code>"yx"</code>。</li>
	<li>标记 <code>"bcd#27"</code> 的密钥为 27，这等同于向前移动一位。其字母变成 <code>"abc"</code>。</li>
	<li>因此，解密后的消息是 <code>"yx abc"</code>。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 10<sup>5</sup></code></li>
	<li><code>s</code> 由小写英文字母、<code>'#'</code>、数字和空格组成。</li>
	<li>标记之间恰好由一个空格分隔，且不含前导或尾随空格。</li>
	<li>每个标记包含一个或多个小写英文字母，后面紧跟 <code>'#'</code> 以及一个在 <code>[1, 10<sup>9</sup>]</code> 范围内的整数（不含前导零）。</li>
</ul>

<!-- description:end -->

## 解法

<!-- solution:start -->

### 方法一：模拟

<!-- thinking:start -->

> **思考**
>
> $s$ 的长度达到 $10^5$，密钥最大是 $10^9$。按密钥把每个字母逐位前移，单次就会超时。
>
> 字母表只有 $26$ 个字母，向前移动 $x$ 位与移动 $x \bmod 26$ 位相同，每个标记的开销就只跟字母个数有关。
>
> 标记由字母串、`#` 和密钥连在一起。按空格切开后，`#` 左边是密文，右边是密钥。字母 $c$ 解密为下标 $(c-\text{'a'}-x \bmod 26+26) \bmod 26$ 对应的小写字母。先加 $26$ 再取模，是为了让减法得到的下标保持非负。
>
> 各标记互不影响，按原顺序解密后用单个空格拼回即可。

<!-- thinking:end -->

我们按空格把 $s$ 拆成若干标记。每个标记中，`#` 左侧是小写字母组成的密文，右侧是密钥 $x$。字母表长度为 $26$，实际位移量是 $x \bmod 26$。

对密文中的每个字母 $c$，把它在字母表中的下标减去该位移量。下标可能为负，因此先加上 $26$，再对 $26$ 取模，得到解密后的字母。去掉密钥后，各单词仍按原来的顺序，用单个空格连接。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是 $s$ 的长度。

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
