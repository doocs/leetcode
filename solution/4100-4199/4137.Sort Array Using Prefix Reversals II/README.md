---
comments: true
difficulty: 困难
---

<!-- problem:start -->

# [4137. 通过反转前缀对数组排序 II](https://leetcode.cn/problems/sort-array-using-prefix-reversals-ii)

[English Version](/solution/4100-4199/4137.Sort%20Array%20Using%20Prefix%20Reversals%20II/README_EN.md)

## 题目描述

<!-- description:start -->

<p>给你一个长度为 <code>n</code> 的整数数组 <code>nums</code>，其中 <code>nums</code> 是区间 <code>[0, n - 1]</code> 内所有整数的一个 <strong>排列</strong>。</p>

<p>另给你两个长度相同的整数数组 <code>pre</code> 和 <code>cost</code>。</p>

<p>每次操作，选择一个下标 <code>i</code>，反转 <code>nums</code> 的前 <code>pre[i]</code> 个元素，代价为 <code>cost[i]</code>。你可以执行任意次操作。</p>

<p>例如，反转 <code>[3, 0, 2, 1]</code> 的前 3 个元素，得到 <code>[2, 0, 3, 1]</code>。</p>

<p>返回将数组按 <strong>升序</strong> 排列所需的 <strong>最小总代价</strong>。如果 <strong>无法</strong> 对数组完成排序，则返回 -1。</p>

<p>数组的 <strong>前缀</strong> 由其前 <code>x</code> 个元素组成，其中 <code>1 &lt;= x &lt;= n</code>。</p>

<p><strong>排列</strong> 是将一个数组的所有元素重新排列后得到的序列。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [3,2,0,1], pre = [2,3,4], cost = [2,3,7]</span></p>

<p><strong>输出：</strong> <span class="example-io">9</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>反转前 <code>pre[2] = 4</code> 个元素，代价为 <code>cost[2] = 7</code>，得到 <code>nums = [1, 0, 2, 3]</code>。</li>
	<li>反转前 <code>pre[0] = 2</code> 个元素，代价为 <code>cost[0] = 2</code>，得到 <code>nums = [0, 1, 2, 3]</code>。</li>
	<li>总代价为 <code>7 + 2 = 9</code>。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [2,1,0], pre = [2,1], cost = [5,8]</span></p>

<p><strong>输出：</strong> <span class="example-io">-1</span></p>

<p><strong>解释：</strong></p>

<p>使用给定的前缀长度无法完成排序，因此答案为 -1。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [0,1,3,2], pre = [2,3,4], cost = [1,1,9]</span></p>

<p><strong>输出：</strong> <span class="example-io">12</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>反转前 <code>pre[1] = 3</code> 个元素，代价为 <code>cost[1] = 1</code>，得到 <code>nums = [3, 1, 0, 2]</code>。</li>
	<li>反转前 <code>pre[2] = 4</code> 个元素，代价为 <code>cost[2] = 9</code>，得到 <code>nums = [2, 0, 1, 3]</code>。</li>
	<li>反转前 <code>pre[1] = 3</code> 个元素，代价为 <code>cost[1] = 1</code>，得到 <code>nums = [1, 0, 2, 3]</code>。</li>
	<li>反转前 <code>pre[0] = 2</code> 个元素，代价为 <code>cost[0] = 1</code>，得到 <code>nums = [0, 1, 2, 3]</code>。</li>
	<li>总代价为 <code>1 + 9 + 1 + 1 = 12</code>。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n == nums.length &lt;= 8</code></li>
	<li><code>0 &lt;= nums[i] &lt;= n - 1</code></li>
	<li><code>1 &lt;= pre.length == cost.length &lt;= n</code></li>
	<li><code>1 &lt;= pre[i] &lt;= n</code></li>
	<li><code>1 &lt;= cost[i] &lt;= 10<sup>5</sup></code></li>
	<li><code>nums</code> 是从 0 到 <code>n - 1</code> 的所有整数的一个排列。</li>
	<li><code>pre</code> 中的整数 <strong>互不相同</strong>。</li>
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
