---
comments: true
difficulty: Hard
rating: 2019
source: Weekly Contest 530 Q4
---

<!-- problem:start -->

# [4128. Weighted Range Sum Queries](https://leetcode.com/problems/weighted-range-sum-queries)

[中文文档](/solution/4100-4199/4128.Weighted%20Range%20Sum%20Queries/README.md)

## Description

<!-- description:start -->

<p>You are given an integer array <code>nums</code> of length <code>n</code> and a 2D integer array <code>queries</code>.</p>

<p>Process the queries in order:</p>

<ul>
	<li><code>[1, idx<sub>i</sub>, val<sub>i</sub>]</code>: Set <code>nums[idx<sub>i</sub>]</code> to <code>val<sub>i</sub></code>.</li>
	<li><code>[2, l<sub>i</sub>, r<sub>i</sub>]</code>: Calculate the <strong>weighted sum</strong> of the <strong><span data-keyword="subarray-nonempty">subarray</span></strong> from <code>l<sub>i</sub></code> to <code>r<sub>i</sub></code> (inclusive):<br />
	<code>nums[l<sub>i</sub>] + 2 * nums[l<sub>i</sub> + 1] + ... + (r<sub>i</sub> - l<sub>i</sub> + 1) * nums[r<sub>i</sub>]</code>.</li>
</ul>
<p>Return an integer array containing the results of all type 2 queries in order.</p>

<p>&nbsp;</p>
<p><strong class="example">Example 1:</strong></p>

<div class="example-block">
<p><strong>Input:</strong> <span class="example-io">nums = [1,2,3,4,5], queries = [[2,0,2],[1,2,6],[2,1,3],[2,3,4]]</span></p>

<p><strong>Output:</strong> <span class="example-io">[14,26,14]</span></p>

<p><strong>Explanation:</strong></p>

<table style="border: 1px solid black;">
	<tbody>
		<tr>
			<th style="border: 1px solid black;">i</th>
			<th style="border: 1px solid black;">queries[i]</th>
			<th style="border: 1px solid black;">Action</th>
			<th style="border: 1px solid black;">nums</th>
			<th style="border: 1px solid black;">Result</th>
		</tr>
		<tr>
			<td style="border: 1px solid black;">0</td>
			<td style="border: 1px solid black;">[2, 0, 2]</td>
			<td style="border: 1px solid black;">1*1 + 2*2 + 3*3 = 14</td>
			<td style="border: 1px solid black;">[1, 2, 3, 4, 5]</td>
			<td style="border: 1px solid black;">14</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">[1, 2, 6]</td>
			<td style="border: 1px solid black;">Update nums[2] = 6</td>
			<td style="border: 1px solid black;">[1, 2, 6, 4, 5]</td>
			<td style="border: 1px solid black;">-</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;">[2, 1, 3]</td>
			<td style="border: 1px solid black;">1*2 + 2*6 + 3*4 = 26</td>
			<td style="border: 1px solid black;">[1, 2, 6, 4, 5]</td>
			<td style="border: 1px solid black;">26</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">3</td>
			<td style="border: 1px solid black;">[2, 3, 4]</td>
			<td style="border: 1px solid black;">1*4 + 2*5 = 14</td>
			<td style="border: 1px solid black;">[1, 2, 6, 4, 5]</td>
			<td style="border: 1px solid black;">14</td>
		</tr>
	</tbody>
</table>

<p>Thus, <code>answer = [14, 26, 14]</code>.</p>
</div>

<p><strong class="example">Example 2:</strong></p>

<div class="example-block">
<p><strong>Input:</strong> <span class="example-io">nums = [10,20], queries = [[1,0,5],[1,1,15]]</span></p>

<p><strong>Output:</strong> <span class="example-io">[]</span></p>

<p><strong>Explanation:</strong></p>

<table style="border: 1px solid black;">
	<tbody>
		<tr>
			<th style="border: 1px solid black;">i</th>
			<th style="border: 1px solid black;">queries[i]</th>
			<th style="border: 1px solid black;">Action</th>
			<th style="border: 1px solid black;">nums</th>
			<th style="border: 1px solid black;">Result</th>
		</tr>
		<tr>
			<td style="border: 1px solid black;">0</td>
			<td style="border: 1px solid black;">[1, 0, 5]</td>
			<td style="border: 1px solid black;">Update nums[0] = 5</td>
			<td style="border: 1px solid black;">[5, 20]</td>
			<td style="border: 1px solid black;">-</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">[1, 1, 15]</td>
			<td style="border: 1px solid black;">Update nums[1] = 15</td>
			<td style="border: 1px solid black;">[5, 15]</td>
			<td style="border: 1px solid black;">-</td>
		</tr>
	</tbody>
</table>

<p>Thus, <code>answer = []</code>.</p>
</div>

<p><strong class="example">Example 3:</strong></p>

<div class="example-block">
<p><strong>Input:</strong> <span class="example-io">nums = [2,3,3,6], queries = [[2,0,3],[2,3,3],[1,3,4],[2,0,3],[2,1,3]]</span></p>

<p><strong>Output:</strong> <span class="example-io">[41,6,33,21]</span></p>

<p><strong>Explanation:</strong></p>

<table style="border: 1px solid black;">
	<tbody>
		<tr>
			<th style="border: 1px solid black;">i</th>
			<th style="border: 1px solid black;">queries[i]</th>
			<th style="border: 1px solid black;">Action</th>
			<th style="border: 1px solid black;">nums</th>
			<th style="border: 1px solid black;">Result</th>
		</tr>
		<tr>
			<td style="border: 1px solid black;">0</td>
			<td style="border: 1px solid black;">[2, 0, 3]</td>
			<td style="border: 1px solid black;">1*2 + 2*3 + 3*3 + 4*6 = 41</td>
			<td style="border: 1px solid black;">[2, 3, 3, 6]</td>
			<td style="border: 1px solid black;">41</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">[2, 3, 3]</td>
			<td style="border: 1px solid black;">1*6 = 6</td>
			<td style="border: 1px solid black;">[2, 3, 3, 6]</td>
			<td style="border: 1px solid black;">6</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;">[1, 3, 4]</td>
			<td style="border: 1px solid black;">Update nums[3] = 4</td>
			<td style="border: 1px solid black;">[2, 3, 3, 4]</td>
			<td style="border: 1px solid black;">-</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">3</td>
			<td style="border: 1px solid black;">[2, 0, 3]</td>
			<td style="border: 1px solid black;">1*2 + 2*3 + 3*3 + 4*4 = 33</td>
			<td style="border: 1px solid black;">[2, 3, 3, 4]</td>
			<td style="border: 1px solid black;">33</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">4</td>
			<td style="border: 1px solid black;">[2, 1, 3]</td>
			<td style="border: 1px solid black;">1*3 + 2*3 + 3*4 = 21</td>
			<td style="border: 1px solid black;">[2, 3, 3, 4]</td>
			<td style="border: 1px solid black;">21</td>
		</tr>
	</tbody>
</table>

<p>Thus, <code>answer = [41, 6, 33, 21]</code>.</p>
</div>

<p>&nbsp;</p>
<p><strong>Constraints:</strong></p>

<ul>
	<li><code>1 &lt;= n == nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= queries.length &lt;= 10<sup>5</sup></code></li>
	<li><code>queries[i] = [1, idx<sub>i</sub>, val<sub>i</sub>]</code> or <code>queries[i] = [2, l<sub>i</sub>, r<sub>i</sub>]</code></li>
	<li><code>0 &lt;= idx<sub>i</sub> &lt;= n - 1</code></li>
	<li><code>1 &lt;= val<sub>i</sub> &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;= l<sub>i</sub> &lt;= r<sub>i</sub> &lt;= n - 1</code></li>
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
