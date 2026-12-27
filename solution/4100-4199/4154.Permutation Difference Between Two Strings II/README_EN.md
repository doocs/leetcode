---
comments: true
difficulty: Medium
---

<!-- problem:start -->

# [4154. Permutation Difference Between Two Strings II](https://leetcode.com/problems/permutation-difference-between-two-strings-ii)

[中文文档](/solution/4100-4199/4154.Permutation%20Difference%20Between%20Two%20Strings%20II/README.md)

## Description

<!-- description:start -->

<p>You are given two strings <code>s</code> and <code>t</code> of the <strong>same</strong> length, consisting of lowercase English letters, where <code>t</code> is an <strong><span data-keyword="anagram">anagram</span></strong> of <code>s</code>.</p>

<p>A pairing is <strong>valid</strong> if every index <code>i</code> of <code>s</code> is paired with <strong>exactly one</strong> index <code>j</code> of <code>t</code> such that <code>s[i] == t[j]</code>, and every index of <code>t</code> is used <strong>exactly once</strong>.</p>

<p>The <strong>permutation difference</strong> of a pairing is the sum of <code>|i - j|</code> over all pairs <code>(i, j)</code>, where <code>|i - j|</code> denotes the <strong>absolute</strong> difference between <code>i</code> and <code>j</code>.</p>

<p>Return the <strong>minimum</strong> possible <strong>permutation difference</strong> among all valid pairings.</p>

<p>&nbsp;</p>
<p><strong class="example">Example 1:</strong></p>

<div class="example-block">
<p><strong>Input:</strong> <span class="example-io">s = &quot;abc&quot;, t = &quot;bac&quot;</span></p>

<p><strong>Output:</strong> <span class="example-io">2</span></p>

<p><strong>Explanation:</strong></p>

<p>Every character occurs exactly once, so only one pairing is possible:</p>

<table border="1" bordercolor="#ccc" cellpadding="5" cellspacing="0" style="border-collapse:collapse;">
	<thead>
		<tr>
			<th scope="col" style="text-align:center;">Character</th>
			<th scope="col" style="text-align:center;">Indices in s</th>
			<th scope="col" style="text-align:center;">Indices in t</th>
			<th scope="col" style="text-align:center;">Pairs Chosen</th>
			<th scope="col" style="text-align:center;">Cost</th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td style="text-align:center;">&#39;a&#39;</td>
			<td style="text-align:center;">0</td>
			<td style="text-align:center;">1</td>
			<td style="text-align:center;">(0, 1)</td>
			<td style="text-align:center;">|0 - 1| = 1</td>
		</tr>
		<tr>
			<td style="text-align:center;">&#39;b&#39;</td>
			<td style="text-align:center;">1</td>
			<td style="text-align:center;">0</td>
			<td style="text-align:center;">(1, 0)</td>
			<td style="text-align:center;">|1 - 0| = 1</td>
		</tr>
		<tr>
			<td style="text-align:center;">&#39;c&#39;</td>
			<td style="text-align:center;">2</td>
			<td style="text-align:center;">2</td>
			<td style="text-align:center;">(2, 2)</td>
			<td style="text-align:center;">|2 - 2| = 0</td>
		</tr>
	</tbody>
</table>

<p>The permutation difference is <code>1 + 1 + 0 = 2</code>.</p>
</div>

<p><strong class="example">Example 2:</strong></p>

<div class="example-block">
<p><strong>Input:</strong> <span class="example-io">s = &quot;aab&quot;, t = &quot;aba&quot;</span></p>

<p><strong>Output:</strong> <span class="example-io">2</span></p>

<p><strong>Explanation:</strong></p>

<p>The character <code>&#39;a&#39;</code> occurs twice, so its two occurrences can be paired in two ways. The optimal one is shown below:</p>

<table border="1" bordercolor="#ccc" cellpadding="5" cellspacing="0" style="border-collapse:collapse;">
	<thead>
		<tr>
			<th scope="col" style="text-align:center;">Character</th>
			<th scope="col" style="text-align:center;">Indices in s</th>
			<th scope="col" style="text-align:center;">Indices in t</th>
			<th scope="col" style="text-align:center;">Pairs Chosen</th>
			<th scope="col" style="text-align:center;">Cost</th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td style="text-align:center;">&#39;a&#39;</td>
			<td style="text-align:center;">0, 1</td>
			<td style="text-align:center;">0, 2</td>
			<td style="text-align:center;">(0, 0), (1, 2)</td>
			<td style="text-align:center;">|0 - 0| + |1 - 2| = 1</td>
		</tr>
		<tr>
			<td style="text-align:center;">&#39;b&#39;</td>
			<td style="text-align:center;">2</td>
			<td style="text-align:center;">1</td>
			<td style="text-align:center;">(2, 1)</td>
			<td style="text-align:center;">|2 - 1| = 1</td>
		</tr>
	</tbody>
</table>

<p>The minimum permutation difference is <code>1 + 1 = 2</code>.</p>
</div>

<p><strong class="example">Example 3:</strong></p>

<div class="example-block">
<p><strong>Input:</strong> <span class="example-io">s = &quot;abba&quot;, t = &quot;baab&quot;</span></p>

<p><strong>Output:</strong> <span class="example-io">4</span></p>

<p><strong>Explanation:</strong></p>

<p>Both characters occur twice, so each can be paired in two ways. The optimal one is shown below:</p>

<table border="1" bordercolor="#ccc" cellpadding="5" cellspacing="0" style="border-collapse:collapse;">
	<thead>
		<tr>
			<th scope="col" style="text-align:center;">Character</th>
			<th scope="col" style="text-align:center;">Indices in s</th>
			<th scope="col" style="text-align:center;">Indices in t</th>
			<th scope="col" style="text-align:center;">Pairs Chosen</th>
			<th scope="col" style="text-align:center;">Cost</th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td style="text-align:center;">&#39;a&#39;</td>
			<td style="text-align:center;">0, 3</td>
			<td style="text-align:center;">1, 2</td>
			<td style="text-align:center;">(0, 1), (3, 2)</td>
			<td style="text-align:center;">|0 - 1| + |3 - 2| = 2</td>
		</tr>
		<tr>
			<td style="text-align:center;">&#39;b&#39;</td>
			<td style="text-align:center;">1, 2</td>
			<td style="text-align:center;">0, 3</td>
			<td style="text-align:center;">(1, 0), (2, 3)</td>
			<td style="text-align:center;">|1 - 0| + |2 - 3| = 2</td>
		</tr>
	</tbody>
</table>

<p>The minimum permutation difference is <code>2 + 2 = 4</code>.</p>
</div>

<p>&nbsp;</p>
<p><strong>Constraints:</strong></p>

<ul>
	<li><code>1 &lt;= s.length == t.length &lt;= 5 * 10<sup>5</sup></code></li>
	<li><code>s</code> and <code>t</code> consist of lowercase English letters.</li>
	<li><code>t</code> is an anagram of <code>s</code>.</li>
</ul>

<!-- description:end -->

## Solutions

<!-- solution:start -->

### Solution 1: Greedy

<!-- thinking:start -->

> **Thinking**
>
> $n$ reaches $5\times 10^5$, so enumerating every pairing of each character is too slow. A valid pairing matches equal characters one-to-one, and different characters do not affect one another.
>
> For one character, sort its indices in $s$ and in $t$ separately. Pairing them in that order costs the sum of absolute index differences. Uncrossing any two pairs does not increase the total cost, so pairing by occurrence order is optimal.
>
> Collect the indices of each character in $t$ from left to right; those lists are already increasing. Then scan $s$ from left to right, take the next unused index of the same character, and add the absolute difference to the answer.

<!-- thinking:end -->

We first scan $t$ and record the indices of every character in order. Then we scan $s$. For the character at index $i$, we take the next unused index $j$ of that character and add $|i-j|$ to the answer. Pairing every character by occurrence order yields the minimum permutation difference.

The time complexity is $O(n)$, and the space complexity is $O(n)$. Here $n$ is the length of the strings.

<!-- tabs:start -->

#### Python3

```python
class Solution:
    def findPermutationDifference(self, s: str, t: str) -> int:
        pos = defaultdict(deque)
        for i, c in enumerate(t):
            pos[c].append(i)
        ans = 0
        for i, c in enumerate(s):
            j = pos[c].popleft()
            ans += abs(i - j)
        return ans
```

#### Java

```java
class Solution {
    public long findPermutationDifference(String s, String t) {
        var pos = new ArrayDeque[26];
        Arrays.setAll(pos, k -> new ArrayDeque<>());
        for (int i = 0; i < t.length(); i++) {
            pos[t.charAt(i) - 'a'].offer(i);
        }
        long ans = 0;
        for (int i = 0; i < s.length(); i++) {
            int j = (int) pos[s.charAt(i) - 'a'].poll();
            ans += Math.abs(i - j);
        }
        return ans;
    }
}
```

#### C++

```cpp
class Solution {
public:
    long long findPermutationDifference(string s, string t) {
        queue<int> pos[26];
        for (int i = 0; i < t.size(); i++) {
            pos[t[i] - 'a'].push(i);
        }
        long long ans = 0;
        for (int i = 0; i < s.size(); i++) {
            auto& q = pos[s[i] - 'a'];
            ans += abs(i - q.front());
            q.pop();
        }
        return ans;
    }
};
```

#### Go

```go
func findPermutationDifference(s string, t string) int64 {
	var pos [26][]int
	for i, c := range t {
		pos[c-'a'] = append(pos[c-'a'], i)
	}
	var idx [26]int
	var ans int64
	for i, c := range s {
		k := c - 'a'
		j := pos[k][idx[k]]
		idx[k]++
		ans += int64(abs(i - j))
	}
	return ans
}

func abs(x int) int {
	if x < 0 {
		return -x
	}
	return x
}
```

#### TypeScript

```ts
function findPermutationDifference(s: string, t: string): number {
    const pos = Array.from({ length: 26 }, () => [] as number[]);
    for (const [i, c] of [...t].entries()) {
        pos[c.charCodeAt(0) - 97].push(i);
    }
    const idx = Array(26).fill(0);
    let ans = 0;
    for (const [i, c] of [...s].entries()) {
        const k = c.charCodeAt(0) - 97;
        const j = pos[k][idx[k]++];
        ans += Math.abs(i - j);
    }
    return ans;
}
```

<!-- tabs:end -->

<!-- solution:end -->

<!-- problem:end -->
