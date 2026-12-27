---
comments: true
difficulty: Medium
---

<!-- problem:start -->

# [4155. Number of Subarrays With Bitwise AND Equal to GCD I](https://leetcode.com/problems/number-of-subarrays-with-bitwise-and-equal-to-gcd-i)

[中文文档](/solution/4100-4199/4155.Number%20of%20Subarrays%20With%20Bitwise%20AND%20Equal%20to%20GCD%20I/README.md)

## Description

<!-- description:start -->

<p>You are given an integer array <code>nums</code>.</p>

<p>Return the number of <strong><span data-keyword="subarray-nonempty">subarrays</span></strong> <code>a</code> of <code>nums</code> in which the <strong>bitwise AND</strong> of all elements in <code>a</code> <strong>equals</strong> <span data-keyword="gcd-array"><code>gcd(a)</code></span>.</p>

<p>Two subarrays are <strong>different</strong> if they start or end at different indices.</p>

<p>&nbsp;</p>
<p><strong class="example">Example 1:</strong></p>

<div class="example-block">
<p><strong>Input:</strong> <span class="example-io">nums = [2,6,3]</span></p>

<p><strong>Output:</strong> <span class="example-io">4</span></p>

<p><strong>Explanation:</strong></p>

<p>The following subarrays have equal bitwise AND and GCD:</p>

<table border="1" bordercolor="#ccc" cellpadding="5" cellspacing="0" style="border-collapse:collapse">
	<thead>
		<tr>
			<th style="text-align:center;">Subarray</th>
			<th style="text-align:center;">Bitwise AND</th>
			<th style="text-align:center;">GCD</th>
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

<p>Therefore, the answer is 4.</p>
</div>

<p><strong class="example">Example 2:</strong></p>

<div class="example-block">
<p><strong>Input:</strong> <span class="example-io">nums = [1,3,7]</span></p>

<p><strong>Output:</strong> <span class="example-io">5</span></p>

<p><strong>Explanation:</strong></p>

<p>The following subarrays have equal bitwise AND and GCD:</p>

<table border="1" bordercolor="#ccc" cellpadding="5" cellspacing="0" style="border-collapse:collapse">
	<thead>
		<tr>
			<th style="text-align:center;">Subarray</th>
			<th style="text-align:center;">Bitwise AND</th>
			<th style="text-align:center;">GCD</th>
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

<p>Therefore, the answer is 5.</p>
</div>

<p><strong class="example">Example 3:</strong></p>

<div class="example-block">
<p><strong>Input:</strong> <span class="example-io">nums = [4,4,4]</span></p>

<p><strong>Output:</strong> <span class="example-io">6</span></p>

<p><strong>Explanation:</strong></p>

<p>Since all elements are equal, every subarray has bitwise AND and GCD equal to 4. Therefore, the answer is 6.</p>
</div>

<p>&nbsp;</p>
<p><strong>Constraints:</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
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
