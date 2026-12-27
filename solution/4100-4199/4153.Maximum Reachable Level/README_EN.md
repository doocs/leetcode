---
comments: true
difficulty: Easy
---

<!-- problem:start -->

# [4153. Maximum Reachable Level](https://leetcode.com/problems/maximum-reachable-level)

[中文文档](/solution/4100-4199/4153.Maximum%20Reachable%20Level/README.md)

## Description

<!-- description:start -->

<p>You are given four integers <code>x</code>, <code>fastRate</code>, <code>slowRate</code>, and <code>t</code>, where <code>x</code> is the current level and <code>t</code> is the total available time in minutes.</p>

<p>Advancing from any level <code>p</code> to level <code>p + 1</code> follows these rules:</p>

<ul>
	<li>It takes <code>fastRate</code> minutes if <code>p &lt; 70</code>.</li>
	<li>It takes <code>slowRate</code> minutes if <code>p &gt;= 70</code>.</li>
	<li>A level is gained only after its <strong>full required time</strong> has elapsed.</li>
	<li>The level cannot exceed 100.</li>
</ul>

<p>Return the <strong>maximum</strong> level achievable within <code>t</code> minutes.</p>

<p>&nbsp;</p>
<p><strong class="example">Example 1:</strong></p>

<div class="example-block">
<p><strong>Input:</strong> <span class="example-io">x = 68, fastRate = 2, slowRate = 5, t = 9</span></p>

<p><strong>Output:</strong> <span class="example-io">71</span></p>

<p><strong>Explanation:</strong></p>

<ul>
	<li>Advancing from level 68 to level 70 takes <code>2 + 2 = 4</code> minutes.</li>
	<li>Advancing from level 70 to level 71 takes another 5 minutes, bringing the total to <code>4 + 5 = 9</code> minutes.</li>
	<li>All 9 minutes are used, so no further level can be gained.</li>
	<li>Therefore, the maximum achievable level is 71.</li>
</ul>
</div>

<p><strong class="example">Example 2:</strong></p>

<div class="example-block">
<p><strong>Input:</strong> <span class="example-io">x = 70, fastRate = 2, slowRate = 5, t = 12</span></p>

<p><strong>Output:</strong> <span class="example-io">72</span></p>

<p><strong>Explanation:</strong></p>

<ul>
	<li>Advancing from level 70 to level 71 takes 5 minutes.</li>
	<li>Advancing from level 71 to level 72 takes another 5 minutes, bringing the total to <code>5 + 5 = 10</code> minutes.</li>
	<li>The remaining 2 minutes are insufficient to reach level 73.</li>
	<li>Therefore, the maximum achievable level is 72.</li>
</ul>
</div>

<p>&nbsp;</p>
<p><strong>Constraints:</strong></p>

<ul>
	<li><code>1 &lt;= x &lt;= 100</code></li>
	<li><code>1 &lt;= fastRate &lt;= slowRate &lt;= 100</code></li>
	<li><code>1 &lt;= t &lt;= 1000</code></li>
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
