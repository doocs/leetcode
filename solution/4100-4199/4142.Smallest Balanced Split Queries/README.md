---
comments: true
difficulty: 困难
---

<!-- problem:start -->

# [4142. 最小平衡分割点](https://leetcode.cn/problems/smallest-balanced-split-queries)

[English Version](/solution/4100-4199/4142.Smallest%20Balanced%20Split%20Queries/README_EN.md)

## 题目描述

<!-- description:start -->

<p>给你一个长度为 <code>n</code> 且仅由小写英文字母组成的字符串 <code>s</code>，以及一个字符串数组 <code>queries</code>，其中 <code>queries[j] = "c<sub>j</sub>d<sub>j</sub>"</code> 是一个由两个字符组成的字符串，满足 <code>c<sub>j</sub> &lt;= d<sub>j</sub></code>。</p>

<p>对于一次查询 <code>queries[j]</code>，只统计落在区间 <code>c<sub>j</sub></code> 到 <code>d<sub>j</sub></code> <strong>之内（包含边界）</strong>的字母。<code>s</code> 中的其他所有字母都将被&nbsp;<strong>忽略&nbsp;</strong>。</p>

<p>如果一个下标&nbsp;<code>i</code>&nbsp;（<code>0 &lt;= i &lt; n - 1</code>）满足&nbsp;<code>s[0..i]</code> 中&nbsp;<strong>不同&nbsp;</strong>字母的数量&nbsp;<strong>等于</strong> <code>s[i + 1..n - 1]</code> 中&nbsp;<strong>不同&nbsp;</strong>字母的数量， 那么称它为该查询的 <strong>平衡分割点&nbsp;</strong>。</p>

<p>返回一个整数数组 <code>ans</code>，其中 <code>ans[j]</code> 是对应于 <code>queries[j]</code> 的&nbsp;<strong>最小&nbsp;</strong>平衡分割点下标，如果不存在，则为 -1。</p>

<p><strong>子串&nbsp;</strong>是字符串中连续且&nbsp;<strong>非空&nbsp;</strong>的字符序列。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "abcba", queries = ["ac","aa","bb","yz"]</span></p>

<p><strong>输出：</strong> <span class="example-io">[-1,0,1,0]</span></p>

<p><strong>解释：</strong></p>

<p>被忽略的字母用 <code>_</code> 表示。</p>

<table border="1" bordercolor="#ccc" cellpadding="5" cellspacing="0" style="border-collapse:collapse;">
	<thead>
		<tr>
			<th scope="col" style="text-align:center;">查询</th>
			<th scope="col" style="text-align:center;">下标 i</th>
			<th scope="col" style="text-align:center;">s[0..i]</th>
			<th scope="col" style="text-align:center;">左侧计数</th>
			<th scope="col" style="text-align:center;">s[i + 1..n - 1]</th>
			<th scope="col" style="text-align:center;">右侧计数</th>
			<th scope="col" style="text-align:center;">答案</th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td rowspan="4" style="text-align:center;">"ac"</td>
			<td style="text-align:center;">0</td>
			<td style="text-align:center;">"a"</td>
			<td style="text-align:center;">1</td>
			<td style="text-align:center;">"bcba"</td>
			<td style="text-align:center;">3</td>
			<td rowspan="4" style="text-align:center;">-1</td>
		</tr>
		<tr>
			<td style="text-align:center;">1</td>
			<td style="text-align:center;">"ab"</td>
			<td style="text-align:center;">2</td>
			<td style="text-align:center;">"cba"</td>
			<td style="text-align:center;">3</td>
		</tr>
		<tr>
			<td style="text-align:center;">2</td>
			<td style="text-align:center;">"abc"</td>
			<td style="text-align:center;">3</td>
			<td style="text-align:center;">"ba"</td>
			<td style="text-align:center;">2</td>
		</tr>
		<tr>
			<td style="text-align:center;">3</td>
			<td style="text-align:center;">"abcb"</td>
			<td style="text-align:center;">3</td>
			<td style="text-align:center;">"a"</td>
			<td style="text-align:center;">1</td>
		</tr>
		<tr>
			<td style="text-align:center;">"aa"</td>
			<td style="text-align:center;">0</td>
			<td style="text-align:center;">"a"</td>
			<td style="text-align:center;">1</td>
			<td style="text-align:center;">"___a"</td>
			<td style="text-align:center;">1</td>
			<td style="text-align:center;">0</td>
		</tr>
		<tr>
			<td style="text-align:center;">"bb"</td>
			<td style="text-align:center;">1</td>
			<td style="text-align:center;">"_b"</td>
			<td style="text-align:center;">1</td>
			<td style="text-align:center;">"_b_"</td>
			<td style="text-align:center;">1</td>
			<td style="text-align:center;">1</td>
		</tr>
		<tr>
			<td style="text-align:center;">"yz"</td>
			<td style="text-align:center;">0</td>
			<td style="text-align:center;">"_"</td>
			<td style="text-align:center;">0</td>
			<td style="text-align:center;">"____"</td>
			<td style="text-align:center;">0</td>
			<td style="text-align:center;">0</td>
		</tr>
	</tbody>
</table>
</div>

<p>因此，<code>ans = [-1, 0, 1, 0]</code>。</p>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "aabbc", queries = ["ac","ab","cc","dz"]</span></p>

<p><strong>输出：</strong> <span class="example-io">[2,1,-1,0]</span></p>

<p><strong>解释：</strong></p>

<table border="1" bordercolor="#ccc" cellpadding="5" cellspacing="0" style="border-collapse:collapse;">
	<thead>
		<tr>
			<th scope="col" style="text-align:center;">查询</th>
			<th scope="col" style="text-align:center;">下标 i</th>
			<th scope="col" style="text-align:center;">s[0..i]</th>
			<th scope="col" style="text-align:center;">左侧计数</th>
			<th scope="col" style="text-align:center;">s[i + 1..n - 1]</th>
			<th scope="col" style="text-align:center;">右侧计数</th>
			<th scope="col" style="text-align:center;">答案</th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td style="text-align:center;">"ac"</td>
			<td style="text-align:center;">2</td>
			<td style="text-align:center;">"aab"</td>
			<td style="text-align:center;">2</td>
			<td style="text-align:center;">"bc"</td>
			<td style="text-align:center;">2</td>
			<td style="text-align:center;">2</td>
		</tr>
		<tr>
			<td style="text-align:center;">"ab"</td>
			<td style="text-align:center;">1</td>
			<td style="text-align:center;">"aa"</td>
			<td style="text-align:center;">1</td>
			<td style="text-align:center;">"bb_"</td>
			<td style="text-align:center;">1</td>
			<td style="text-align:center;">1</td>
		</tr>
		<tr>
			<td rowspan="4" style="text-align:center;">"cc"</td>
			<td style="text-align:center;">0</td>
			<td style="text-align:center;">"_"</td>
			<td style="text-align:center;">0</td>
			<td style="text-align:center;">"___c"</td>
			<td style="text-align:center;">1</td>
			<td rowspan="4" style="text-align:center;">-1</td>
		</tr>
		<tr>
			<td style="text-align:center;">1</td>
			<td style="text-align:center;">"__"</td>
			<td style="text-align:center;">0</td>
			<td style="text-align:center;">"__c"</td>
			<td style="text-align:center;">1</td>
		</tr>
		<tr>
			<td style="text-align:center;">2</td>
			<td style="text-align:center;">"___"</td>
			<td style="text-align:center;">0</td>
			<td style="text-align:center;">"_c"</td>
			<td style="text-align:center;">1</td>
		</tr>
		<tr>
			<td style="text-align:center;">3</td>
			<td style="text-align:center;">"____"</td>
			<td style="text-align:center;">0</td>
			<td style="text-align:center;">"c"</td>
			<td style="text-align:center;">1</td>
		</tr>
		<tr>
			<td style="text-align:center;">"dz"</td>
			<td style="text-align:center;">0</td>
			<td style="text-align:center;">"_"</td>
			<td style="text-align:center;">0</td>
			<td style="text-align:center;">"____"</td>
			<td style="text-align:center;">0</td>
			<td style="text-align:center;">0</td>
		</tr>
	</tbody>
</table>

<p>因此，<code>ans = [2, 1, -1, 0]</code>。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "ab", queries = ["ab","aa","yz"]</span></p>

<p><strong>输出：</strong> <span class="example-io">[0,-1,0]</span></p>

<p><strong>解释：</strong></p>

<table border="1" bordercolor="#ccc" cellpadding="5" cellspacing="0" style="border-collapse:collapse;">
	<thead>
		<tr>
			<th scope="col" style="text-align:center;">查询</th>
			<th scope="col" style="text-align:center;">下标 i</th>
			<th scope="col" style="text-align:center;">s[0..i]</th>
			<th scope="col" style="text-align:center;">左侧计数</th>
			<th scope="col" style="text-align:center;">s[i + 1..n - 1]</th>
			<th scope="col" style="text-align:center;">右侧计数</th>
			<th scope="col" style="text-align:center;">答案</th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td style="text-align:center;">"ab"</td>
			<td style="text-align:center;">0</td>
			<td style="text-align:center;">"a"</td>
			<td style="text-align:center;">1</td>
			<td style="text-align:center;">"b"</td>
			<td style="text-align:center;">1</td>
			<td style="text-align:center;">0</td>
		</tr>
		<tr>
			<td style="text-align:center;">"aa"</td>
			<td style="text-align:center;">0</td>
			<td style="text-align:center;">"a"</td>
			<td style="text-align:center;">1</td>
			<td style="text-align:center;">"_"</td>
			<td style="text-align:center;">0</td>
			<td style="text-align:center;">-1</td>
		</tr>
		<tr>
			<td style="text-align:center;">"yz"</td>
			<td style="text-align:center;">0</td>
			<td style="text-align:center;">"_"</td>
			<td style="text-align:center;">0</td>
			<td style="text-align:center;">"_"</td>
			<td style="text-align:center;">0</td>
			<td style="text-align:center;">0</td>
		</tr>
	</tbody>
</table>

<p>因此，<code>ans = [0, -1, 0]</code>。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= n == s.length &lt;= 10<sup>5</sup></code></li>
	<li><code>s</code> 仅由小写英文字母组成。</li>
	<li><code>1 &lt;= queries.length &lt;= 10<sup>5</sup></code></li>
	<li><code>queries[j].length == 2</code></li>
	<li><code>queries[j]</code> 仅包含小写英文字母。</li>
	<li><code>queries[j][0] &lt;= queries[j][1]</code></li>
</ul>

<!-- description:end -->

## 解法

<!-- solution:start -->

### 方法一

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
