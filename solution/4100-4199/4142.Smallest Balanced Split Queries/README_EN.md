---
comments: true
difficulty: Hard
---

<!-- problem:start -->

# [4142. Smallest Balanced Split Queries](https://leetcode.com/problems/smallest-balanced-split-queries)

[中文文档](/solution/4100-4199/4142.Smallest%20Balanced%20Split%20Queries/README.md)

## Description

<!-- description:start -->

<p>You are given a string <code>s</code> of length <code>n</code> consisting of lowercase English letters, and an array of strings <code>queries</code>, where <code>queries[j] = &quot;c<sub>j</sub>d<sub>j</sub>&quot;</code> is a string of two characters with <code>c<sub>j</sub> &lt;= d<sub>j</sub></code>.</p>

<p>For a query <code>queries[j]</code>, only letters that fall in the range from <code>c<sub>j</sub></code> to <code>d<sub>j</sub></code> <strong>inclusive</strong> are counted. Every other letter of <code>s</code> is <strong>ignored</strong>.</p>

<p>An index <code>i</code>, where <code>0 &lt;= i &lt; n - 1</code>, is a <strong>balanced split</strong> for that query if the number of <strong>distinct</strong> letters in the <span data-keyword="substring-nonempty">substring</span> <code>s[0..i]</code> <strong>equals</strong> the number of <strong>distinct</strong> letters in the substring <code>s[i + 1..n - 1]</code>.</p>

<p>Return an integer array <code>ans</code>, where <code>ans[j]</code> is the <strong>smallest</strong> balanced split for <code>queries[j]</code>, or -1 if none exists.</p>

<p>&nbsp;</p>
<p><strong class="example">Example 1:</strong></p>

<div class="example-block">
<p><strong>Input:</strong> <span class="example-io">s = &quot;abcba&quot;, queries = [&quot;ac&quot;,&quot;aa&quot;,&quot;bb&quot;,&quot;yz&quot;]</span></p>

<p><strong>Output:</strong> <span class="example-io">[-1,0,1,0]</span></p>

<p><strong>Explanation:</strong></p>

<p>Ignored letters are shown as <code>_</code>.</p>

<table border="1" bordercolor="#ccc" cellpadding="5" cellspacing="0" style="border-collapse:collapse;">
	<thead>
		<tr>
			<th scope="col" style="text-align:center;">Query</th>
			<th scope="col" style="text-align:center;">i</th>
			<th scope="col" style="text-align:center;">s[0..i]</th>
			<th scope="col" style="text-align:center;">Left count</th>
			<th scope="col" style="text-align:center;">s[i + 1..n - 1]</th>
			<th scope="col" style="text-align:center;">Right count</th>
			<th scope="col" style="text-align:center;">Answer</th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td rowspan="4" style="text-align:center;">&quot;ac&quot;</td>
			<td style="text-align:center;">0</td>
			<td style="text-align:center;">&quot;a&quot;</td>
			<td style="text-align:center;">1</td>
			<td style="text-align:center;">&quot;bcba&quot;</td>
			<td style="text-align:center;">3</td>
			<td rowspan="4" style="text-align:center;">-1</td>
		</tr>
		<tr>
			<td style="text-align:center;">1</td>
			<td style="text-align:center;">&quot;ab&quot;</td>
			<td style="text-align:center;">2</td>
			<td style="text-align:center;">&quot;cba&quot;</td>
			<td style="text-align:center;">3</td>
		</tr>
		<tr>
			<td style="text-align:center;">2</td>
			<td style="text-align:center;">&quot;abc&quot;</td>
			<td style="text-align:center;">3</td>
			<td style="text-align:center;">&quot;ba&quot;</td>
			<td style="text-align:center;">2</td>
		</tr>
		<tr>
			<td style="text-align:center;">3</td>
			<td style="text-align:center;">&quot;abcb&quot;</td>
			<td style="text-align:center;">3</td>
			<td style="text-align:center;">&quot;a&quot;</td>
			<td style="text-align:center;">1</td>
		</tr>
		<tr>
			<td style="text-align:center;">&quot;aa&quot;</td>
			<td style="text-align:center;">0</td>
			<td style="text-align:center;">&quot;a&quot;</td>
			<td style="text-align:center;">1</td>
			<td style="text-align:center;">&quot;___a&quot;</td>
			<td style="text-align:center;">1</td>
			<td style="text-align:center;">0</td>
		</tr>
		<tr>
			<td style="text-align:center;">&quot;bb&quot;</td>
			<td style="text-align:center;">1</td>
			<td style="text-align:center;">&quot;_b&quot;</td>
			<td style="text-align:center;">1</td>
			<td style="text-align:center;">&quot;_b_&quot;</td>
			<td style="text-align:center;">1</td>
			<td style="text-align:center;">1</td>
		</tr>
		<tr>
			<td style="text-align:center;">&quot;yz&quot;</td>
			<td style="text-align:center;">0</td>
			<td style="text-align:center;">&quot;_&quot;</td>
			<td style="text-align:center;">0</td>
			<td style="text-align:center;">&quot;____&quot;</td>
			<td style="text-align:center;">0</td>
			<td style="text-align:center;">0</td>
		</tr>
	</tbody>
</table>
</div>

<p>Thus, <code>ans = [-1, 0, 1, 0]</code>.</p>

<p><strong class="example">Example 2:</strong></p>

<div class="example-block">
<p><strong>Input:</strong> <span class="example-io">s = &quot;aabbc&quot;, queries = [&quot;ac&quot;,&quot;ab&quot;,&quot;cc&quot;,&quot;dz&quot;]</span></p>

<p><strong>Output:</strong> <span class="example-io">[2,1,-1,0]</span></p>

<p><strong>Explanation:</strong></p>

<table border="1" bordercolor="#ccc" cellpadding="5" cellspacing="0" style="border-collapse:collapse;">
	<thead>
		<tr>
			<th scope="col" style="text-align:center;">Query</th>
			<th scope="col" style="text-align:center;">i</th>
			<th scope="col" style="text-align:center;">s[0..i]</th>
			<th scope="col" style="text-align:center;">Left count</th>
			<th scope="col" style="text-align:center;">s[i + 1..n - 1]</th>
			<th scope="col" style="text-align:center;">Right count</th>
			<th scope="col" style="text-align:center;">Answer</th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td style="text-align:center;">&quot;ac&quot;</td>
			<td style="text-align:center;">2</td>
			<td style="text-align:center;">&quot;aab&quot;</td>
			<td style="text-align:center;">2</td>
			<td style="text-align:center;">&quot;bc&quot;</td>
			<td style="text-align:center;">2</td>
			<td style="text-align:center;">2</td>
		</tr>
		<tr>
			<td style="text-align:center;">&quot;ab&quot;</td>
			<td style="text-align:center;">1</td>
			<td style="text-align:center;">&quot;aa&quot;</td>
			<td style="text-align:center;">1</td>
			<td style="text-align:center;">&quot;bb_&quot;</td>
			<td style="text-align:center;">1</td>
			<td style="text-align:center;">1</td>
		</tr>
		<tr>
			<td rowspan="4" style="text-align:center;">&quot;cc&quot;</td>
			<td style="text-align:center;">0</td>
			<td style="text-align:center;">&quot;_&quot;</td>
			<td style="text-align:center;">0</td>
			<td style="text-align:center;">&quot;___c&quot;</td>
			<td style="text-align:center;">1</td>
			<td rowspan="4" style="text-align:center;">-1</td>
		</tr>
		<tr>
			<td style="text-align:center;">1</td>
			<td style="text-align:center;">&quot;__&quot;</td>
			<td style="text-align:center;">0</td>
			<td style="text-align:center;">&quot;__c&quot;</td>
			<td style="text-align:center;">1</td>
		</tr>
		<tr>
			<td style="text-align:center;">2</td>
			<td style="text-align:center;">&quot;___&quot;</td>
			<td style="text-align:center;">0</td>
			<td style="text-align:center;">&quot;_c&quot;</td>
			<td style="text-align:center;">1</td>
		</tr>
		<tr>
			<td style="text-align:center;">3</td>
			<td style="text-align:center;">&quot;____&quot;</td>
			<td style="text-align:center;">0</td>
			<td style="text-align:center;">&quot;c&quot;</td>
			<td style="text-align:center;">1</td>
		</tr>
		<tr>
			<td style="text-align:center;">&quot;dz&quot;</td>
			<td style="text-align:center;">0</td>
			<td style="text-align:center;">&quot;_&quot;</td>
			<td style="text-align:center;">0</td>
			<td style="text-align:center;">&quot;____&quot;</td>
			<td style="text-align:center;">0</td>
			<td style="text-align:center;">0</td>
		</tr>
	</tbody>
</table>

<p>Thus, <code>ans = [2, 1, -1, 0]</code>.</p>
</div>

<p><strong class="example">Example 3:</strong></p>

<div class="example-block">
<p><strong>Input:</strong> <span class="example-io">s = &quot;ab&quot;, queries = [&quot;ab&quot;,&quot;aa&quot;,&quot;yz&quot;]</span></p>

<p><strong>Output:</strong> <span class="example-io">[0,-1,0]</span></p>

<p><strong>Explanation:</strong></p>

<table border="1" bordercolor="#ccc" cellpadding="5" cellspacing="0" style="border-collapse:collapse;">
	<thead>
		<tr>
			<th scope="col" style="text-align:center;">Query</th>
			<th scope="col" style="text-align:center;">i</th>
			<th scope="col" style="text-align:center;">s[0..i]</th>
			<th scope="col" style="text-align:center;">Left count</th>
			<th scope="col" style="text-align:center;">s[i + 1..n - 1]</th>
			<th scope="col" style="text-align:center;">Right count</th>
			<th scope="col" style="text-align:center;">Answer</th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td style="text-align:center;">&quot;ab&quot;</td>
			<td style="text-align:center;">0</td>
			<td style="text-align:center;">&quot;a&quot;</td>
			<td style="text-align:center;">1</td>
			<td style="text-align:center;">&quot;b&quot;</td>
			<td style="text-align:center;">1</td>
			<td style="text-align:center;">0</td>
		</tr>
		<tr>
			<td style="text-align:center;">&quot;aa&quot;</td>
			<td style="text-align:center;">0</td>
			<td style="text-align:center;">&quot;a&quot;</td>
			<td style="text-align:center;">1</td>
			<td style="text-align:center;">&quot;_&quot;</td>
			<td style="text-align:center;">0</td>
			<td style="text-align:center;">-1</td>
		</tr>
		<tr>
			<td style="text-align:center;">&quot;yz&quot;</td>
			<td style="text-align:center;">0</td>
			<td style="text-align:center;">&quot;_&quot;</td>
			<td style="text-align:center;">0</td>
			<td style="text-align:center;">&quot;_&quot;</td>
			<td style="text-align:center;">0</td>
			<td style="text-align:center;">0</td>
		</tr>
	</tbody>
</table>

<p>Thus, <code>ans = [0, -1, 0]</code>.</p>
</div>

<p>&nbsp;</p>
<p><strong>Constraints:</strong></p>

<ul>
	<li><code>2 &lt;= n == s.length &lt;= 10<sup>5</sup></code></li>
	<li><code>s</code> consists of lowercase English letters.</li>
	<li><code>1 &lt;= queries.length &lt;= 10<sup>5</sup></code></li>
	<li><code>queries[j].length == 2</code></li>
	<li><code>queries[j]</code> consists of lowercase English letters.</li>
	<li><code>queries[j][0] &lt;= queries[j][1]</code></li>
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
