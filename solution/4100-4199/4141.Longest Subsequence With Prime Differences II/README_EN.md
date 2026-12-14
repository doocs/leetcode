---
comments: true
difficulty: Medium
---

<!-- problem:start -->

# [4141. Longest Subsequence With Prime Differences II](https://leetcode.com/problems/longest-subsequence-with-prime-differences-ii)

[中文文档](/solution/4100-4199/4141.Longest%20Subsequence%20With%20Prime%20Differences%20II/README.md)

## Description

<!-- description:start -->

<p>You are given an integer array <code>nums</code>.</p>

<p>A <strong><span data-keyword="subsequence-array">subsequence</span></strong> of <code>nums</code> is called <strong>good</strong> if the <strong>absolute</strong> difference between every pair of <strong>adjacent</strong> elements in the subsequence is a <strong><span data-keyword="prime-number">prime number</span></strong>.</p>

<p>In other words, if a subsequence is <code>[nums[i<sub>1</sub>], nums[i<sub>2</sub>], ..., nums[i<sub>k</sub>]]</code>, where <code>i<sub>1</sub> &lt; i<sub>2</sub> &lt; ... &lt; i<sub>k</sub></code>, then <code>abs(nums[i<sub>j</sub>] - nums[i<sub>j-1</sub>])</code> must be prime for every <code>2 &lt;= j &lt;= k</code>.</p>

<p>A subsequence consisting of a single element is always considered good.</p>

<p>Return the length of the <strong>longest good subsequence</strong> of <code>nums</code>.</p>

<p><strong>Note:</strong> Here, <code>abs(x - y)</code> represents the absolute difference between <code>x</code> and <code>y</code>.</p>

<p>&nbsp;</p>
<p><strong class="example">Example 1:</strong></p>

<div class="example-block">
<p><strong>Input:</strong> <span class="example-io">nums = [1,4,6,10]</span></p>

<p><strong>Output:</strong> <span class="example-io">3</span></p>

<p><strong>Explanation:</strong></p>

<ul>
	<li>One of the longest good subsequences of <code>nums</code> is <code>[1, 4, 6]</code>.</li>
	<li>The absolute differences between adjacent elements are <code>abs(4 - 1) = 3</code> and <code>abs(6 - 4) = 2</code>. Both 3 and 2 are prime numbers.</li>
	<li>Thus, the answer is 3.</li>
</ul>
</div>

<p><strong class="example">Example 2:</strong></p>

<div class="example-block">
<p><strong>Input:</strong> <span class="example-io">nums = [1,4,10,9,6]</span></p>

<p><strong>Output:</strong> <span class="example-io">4</span></p>

<p><strong>Explanation:</strong></p>

<ul>
	<li>One of the longest good subsequences of <code>nums</code> is <code>[1, 4, 9, 6]</code>.</li>
	<li>The absolute differences between adjacent elements are <code>abs(4 - 1) = 3</code>, <code>abs(9 - 4) = 5</code> and <code>abs(6 - 9) = 3</code>. All of them are prime numbers.</li>
	<li>Thus, the answer is 4.</li>
</ul>
</div>

<p>&nbsp;</p>
<p><strong>Constraints:</strong></p>

<ul>
	<li><code>2 &lt;= nums.length &lt;= 1000</code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>7</sup></code></li>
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
