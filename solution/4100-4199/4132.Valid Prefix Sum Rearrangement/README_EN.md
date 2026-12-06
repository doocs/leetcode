---
comments: true
difficulty: Medium
---

<!-- problem:start -->

# [4132. Valid Prefix Sum Rearrangement](https://leetcode.com/problems/valid-prefix-sum-rearrangement)

[中文文档](/solution/4100-4199/4132.Valid%20Prefix%20Sum%20Rearrangement/README.md)

## Description

<!-- description:start -->

<p>You are given an integer array <code>nums</code> and an integer <code>k</code>.</p>

<p>A <strong>rearrangement</strong> of <code>nums</code> is called <strong>valid</strong> if no <strong><span data-keyword="array-prefix">prefix</span></strong> sum is <strong>equal</strong> to <code>k</code>.</p>

<p>Return <strong>any</strong> valid rearrangement of <code>nums</code>. If no valid rearrangement exists, return an <strong>empty</strong> array.</p>

<p>&nbsp;</p>
<p><strong class="example">Example 1:</strong></p>

<div class="example-block">
<p><strong>Input:</strong> <span class="example-io">nums = [3,1,4,2], k = 5</span></p>

<p><strong>Output:</strong> <span class="example-io">[1,2,3,4]</span></p>

<p><strong>Explanation:</strong></p>

<ul>
	<li>One of the valid rearrangements of <code>nums</code> is <code>[1, 2, 3, 4]</code>.</li>
	<li>The prefix sums for this arrangement are 1, 3, 6, and 10, none of which are equal to <code><span class="example-io">k = 5</span></code>.</li>
</ul>
</div>

<p><strong class="example">Example 2:</strong></p>

<div class="example-block">
<p><strong>Input:</strong> <span class="example-io">nums = [1,2,3], k = 6</span></p>

<p><strong>Output:</strong> <span class="example-io">[]</span></p>

<p><strong>Explanation:</strong></p>

<ul>
	<li>The sum of all elements of <code>nums</code> is 6, so the prefix sum of the entire array is always 6 regardless of the rearrangement.</li>
	<li>Therefore, no valid rearrangement exists, so the answer is an empty array.</li>
</ul>
</div>

<p>&nbsp;</p>
<p><strong>Constraints:</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
	<li><code>1 &lt;= k &lt;= 10<sup>14</sup></code></li>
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
