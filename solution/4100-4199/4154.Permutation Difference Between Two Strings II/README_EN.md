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

### Solution 1

<!-- tabs:start -->

#### Python3

```python

```

#### Java

```java

```

#### C++

```cpp

```

#### Go

```go

```

<!-- tabs:end -->

<!-- solution:end -->

<!-- problem:end -->
