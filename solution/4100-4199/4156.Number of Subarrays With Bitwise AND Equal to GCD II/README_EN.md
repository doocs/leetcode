---
comments: true
difficulty: Hard
---

<!-- problem:start -->

# [4156. Number of Subarrays With Bitwise AND Equal to GCD II](https://leetcode.com/problems/number-of-subarrays-with-bitwise-and-equal-to-gcd-ii)

[中文文档](/solution/4100-4199/4156.Number%20of%20Subarrays%20With%20Bitwise%20AND%20Equal%20to%20GCD%20II/README.md)

## Description

<!-- description:start -->

<p>You are given an integer array <code>nums</code> and a 2D integer array <code>queries</code>, where <code>queries[i] = [l<sub>i</sub>, r<sub>i</sub>]</code>.</p>

<p>For each query <code>i</code>, find the number of <strong><span data-keyword="subarray-nonempty">subarrays</span></strong> <code>a</code> contained entirely within the inclusive range <code>nums[l<sub>i</sub>..r<sub>i</sub>]</code> in which the <strong>bitwise AND</strong> of all elements in <code>a</code> <strong>equals</strong> <span data-keyword="gcd-array"><code>gcd(a)</code></span>.</p>

<p>Return an array <code>ans</code> where <code>ans[i]</code> is the answer to the <code>i<sup>th</sup></code> query.</p>

<p>Two subarrays are <strong>different</strong> if they start or end at different indices.</p>

<p>&nbsp;</p>
<p><strong class="example">Example 1:</strong></p>

<div class="example-block">
<p><strong>Input:</strong> <span class="example-io">nums = [2,6,3], queries = [[0,2],[1,2],[0,1]]</span></p>

<p><strong>Output:</strong> <span class="example-io">[4,2,3]</span></p>

<p><strong>Explanation:</strong></p>

<p>The subarrays of <code>nums</code> whose bitwise AND equals their GCD are <code>[2]</code>, <code>[6]</code>, <code>[3]</code>, and <code>[2, 6]</code>.</p>

<ul>
	<li>For <code>queries[0] = [0, 2]</code>, all four subarrays lie within the range, so the count is 4.</li>
	<li>For <code>queries[1] = [1, 2]</code>, the valid subarrays are <code>[6]</code> and <code>[3]</code>, so the count is 2.</li>
	<li>For <code>queries[2] = [0, 1]</code>, the valid subarrays are <code>[2]</code>, <code>[6]</code>, and <code>[2, 6]</code>, so the count is 3.</li>
</ul>

<p>Therefore, <code>ans = [4, 2, 3]</code>.</p>
</div>

<p><strong class="example">Example 2:</strong></p>

<div class="example-block">
<p><strong>Input:</strong> <span class="example-io">nums = [1,3,7], queries = [[0,2],[1,2]]</span></p>

<p><strong>Output:</strong> <span class="example-io">[5,2]</span></p>

<p><strong>Explanation:</strong></p>

<p>The subarrays of <code>nums</code> whose bitwise AND equals their GCD are <code>[1]</code>, <code>[3]</code>, <code>[7]</code>, <code>[1, 3]</code>, and <code>[1, 3, 7]</code>.</p>

<ul>
	<li>For <code>queries[0] = [0, 2]</code>, all five subarrays lie within the range, so the count is 5.</li>
	<li>For <code>queries[1] = [1, 2]</code>, the valid subarrays are <code>[3]</code> and <code>[7]</code>, so the count is 2.</li>
</ul>

<p>Therefore, <code>ans = [5, 2]</code>.</p>
</div>

<p><strong class="example">Example 3:</strong></p>

<div class="example-block">
<p><strong>Input:</strong> <span class="example-io">nums = [4,4,4], queries = [[0,2],[1,1],[1,2]]</span></p>

<p><strong>Output:</strong> <span class="example-io">[6,1,3]</span></p>

<p><strong>Explanation:</strong></p>

<p>Since all elements are equal, every subarray has bitwise AND and GCD equal to 4.</p>

<p>The three query ranges contain 6, 1, and 3 non-empty subarrays, respectively. Therefore, <code>ans = [6, 1, 3]</code>.</p>
</div>

<p>&nbsp;</p>
<p><strong>Constraints:</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
	<li><code>1 &lt;= queries.length &lt;= 10<sup>5</sup></code></li>
	<li><code>queries[i] = [l<sub>i</sub>, r<sub>i</sub>]</code></li>
	<li><code>0 &lt;= l<sub>i</sub> &lt;= r<sub>i</sub> &lt; nums.length</code></li>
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
