---
comments: true
difficulty: Medium
---

<!-- problem:start -->

# [4127. Maximum Billboard Revenue](https://leetcode.com/problems/maximum-billboard-revenue)

[中文文档](/solution/4100-4199/4127.Maximum%20Billboard%20Revenue/README.md)

## Description

<!-- description:start -->

<p>You are given a <strong><span data-keyword="strictly-increasing-array">strictly increasing</span></strong> integer array <code>positions</code>, where <code>positions[i]</code> is the location of city <code>i</code> on a straight line, and an integer array <code>revenue</code>, where <code>revenue[i]</code> is the revenue from a normal billboard at city <code>i</code>.</p>

<p>You are also given two integers <code>gap</code> and <code>boost</code>.</p>

<p>You may build <strong>at most</strong> one billboard per city. Any two billboards must be <strong>at least</strong> <code>gap</code> apart, where the distance between cities <code>i</code> and <code>j</code> is <code>abs(positions[i] - positions[j])</code>.</p>
<p>You may make <strong>at most</strong> one of the built billboards <strong>digital</strong>. A digital billboard at city <code>i</code> earns <code>boost * revenue[i]</code> instead of <code>revenue[i]</code>, but must be <strong>at least</strong> <code>2 * gap</code> from every other billboard.</p>

<p>Return the <strong>maximum</strong> total revenue.</p>

<p>&nbsp;</p>
<p><strong class="example">Example 1:</strong></p>

<div class="example-block">
<p><strong>Input:</strong> <span class="example-io">positions = [1,5,9], revenue = [2,3,4], gap = 4, boost = 2</span></p>

<p><strong>Output:</strong> <span class="example-io">10</span></p>

<p><strong>Explanation:</strong></p>

<ul>
	<li>Build a digital billboard at <code>positions[2] = 9</code>, earning <code>boost * revenue[2] = 2 * 4 = 8</code>.</li>
	<li>Every other billboard must be at least <code>2 * gap = 8</code> away from it:
	<ul>
		<li><code>positions[2] - positions[1] = 9 - 5 = 4</code>, which is less than 8, so this city is not used.</li>
		<li><code>positions[2] - positions[0] = 9 - 1 = 8</code>, which is allowed.</li>
	</ul>
	</li>
	<li>Build a normal billboard at <code>positions[0] = 1</code>, earning <code>revenue[0] = 2</code>.</li>
	<li>Total is <code>8 + 2 = 10</code>.</li>
</ul>
</div>

<p><strong class="example">Example 2:</strong></p>

<div class="example-block">
<p><strong>Input:</strong> <span class="example-io">positions = [1,3,5], revenue = [2,6,3], gap = 2, boost = 2</span></p>

<p><strong>Output:</strong> <span class="example-io">12</span></p>

<p><strong>Explanation:</strong></p>

<ul>
	<li>Build a digital billboard at <code>positions[1] = 3</code>, earning <code>boost * revenue[1] = 2 * 6 = 12</code>.</li>
	<li>Every other billboard must be at least <code>2 * gap = 4</code> away from it:
	<ul>
		<li><code>positions[1] - positions[0] = 3 - 1 = 2</code>, which is less than 4, so this city is not used.</li>
		<li><code>positions[2] - positions[1] = 5 - 3 = 2</code>, which is less than 4, so this city is not used.</li>
	</ul>
	</li>
	<li>Total is 12, from this single billboard.</li>
</ul>
</div>

<p><strong class="example">Example 3:</strong></p>

<div class="example-block">
<p><strong>Input:</strong> <span class="example-io">positions = [1,3,5], revenue = [2,3,2], gap = 2, boost = 2</span></p>

<p><strong>Output:</strong> <span class="example-io">7</span></p>

<p><strong>Explanation:</strong></p>

<ul>
	<li>Build normal billboards at all three cities, which is allowed since no digital billboard is required:
	<ul>
		<li><code>positions[1] - positions[0] = 3 - 1 = 2</code>, which is at least <code>gap = 2</code>.</li>
		<li><code>positions[2] - positions[1] = 5 - 3 = 2</code>, which is at least <code>gap = 2</code>.</li>
	</ul>
	</li>
	<li>Total is <code>2 + 3 + 2 = 7</code>.</li>
</ul>
</div>

<p>&nbsp;</p>
<p><strong>Constraints:</strong></p>

<ul>
	<li><code>1 &lt;= positions.length == revenue.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= positions[i], revenue[i] &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= gap, boost &lt;= 10<sup>5</sup></code></li>
	<li><code>positions</code> is sorted in strictly increasing order</li>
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
