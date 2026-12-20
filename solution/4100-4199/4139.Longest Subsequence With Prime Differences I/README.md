---
comments: true
difficulty: 简单
rating: 1331
source: 第 532 场周赛 Q1
---

<!-- problem:start -->

# [4139. 质数差的最长子序列 I](https://leetcode.cn/problems/longest-subsequence-with-prime-differences-i)

[English Version](/solution/4100-4199/4139.Longest%20Subsequence%20With%20Prime%20Differences%20I/README_EN.md)

## 题目描述

<!-- description:start -->

<p>给你一个整数数组 <code>nums</code>。</p>

<p>如果&nbsp;<code>nums</code> 的一个&nbsp;<strong>子序列&nbsp;</strong>中每一对&nbsp;<strong>相邻&nbsp;</strong>元素在原数组中的&nbsp;<strong>下标&nbsp;</strong>差值都是一个&nbsp;<strong>质数 </strong>，那么称它是一个好子序列。</p>

<p>换句话说，如果一个子序列是 <code>[nums[i<sub>1</sub>], nums[i<sub>2</sub>], ..., nums[i<sub>k</sub>]]</code>，其中 <code>i<sub>1</sub> &lt; i<sub>2</sub> &lt; ... &lt; i<sub>k</sub></code>，那么对于每个 <code>2 &lt;= j &lt;= k</code>，<code>i<sub>j</sub> - i<sub>j-1</sub></code> 必须是质数。</p>

<p>仅包含单个元素的子序列总是被认为是好子序列。</p>

<p>返回 <code>nums</code> 的&nbsp;<strong>最长好子序列&nbsp;</strong>的长度。</p>

<p><strong>注意：</strong></p>

<ul>
	<li><strong>子序列&nbsp;</strong>是指从另一个数组中删除一些或不删除元素，且不改变其余元素顺序而衍生出来的数组。</li>
	<li><strong>质数&nbsp;</strong>是指大于 1 的自然数，且只有 1 和它自身两个因数。</li>
</ul>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [5,20,11]</span></p>

<p><strong>输出：</strong> <span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li><code>nums</code> 的最长好子序列之一是 <code>[5, 11]</code>。</li>
	<li>选中的元素下标分别为 0 和 2。</li>
	<li>它们的下标差值为 <code>2 - 0 = 2</code>，这是一个质数。</li>
	<li>因此，答案为 2。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [12,5,10,13,15,6]</span></p>

<p><strong>输出：</strong> <span class="example-io">3</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li><code>nums</code> 的最长好子序列之一是 <code>[12, 13, 6]</code>。</li>
	<li>选中的元素下标分别为 0、3 和 5。</li>
	<li>相邻元素之间的下标差值分别为 <code>3 - 0 = 3</code> 和 <code>5 - 3 = 2</code>，两者均为质数。</li>
	<li>因此，答案为 3。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= nums.length &lt;= 100</code></li>
	<li><code>1 &lt;= nums[i] &lt;= 100</code></li>
</ul>

<!-- description:end -->

## 解法

<!-- solution:start -->

### 方法一：数学

<!-- thinking:start -->

> **思考**
>
> $n$ 只有 $100$，可以在下标上做动态规划。好子序列限制的是相邻选中下标之差为质数， $\textit{nums}$ 的取值不参与比较。
>
> 最小的质数是 $2$，差为 $1$ 的相邻下标不能同时入选。从 $0$ 起每隔一个下标选取，相邻差都是 $2$，长度为 $\lfloor(n+1)/2\rfloor$。
>
> $k$ 个下标之间有 $k-1$ 段间隔，每段至少为 $2$，总和不超过 $n-1$，因此 $k\le(n+1)/2$。上下界重合，答案就是这个长度。

<!-- thinking:end -->

好子序列只要求相邻选中下标之差为质数，与 $\textit{nums}$ 的取值无关。

最小的质数是 $2$。从下标 $0$ 起每隔一个选取，相邻差都是 $2$，得到长度为 $\lfloor(n+1)/2\rfloor$ 的好子序列。

另一方面， $k$ 个下标之间有 $k-1$ 段间隔，每段至少为 $2$，这些间隔之和不超过 $n-1$，故 $2(k-1)\le n-1$，即 $k\le(n+1)/2$。

上下界重合，最长长度就是 $\lfloor(n+1)/2\rfloor$。代码直接返回这个值。

时间复杂度 $O(1)$，空间复杂度 $O(1)$。其中 $n$ 是数组长度。

<!-- tabs:start -->

#### Python3

```python
class Solution:
    def longestGoodSubsequence(self, nums: list[int]) -> int:
        return (len(nums) + 1) // 2
```

#### Java

```java
class Solution {
    public int longestGoodSubsequence(int[] nums) {
        return (nums.length + 1) / 2;
    }
}
```

#### C++

```cpp
class Solution {
public:
    int longestGoodSubsequence(vector<int>& nums) {
        return (nums.size() + 1) / 2;
    }
};
```

#### Go

```go
func longestGoodSubsequence(nums []int) int {
	return (len(nums) + 1) / 2
}
```

#### TypeScript

```ts
function longestGoodSubsequence(nums: number[]): number {
    return (nums.length + 1) >> 1;
}
```

<!-- tabs:end -->

<!-- solution:end -->

<!-- problem:end -->
