---
comments: true
difficulty: 简单
rating: 1305
source: 第 533 场周赛 Q1
---

<!-- problem:start -->

# [4148. 字符总分](https://leetcode.cn/problems/total-character-score)

[English Version](/solution/4100-4199/4148.Total%20Character%20Score/README_EN.md)

## 题目描述

<!-- description:start -->

<p>给你两个字符串 <code>word</code> 和 <code>chars</code>，以及一个与 <code>chars</code> 长度相同的整数数组 <code>limits</code>。</p>

<p>对于每个下标 <code>i</code>，<code>chars[i]</code> 在 <code>word</code> 中的前 <code>limits[i]</code> 次 <strong>出现</strong> 各得 1 分。</p>

<p>此后，<code>chars[i]</code> 每次出现得 0 分。<code>word</code> 中未出现在 <code>chars</code> 中的字符也各得 0 分。</p>

<p>返回 <code>word</code> 的 <strong>总分</strong>，即其中所有字符的得分之和。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">word = "aabbc", chars = "abc", limits = [2,1,3]</span></p>

<p><strong>输出：</strong> <span class="example-io">4</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li><code>'a'</code> 出现了两次，每次得 1 分。</li>
	<li><code>'b'</code> 第一次出现得 1 分，第二次出现得 0 分。</li>
	<li><code>'c'</code> 只出现了一次，得 1 分。</li>
</ul>

<p>因此，总分为 <code>2 + 1 + 1 = 4</code>。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">word = "aba", chars = "abc", limits = [1,2,5]</span></p>

<p><strong>输出：</strong> <span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li><code>'a'</code> 第一次出现得 1 分，第二次出现得 0 分。</li>
	<li><code>'b'</code> 只出现了一次，得 1 分。</li>
	<li><code>'c'</code> 未在 <code>word</code> 中出现，因此得 0 分。</li>
</ul>

<p>因此，总分为 <code>1 + 1 + 0 = 2</code>。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">word = "leetcode", chars = "etc", limits = [2,1,2]</span></p>

<p><strong>输出：</strong> <span class="example-io">4</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li><code>'e'</code> 前两次出现各得 1 分，第三次出现得 0 分。</li>
	<li><code>'t'</code> 只出现了一次，得 1 分。</li>
	<li><code>'c'</code> 只出现了一次，得 1 分。</li>
	<li>其余字符（<code>'l'</code>、<code>'o'</code>、<code>'d'</code>）均未出现在 <code>chars</code> 中，因此各得 0 分。</li>
</ul>

<p>因此，总分为 <code>2 + 1 + 1 = 4</code>。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= word.length &lt;= 100</code></li>
	<li><code>1 &lt;= chars.length == limits.length &lt;= 26</code></li>
	<li><code>1 &lt;= limits[i] &lt;= 100</code></li>
	<li><code>word</code> 和 <code>chars</code> 仅由小写英文字母组成。</li>
	<li><code>chars</code> 中的所有字符互不相同。</li>
</ul>

<!-- description:end -->

## 解法

<!-- solution:start -->

### 方法一：计数

<!-- thinking:start -->

> **思考**
>
> $\textit{word}$ 的长度不超过 $100$，逐个字符判断当前是第几次出现也可以完成。每个计分字符的贡献只取决于它在 $\textit{word}$ 中出现了多少次，以及对应的上限 $\textit{limits}[i]$。
>
> 先统计 $\textit{word}$ 中每个字母的出现次数。对 $\textit{chars}[i]$，前 $\textit{limits}[i]$ 次出现各得 $1$ 分，超出部分得 $0$ 分，因此该字符的得分就是出现次数与上限的较小值。
>
> 未出现在 $\textit{chars}$ 中的字母本来就是 $0$ 分，不必单独处理。把每个计分字符的得分加起来即可。

<!-- thinking:end -->

我们先统计 $\textit{word}$ 中每个字符的出现次数。然后遍历 $\textit{chars}$，对第 $i$ 个字符，把 $\min(\textit{limits}[i], \textit{cnt}[\textit{chars}[i]])$ 累加到答案中。

时间复杂度 $O(n+m)$，空间复杂度 $O(|\Sigma|)$。其中 $n$ 和 $m$ 分别是 $\textit{word}$ 与 $\textit{chars}$ 的长度，而 $|\Sigma|=26$ 是字母表大小。

<!-- tabs:start -->

#### Python3

```python
class Solution:
    def calculateScore(self, word: str, chars: str, limits: list[int]) -> int:
        cnt = Counter(word)
        return sum(min(lim, cnt[c]) for lim, c in zip(limits, chars))
```

#### Java

```java
class Solution {
    public int calculateScore(String word, String chars, int[] limits) {
        int[] cnt = new int[26];
        for (char c : word.toCharArray()) {
            cnt[c - 'a']++;
        }

        int total = 0;
        for (int i = 0; i < chars.length(); i++) {
            total += Math.min(limits[i], cnt[chars.charAt(i) - 'a']);
        }
        return total;
    }
}
```

#### C++

```cpp
class Solution {
public:
    int calculateScore(string word, string chars, vector<int>& limits) {
        array<int, 26> cnt{};
        for (char c : word) {
            ++cnt[c - 'a'];
        }

        int total = 0;
        for (auto [i, c] : views::enumerate(chars)) {
            total += min(limits[i], cnt[c - 'a']);
        }
        return total;
    }
};
```

#### Go

```go
func calculateScore(word string, chars string, limits []int) int {
	var cnt [26]int
	for i := 0; i < len(word); i++ {
		cnt[word[i]-'a']++
	}

	total := 0
	for i := 0; i < len(chars); i++ {
		total += min(limits[i], cnt[chars[i]-'a'])
	}
	return total
}
```

#### TypeScript

```ts
function calculateScore(word: string, chars: string, limits: number[]): number {
    const cnt = new Int32Array(26);
    for (let i = 0; i < word.length; i++) {
        cnt[word.charCodeAt(i) - 97]++;
    }

    let total = 0;
    for (let i = 0; i < chars.length; i++) {
        total += Math.min(limits[i], cnt[chars.charCodeAt(i) - 97]);
    }
    return total;
}
```

<!-- tabs:end -->

<!-- solution:end -->

<!-- problem:end -->
