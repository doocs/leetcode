---
comments: true
difficulty: 中等
---

<!-- problem:start -->

# [4154. 两个字符串的排列差 II](https://leetcode.cn/problems/permutation-difference-between-two-strings-ii)

[English Version](/solution/4100-4199/4154.Permutation%20Difference%20Between%20Two%20Strings%20II/README_EN.md)

## 题目描述

<!-- description:start -->

<p>给你两个长度<strong>相同</strong>的字符串 <code>s</code> 和 <code>t</code>，仅由小写英文字母组成，其中 <code>t</code> 是 <code>s</code> 的一个 <strong>字母异位词</strong>。</p>

<p>如果 <code>s</code> 的每个下标 <code>i</code> 都与 <code>t</code> 中 <strong>恰好一个</strong> 下标 <code>j</code> 配对，满足 <code>s[i] == t[j]</code>，且 <code>t</code> 的每个下标都 <strong>恰好使用一次</strong>，则称该配对是 <strong>有效的</strong>。</p>

<p>一个配对的<strong>排列差</strong>是所有配对 <code>(i, j)</code> 的 <code>|i - j|</code> 之和，其中 <code>|i - j|</code> 表示 <code>i</code> 和 <code>j</code> 的 <strong>绝对</strong> 差。</p>

<p>返回所有有效配对中 <strong>最小</strong> 的 <strong>排列差</strong>。</p>

<p>如果字符串 <code>t</code> 可以由字符串 <code>s</code> 重新排列字符得到，且每个原始字符都 <strong>恰好使用一次</strong>，则称 <code>t</code> 是 <code>s</code> 的 <strong>字母异位词</strong>。</p>

<p>&nbsp;</p>
<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "abc", t = "bac"</span></p>

<p><strong>输出：</strong> <span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<p>每个字符恰好出现一次，因此只有一种配对方式：</p>

<table border="1" bordercolor="#ccc" cellpadding="5" cellspacing="0" style="border-collapse:collapse;">
	<thead>
		<tr>
			<th scope="col" style="text-align:center;">字符</th>
			<th scope="col" style="text-align:center;">在 s 中的下标</th>
			<th scope="col" style="text-align:center;">在 t 中的下标</th>
			<th scope="col" style="text-align:center;">选择的配对</th>
			<th scope="col" style="text-align:center;">代价</th>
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

<p>排列差为 <code>1 + 1 + 0 = 2</code>。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "aab", t = "aba"</span></p>

<p><strong>输出：</strong> <span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<p>字符 <code>&#39;a&#39;</code> 出现两次，因此它的两次出现有两种配对方式。最优配对如下：</p>

<table border="1" bordercolor="#ccc" cellpadding="5" cellspacing="0" style="border-collapse:collapse;">
	<thead>
		<tr>
			<th scope="col" style="text-align:center;">字符</th>
			<th scope="col" style="text-align:center;">在 s 中的下标</th>
			<th scope="col" style="text-align:center;">在 t 中的下标</th>
			<th scope="col" style="text-align:center;">选择的配对</th>
			<th scope="col" style="text-align:center;">代价</th>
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

<p>最小排列差为 <code>1 + 1 = 2</code>。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "abba", t = "baab"</span></p>

<p><strong>输出：</strong> <span class="example-io">4</span></p>

<p><strong>解释：</strong></p>

<p>两个字符都各出现两次，因此每个字符都有两种配对方式。最优配对如下：</p>

<table border="1" bordercolor="#ccc" cellpadding="5" cellspacing="0" style="border-collapse:collapse;">
	<thead>
		<tr>
			<th scope="col" style="text-align:center;">字符</th>
			<th scope="col" style="text-align:center;">在 s 中的下标</th>
			<th scope="col" style="text-align:center;">在 t 中的下标</th>
			<th scope="col" style="text-align:center;">选择的配对</th>
			<th scope="col" style="text-align:center;">代价</th>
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

<p>最小排列差为 <code>2 + 2 = 4</code>。</p>
</div>

<p>&nbsp;</p>
<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length == t.length &lt;= 5 * 10<sup>5</sup></code></li>
	<li><code>s</code> 和 <code>t</code> 仅由小写英文字母组成。</li>
	<li><code>t</code> 是 <code>s</code> 的字母异位词。</li>
</ul>

<!-- description:end -->

## 解法

<!-- solution:start -->

### 方法一：贪心

<!-- thinking:start -->

> **思考**
>
> $n$ 达到 $5\times 10^5$，枚举每个字符的全部配对会超时。有效配对要求相同字符一一对应，不同字符之间互不影响。
>
> 对同一个字符，把它在 $s$ 与 $t$ 中的下标分别按从小到大排好。按这个顺序配对时，代价是各对下标绝对差之和。若把交叉的两对改成顺序配对，总代价不会变大，因此按出现顺序配对就是最优的。
>
> 先从左到右收集 $t$ 中每个字符的下标，这些下标已经递增。再从左到右扫描 $s$，每次取出该字符下一个尚未使用的下标，把绝对差累加进答案。

<!-- thinking:end -->

我们先遍历 $t$，把每个字符出现的下标按顺序记录下来。再遍历 $s$，对位置 $i$ 上的字符，取出该字符下一个尚未使用的下标 $j$，把 $|i-j|$ 累加到答案中。每个字符的下标都按出现顺序配对，得到的就是最小排列差。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是字符串的长度。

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
