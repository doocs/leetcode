---
comments: true
difficulty: 困难
---

<!-- problem:start -->

# [4156. 按位与等于 GCD 的子数组数目 II](https://leetcode.cn/problems/number-of-subarrays-with-bitwise-and-equal-to-gcd-ii)

[English Version](/solution/4100-4199/4156.Number%20of%20Subarrays%20With%20Bitwise%20AND%20Equal%20to%20GCD%20II/README_EN.md)

## 题目描述

<!-- description:start -->

<p>给你一个整数数组 <code>nums</code> 和一个二维整数数组 <code>queries</code>，其中 <code>queries[i] = [l<sub>i</sub>, r<sub>i</sub>]</code>。</p>

<p>对于每个查询 <code>i</code>，找出完全包含在闭区间 <code>nums[l<sub>i</sub>..r<sub>i</sub>]</code> 内、且其中所有元素的 <strong>按位与</strong><strong>等于</strong> <code>gcd(a)</code> 的 <strong>子数组</strong> <code>a</code> 的数目。</p>

<p>返回一个数组 <code>ans</code>，其中 <code>ans[i]</code> 是第 <code>i</code> 个查询的答案。</p>

<p><strong>子数组</strong> 是数组中一段连续且<strong>非空</strong>的元素序列。如果两个子数组的起始下标或结束下标不同，则它们是<strong>不同的</strong>。</p>

<p><code>gcd(a)</code> 表示数组 <code>a</code> 中所有元素的 <strong>最大公约数</strong>。</p>
<p>&nbsp;</p>
<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [2,6,3], queries = [[0,2],[1,2],[0,1]]</span></p>

<p><strong>输出：</strong> <span class="example-io">[4,2,3]</span></p>

<p><strong>解释：</strong></p>

<p><code>nums</code> 中按位与等于其 GCD 的子数组有 <code>[2]</code>、<code>[6]</code>、<code>[3]</code> 和 <code>[2, 6]</code>。</p>

<ul>
	<li>对于 <code>queries[0] = [0, 2]</code>，四个子数组都在区间内，所以计数为 4。</li>
	<li>对于 <code>queries[1] = [1, 2]</code>，有效子数组是 <code>[6]</code> 和 <code>[3]</code>，所以计数为 2。</li>
	<li>对于 <code>queries[2] = [0, 1]</code>，有效子数组是 <code>[2]</code>、<code>[6]</code> 和 <code>[2, 6]</code>，所以计数为 3。</li>
</ul>

<p>因此，<code>ans = [4, 2, 3]</code>。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,3,7], queries = [[0,2],[1,2]]</span></p>

<p><strong>输出：</strong> <span class="example-io">[5,2]</span></p>

<p><strong>解释：</strong></p>

<p><code>nums</code> 中按位与等于其 GCD 的子数组有 <code>[1]</code>、<code>[3]</code>、<code>[7]</code>、<code>[1, 3]</code> 和 <code>[1, 3, 7]</code>。</p>

<ul>
	<li>对于 <code>queries[0] = [0, 2]</code>，五个子数组都在区间内，所以计数为 5。</li>
	<li>对于 <code>queries[1] = [1, 2]</code>，有效子数组是 <code>[3]</code> 和 <code>[7]</code>，所以计数为 2。</li>
</ul>

<p>因此，<code>ans = [5, 2]</code>。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [4,4,4], queries = [[0,2],[1,1],[1,2]]</span></p>

<p><strong>输出：</strong> <span class="example-io">[6,1,3]</span></p>

<p><strong>解释：</strong></p>

<p>由于所有元素都相等，每个子数组的按位与和 GCD 都等于 4。</p>

<p>三个查询区间分别包含 6、1 和 3 个非空子数组。因此，<code>ans = [6, 1, 3]</code>。</p>
</div>

<p>&nbsp;</p>
<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
	<li><code>1 &lt;= queries.length &lt;= 10<sup>5</sup></code></li>
	<li><code>queries[i] = [l<sub>i</sub>, r<sub>i</sub>]</code></li>
	<li><code>0 &lt;= l<sub>i</sub> &lt;= r<sub>i</sub> &lt; nums.length</code></li>
</ul>

<!-- description:end -->

## 解法

<!-- solution:start -->

### 方法一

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
