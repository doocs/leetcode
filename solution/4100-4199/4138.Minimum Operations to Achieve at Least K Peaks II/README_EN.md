---
comments: true
difficulty: Hard
---

<!-- problem:start -->

# [4138. Minimum Operations to Achieve at Least K Peaks II 🔒](https://leetcode.com/problems/minimum-operations-to-achieve-at-least-k-peaks-ii)

[中文文档](/solution/4100-4199/4138.Minimum%20Operations%20to%20Achieve%20at%20Least%20K%20Peaks%20II/README.md)

## Description

<!-- description:start -->

<p>You are given a <span data-keyword="circular-array"><strong>circular</strong></span> integer array <code>nums</code> of length <code>n</code> and an integer <code>k</code>.</p>

<p>An index <code>i</code> is a <strong>peak</strong> if its value is <strong>strictly greater</strong> than its neighbors:</p>

<ul>
	<li>The <strong>previous</strong> neighbor of <code>i</code> is <code>nums[i - 1]</code> if <code>i &gt; 0</code>, otherwise <code>nums[n - 1]</code>.</li>
	<li>The <strong>next</strong> neighbor of <code>i</code> is <code>nums[i + 1]</code> if <code>i &lt; n - 1</code>, otherwise <code>nums[0]</code>.</li>
</ul>

<p>You are allowed to perform the following operation <strong>any</strong> number of times:</p>

<ul>
	<li>Choose any index <code>i</code> and <strong>increase</strong> or <strong>decrease</strong> <code>nums[i]</code> by 1.</li>
</ul>

<p>Return an integer denoting the <strong>minimum</strong> number of operations required to make the array contain <strong>at least</strong> <code>k</code> peaks. If it is impossible, return -1.</p>

<p>&nbsp;</p>
<p><strong class="example">Example 1:</strong></p>

<div class="example-block">
<p><strong>Input:</strong> <span class="example-io">nums = [1,6,9,6,2], k = 2</span></p>

<p><strong>Output:</strong> <span class="example-io">4</span></p>

<p><strong>Explanation:</strong></p>

<ul>
	<li>To achieve at least <code>k = 2</code> peaks, we can decrease <code>nums[2] = 9</code> to 5.</li>
	<li>After these operations, <code>nums[1] = 6</code> is strictly greater than its neighbors <code>nums[0] = 1</code> and <code>nums[2] = 5</code>.</li>
	<li>Also, <code>nums[3] = 6</code> is strictly greater than its neighbors <code>nums[4] = 2</code> and <code>nums[2] = 5</code>.</li>
	<li>Therefore, the minimum number of operations required is 4.</li>
</ul>
</div>

<p><strong class="example">Example 2:</strong></p>

<div class="example-block">
<p><strong>Input:</strong> <span class="example-io">nums = [2,1,2], k = 1</span></p>

<p><strong>Output:</strong> <span class="example-io">1</span></p>

<p><strong>Explanation:</strong></p>

<ul>
	<li>To achieve at least <code>k = 1</code> peak, we can increase <code>nums[2] = 2</code> to 3.</li>
	<li>After this operation, <code>nums[2] = 3</code> is strictly greater than its neighbors <code>nums[0] = 2</code> and <code>nums[1] = 1</code>.</li>
	<li>Therefore, the minimum number of operations required is 1.</li>
</ul>
</div>

<p><strong class="example">Example 3:</strong></p>

<div class="example-block">
<p><strong>Input:</strong> <span class="example-io">nums = [3,7,3], k = 2</span></p>

<p><strong>Output:</strong> <span class="example-io">-1</span></p>

<p><strong>Explanation:</strong></p>

<p>It is impossible to have at least <code>k = 2</code> peaks in this array. Therefore, return -1.</p>
</div>

<p>&nbsp;</p>
<p><strong>Constraints:</strong></p>

<ul>
	<li><code>2 &lt;= n == nums.length &lt;= 100</code></li>
	<li><code>-10<sup>5</sup> &lt;= nums[i] &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;= k &lt;= n</code>​​​​​​​</li>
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
