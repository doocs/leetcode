---
comments: true
difficulty: Medium
---

<!-- problem:start -->

# [4140. Count Pairs With Equal Digit Sum and Index Gap](https://leetcode.com/problems/count-pairs-with-equal-digit-sum-and-index-gap)

[中文文档](/solution/4100-4199/4140.Count%20Pairs%20With%20Equal%20Digit%20Sum%20and%20Index%20Gap/README.md)

## Description

<!-- description:start -->

<p>You are given an integer array <code>nums</code> of length <code>n</code> and an integer <code>d</code>.</p>

<p>A pair of indices <code>(i, j)</code> is <strong>valid</strong> if:</p>

<ul>
	<li><code>0 &lt;= i &lt; j &lt;&nbsp;n</code></li>
	<li><code>j - i &gt;= d</code></li>
	<li>The sum of digits of <code>nums[i]</code> equals the sum of digits of <code>nums[j]</code>.</li>
</ul>

<p>Return the <strong>number</strong> of valid pairs.</p>

<p>&nbsp;</p>
<p><strong class="example">Example 1:</strong></p>

<div class="example-block">
<p><strong>Input:</strong> <span class="example-io">nums = [12,21,30,3], d = 1</span></p>

<p><strong>Output:</strong> <span class="example-io">6</span></p>

<p><strong>Explanation:</strong></p>

<p>The digit sums of the elements in <code>nums</code> are <code>[3, 3, 3, 3]</code>.</p>

<p>A pair of indices <code>(i, j)</code> is valid if both elements have the same digit sum and <code>j - i &gt;= 1</code>.</p>

<p>The valid pairs are:</p>

<ul>
	<li>For <code>i = 0</code>: <code>(0, 1)</code>, <code>(0, 2)</code>, <code>(0, 3)</code></li>
	<li>For <code>i = 1</code>: <code>(1, 2)</code>, <code>(1, 3)</code></li>
	<li>For <code>i = 2</code>: <code>(2, 3)</code></li>
</ul>

<p>Therefore, the answer is 6.</p>
</div>

<p><strong class="example">Example 2:</strong></p>

<div class="example-block">
<p><strong>Input:</strong> <span class="example-io">nums = [13,23,5,31], d = 2</span></p>

<p><strong>Output:</strong> <span class="example-io">1</span></p>

<p><strong>Explanation:</strong></p>

<p>The digit sums of the elements in <code>nums</code> are <code>[4, 5, 5, 4]</code>.</p>

<p>A pair of indices <code>(i, j)</code> is valid if both elements have the same digit sum and <code>j - i &gt;= 2</code>.</p>

<p>The only valid pair is <code>(0, 3)</code>. Therefore, the answer is 1.</p>
</div>

<p><strong class="example">Example 3:</strong></p>

<div class="example-block">
<p><strong>Input:</strong> <span class="example-io">nums = [5], d = 1</span></p>

<p><strong>Output:</strong> <span class="example-io">0</span></p>

<p><strong>Explanation:</strong></p>

<p>Since the array contains only one element, no pair of indices <code>(i, j)</code> can satisfy <code>0 &lt;= i &lt; j &lt; n</code>.</p>

<p>Therefore, the answer is 0.</p>
</div>

<p>&nbsp;</p>
<p><strong>Constraints:</strong></p>

<ul>
	<li><code>1 &lt;= n == nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
	<li><code>1 &lt;= d &lt;= n</code></li>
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
