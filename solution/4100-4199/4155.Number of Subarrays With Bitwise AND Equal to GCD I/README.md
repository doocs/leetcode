---
comments: true
difficulty: 中等
---

<!-- problem:start -->

# [4155. 按位与等于 GCD 的子数组数目 I](https://leetcode.cn/problems/number-of-subarrays-with-bitwise-and-equal-to-gcd-i)

[English Version](/solution/4100-4199/4155.Number%20of%20Subarrays%20With%20Bitwise%20AND%20Equal%20to%20GCD%20I/README_EN.md)

## 题目描述

<!-- description:start -->

<p>给你一个整数数组 <code>nums</code>。</p>

<p>返回 <code>nums</code> 的 <strong>子数组</strong> <code>a</code> 的数目，其中 <code>a</code> 中所有元素的 <strong>按位与</strong><strong>等于</strong> <code>gcd(a)</code>。</p>

<p><strong>子数组</strong> 是数组中一段连续的<strong>非空</strong>元素序列。若两个子数组的起始下标或结束下标不同，则它们 <strong>不同</strong>。</p>

<p><code>gcd(a)</code> 表示数组 <code>a</code> 中所有元素的 <strong>最大公约数</strong>。</p>
<p>&nbsp;</p>
<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [2,6,3]</span></p>

<p><strong>输出：</strong> <span class="example-io">4</span></p>

<p><strong>解释：</strong></p>

<p>以下子数组的按位与与最大公约数相等：</p>

<table border="1" bordercolor="#ccc" cellpadding="5" cellspacing="0" style="border-collapse:collapse">
	<thead>
		<tr>
			<th style="text-align:center;">子数组</th>
			<th style="text-align:center;">按位与</th>
			<th style="text-align:center;">最大公约数</th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td style="text-align:center;">[2]</td>
			<td style="text-align:center;">2</td>
			<td style="text-align:center;">2</td>
		</tr>
		<tr>
			<td style="text-align:center;">[6]</td>
			<td style="text-align:center;">6</td>
			<td style="text-align:center;">6</td>
		</tr>
		<tr>
			<td style="text-align:center;">[3]</td>
			<td style="text-align:center;">3</td>
			<td style="text-align:center;">3</td>
		</tr>
		<tr>
			<td style="text-align:center;">[2, 6]</td>
			<td style="text-align:center;">2</td>
			<td style="text-align:center;">2</td>
		</tr>
	</tbody>
</table>

<p>因此，答案是 4。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,3,7]</span></p>

<p><strong>输出：</strong> <span class="example-io">5</span></p>

<p><strong>解释：</strong></p>

<p>以下子数组的按位与与最大公约数相等：</p>

<table border="1" bordercolor="#ccc" cellpadding="5" cellspacing="0" style="border-collapse:collapse">
	<thead>
		<tr>
			<th style="text-align:center;">子数组</th>
			<th style="text-align:center;">按位与</th>
			<th style="text-align:center;">最大公约数</th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td style="text-align:center;">[1]</td>
			<td style="text-align:center;">1</td>
			<td style="text-align:center;">1</td>
		</tr>
		<tr>
			<td style="text-align:center;">[3]</td>
			<td style="text-align:center;">3</td>
			<td style="text-align:center;">3</td>
		</tr>
		<tr>
			<td style="text-align:center;">[7]</td>
			<td style="text-align:center;">7</td>
			<td style="text-align:center;">7</td>
		</tr>
		<tr>
			<td style="text-align:center;">[1, 3]</td>
			<td style="text-align:center;">1</td>
			<td style="text-align:center;">1</td>
		</tr>
		<tr>
			<td style="text-align:center;">[1, 3, 7]</td>
			<td style="text-align:center;">1</td>
			<td style="text-align:center;">1</td>
		</tr>
	</tbody>
</table>

<p>因此，答案是 5。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [4,4,4]</span></p>

<p><strong>输出：</strong> <span class="example-io">6</span></p>

<p><strong>解释：</strong></p>

<p>由于所有元素都相等，每个子数组的按位与和最大公约数都为 4。因此，答案是 6。</p>
</div>

<p>&nbsp;</p>
<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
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
