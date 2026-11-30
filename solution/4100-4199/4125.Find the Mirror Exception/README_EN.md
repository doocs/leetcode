---
comments: true
difficulty: Easy
---

<!-- problem:start -->

# [4125. Find the Mirror Exception](https://leetcode.com/problems/find-the-mirror-exception)

[中文文档](/solution/4100-4199/4125.Find%20the%20Mirror%20Exception/README.md)

## Description

<!-- description:start -->

<p>You are given an integer array <code>nums</code>.</p>
<p>An integer in <code>nums</code> is a <strong>Mirror Exception</strong> if reversing its digits (ignoring leading zeros) produces an integer that is not in <code>nums</code>.</p>
<p>Return the <strong>value</strong> of the Mirror Exception, or -1 if none exists.</p>
<p>It is guaranteed that <strong>at most</strong> one <strong>distinct</strong> value in <code>nums</code> is a Mirror Exception, even if it appears multiple times.</p>
<p>&nbsp;</p>
<p><strong class="example">Example 1:</strong></p>

<div class="example-block">
<p><strong>Input:</strong> <span class="example-io">nums = [19,18,18,18,91]</span></p>

<p><strong>Output:</strong> <span class="example-io">18</span></p>

<p><strong>Explanation:</strong></p>

<ul>
	<li>The distinct integers in <code>nums</code> are 18, 19, and 91.</li>
	<li>The reverse of 19 is 91, which is present in <code>nums</code>.</li>
	<li>The reverse of 91 is 19, which is present in <code>nums</code>.</li>
	<li>The reverse of 18 is 81, which is not present in <code>nums</code>.</li>
	<li>Therefore, 18 is the Mirror Exception.</li>
</ul>
</div>

<p><strong class="example">Example 2:</strong></p>

<div class="example-block">
<p><strong>Input:</strong> <span class="example-io">nums = [7]</span></p>

<p><strong>Output:</strong> <span class="example-io">-1</span></p>

<p><strong>Explanation:</strong></p>

<ul>
	<li>The reverse of 7 is 7 itself, which is present in <code>nums</code>.</li>
	<li>Therefore, no Mirror Exception exists, and we return -1.</li>
</ul>
</div>

<p>&nbsp;</p>
<p><strong>Constraints:</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 100</code></li>
	<li><code>1 &lt;= nums[i] &lt;= 100</code></li>
	<li>It is guaranteed that <strong>at most</strong> one <strong>distinct </strong>value in nums is a Mirror Exception.</li>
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
