---
comments: true
difficulty: Hard
---

<!-- problem:start -->

# [4133. Longest Mirror Subsequence](https://leetcode.com/problems/longest-mirror-subsequence)

[中文文档](/solution/4100-4199/4133.Longest%20Mirror%20Subsequence/README.md)

## Description

<!-- description:start -->

<p>You are given an integer array <code>nums</code>.</p>

<p>A <strong>non-empty</strong> <strong><span data-keyword="subsequence-array">subsequence</span> </strong>is called a <strong>mirror subsequence</strong> if the sum of its <strong>first half</strong> is equal to the sum of its <strong>second half</strong>.</p>

<p>For subsequences of <strong>odd</strong> length, the <strong>middle</strong> element is ignored when comparing the two halves. In particular, a subsequence of length 1 is always a mirror subsequence.</p>

<p>Return an integer denoting the <strong>length</strong> of the <strong>longest mirror subsequence</strong> in <code>nums</code>.</p>

<p>&nbsp;</p>
<p><strong class="example">Example 1:</strong></p>

<div class="example-block">
<p><strong>Input:</strong> <span class="example-io">nums = [4,-5,9,2,3,-4]</span></p>

<p><strong>Output:</strong> <span class="example-io">5</span></p>

<p><strong>Explanation:</strong></p>

<ul>
	<li>One longest mirror subsequence is <code>[4, -5, 9, 3, -4]</code>.</li>
	<li>Its first half is <code>[4, -5]</code>, with sum <code>4 + (-5) = -1</code>.</li>
	<li>The middle element 9 is ignored.</li>
	<li>Its second half is <code>[3, -4]</code>, with sum <code>3 + (-4) = -1</code>.</li>
	<li>Thus, this subsequence is a mirror subsequence of length 5.</li>
</ul>
</div>

<p><strong class="example">Example 2:</strong></p>

<div class="example-block">
<p><strong>Input:</strong> <span class="example-io">nums = [1,2,1,2]</span></p>

<p><strong>Output:</strong> <span class="example-io">4</span></p>

<p><strong>Explanation:</strong></p>

<ul>
	<li>The entire array is a mirror subsequence.</li>
	<li>Its first half is <code>[1, 2]</code>, with sum <code>1 + 2 = 3</code>.</li>
	<li>Its second half is <code>[1, 2]</code>, with sum <code>1 + 2 = 3</code>.</li>
	<li>Since both sums are equal, the answer is 4.</li>
</ul>
</div>

<p><strong class="example">Example 3:</strong></p>

<div class="example-block">
<p><strong>Input:</strong> <span class="example-io">nums = [1,2,3]</span></p>

<p><strong>Output:</strong> <span class="example-io">1</span></p>

<p><strong>Explanation:</strong></p>

<p>There is no mirror subsequence of length 2 or 3, so the answer is 1.</p>
</div>

<p>&nbsp;</p>
<p><strong>Constraints:</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 50</code></li>
	<li><code>-20 &lt;= nums[i] &lt;= 20</code></li>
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
