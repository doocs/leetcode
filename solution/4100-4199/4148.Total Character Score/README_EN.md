---
comments: true
difficulty: Easy
rating: 1305
source: Weekly Contest 533 Q1
---

<!-- problem:start -->

# [4148. Total Character Score](https://leetcode.com/problems/total-character-score)

[中文文档](/solution/4100-4199/4148.Total%20Character%20Score/README.md)

## Description

<!-- description:start -->

<p>You are given two strings <code>word</code> and <code>chars</code>, and an integer array <code>limits</code> of the same length as <code>chars</code>.</p>

<p>For each index <code>i</code>, the first <code>limits[i]</code> <strong>occurrences</strong> of <code>chars[i]</code> in <code>word</code> each earn 1 point.</p>

<p>Any further occurrences of <code>chars[i]</code> earn 0 points. Characters of <code>word</code> that are not in <code>chars</code> also earn 0 points.</p>

<p>Return the <strong>total score</strong> of <code>word</code>, which is the sum of the points earned by all its characters.</p>

<p>&nbsp;</p>
<p><strong class="example">Example 1:</strong></p>

<div class="example-block">
<p><strong>Input:</strong> <span class="example-io">word = &quot;aabbc&quot;, chars = &quot;abc&quot;, limits = [2,1,3]</span></p>

<p><strong>Output:</strong> <span class="example-io">4</span></p>

<p><strong>Explanation:</strong></p>

<ul>
	<li>Both occurrences of <code>&#39;a&#39;</code> earn 1 point each.</li>
	<li>The first occurrence of <code>&#39;b&#39;</code> earns 1 point, and the second earns 0 points.</li>
	<li>The only occurrence of <code>&#39;c&#39;</code> earns 1 point.</li>
</ul>

<p>Therefore, the total score is <code>2 + 1 + 1 = 4</code>.</p>
</div>

<p><strong class="example">Example 2:</strong></p>

<div class="example-block">
<p><strong>Input:</strong> <span class="example-io">word = &quot;aba&quot;, chars = &quot;abc&quot;, limits = [1,2,5]</span></p>

<p><strong>Output:</strong> <span class="example-io">2</span></p>

<p><strong>Explanation:</strong></p>

<ul>
	<li>The first occurrence of <code>&#39;a&#39;</code> earns 1 point, and the second earns 0 points.</li>
	<li>The only occurrence of <code>&#39;b&#39;</code> earns 1 point.</li>
	<li><code>&#39;c&#39;</code> does not appear in <code>word</code>, so it earns 0 points.</li>
</ul>

<p>Therefore, the total score is <code>1 + 1 + 0 = 2</code>.</p>
</div>

<p><strong class="example">Example 3:</strong></p>

<div class="example-block">
<p><strong>Input:</strong> <span class="example-io">word = &quot;leetcode&quot;, chars = &quot;etc&quot;, limits = [2,1,2]</span></p>

<p><strong>Output:</strong> <span class="example-io">4</span></p>

<p><strong>Explanation:</strong></p>

<ul>
	<li>The first 2 occurrences of <code>&#39;e&#39;</code> earn 1 point each, and the third earns 0 points.</li>
	<li>The only occurrence of <code>&#39;t&#39;</code> earns 1 point.</li>
	<li>The only occurrence of <code>&#39;c&#39;</code> earns 1 point.</li>
	<li>The remaining characters (<code>&#39;l&#39;</code>, <code>&#39;o&#39;</code>, <code>&#39;d&#39;</code>) are not in <code>chars</code>, so they earn 0 points.</li>
</ul>

<p>Therefore, the total score is <code>2 + 1 + 1 = 4</code>.</p>
</div>

<p>&nbsp;</p>
<p><strong>Constraints:</strong></p>

<ul>
	<li><code>1 &lt;= word.length &lt;= 100</code></li>
	<li><code>1 &lt;= chars.length == limits.length &lt;= 26</code></li>
	<li><code>1 &lt;= limits[i] &lt;= 100</code></li>
	<li><code>word</code> and <code>chars</code> consist of lowercase English letters.</li>
	<li>All characters in <code>chars</code> are unique.</li>
</ul>

<!-- description:end -->

## Solutions

<!-- solution:start -->

### Solution 1: Counting

<!-- thinking:start -->

> **Thinking**
>
> The length of $\textit{word}$ is at most $100$, so scanning each character and tracking its occurrence index is already enough. The contribution of a scored character depends only on how many times it appears in $\textit{word}$ and on its cap $\textit{limits}[i]$.
>
> Count the letters of $\textit{word}$ first. For $\textit{chars}[i]$, the first $\textit{limits}[i]$ occurrences each earn $1$ point and later occurrences earn $0$, so the score of that character is the minimum of its frequency and the cap.
>
> Letters that do not appear in $\textit{chars}$ already contribute $0$ and need no extra handling. Adding the scores of the scored characters gives the answer.

<!-- thinking:end -->

We first count the occurrences of every character in $\textit{word}$. Then we iterate over $\textit{chars}$ and add $\min(\textit{limits}[i], \textit{cnt}[\textit{chars}[i]])$ to the answer for the $i$-th character.

The time complexity is $O(n+m)$, and the space complexity is $O(|\Sigma|)$. Here $n$ and $m$ are the lengths of $\textit{word}$ and $\textit{chars}$, and $|\Sigma|=26$ is the alphabet size.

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
