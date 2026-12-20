---
comments: true
difficulty: Easy
rating: 1331
source: Weekly Contest 532 Q1
---

<!-- problem:start -->

# [4139. Longest Subsequence With Prime Differences I](https://leetcode.com/problems/longest-subsequence-with-prime-differences-i)

[中文文档](/solution/4100-4199/4139.Longest%20Subsequence%20With%20Prime%20Differences%20I/README.md)

## Description

<!-- description:start -->

<p>You are given an integer array <code>nums</code>.</p>

<p>A <strong><span data-keyword="subsequence-array">subsequence</span></strong> of <code>nums</code> is called <strong>good</strong> if the difference between the <strong>indices</strong> of every pair of <strong>adjacent</strong> elements in the subsequence is a <strong><span data-keyword="prime-number">prime number</span></strong>.</p>

<p>In other words, if a subsequence is <code>[nums[i<sub>1</sub>], nums[i<sub>2</sub>], ..., nums[i<sub>k</sub>]]</code>, where <code>i<sub>1</sub> &lt; i<sub>2</sub> &lt; ... &lt; i<sub>k</sub></code>, then <code>i<sub>j</sub> - i<sub>j-1</sub></code> must be prime for every <code>2 &lt;= j &lt;= k</code>.</p>

<p>A subsequence consisting of a single element is always considered good.</p>

<p>Return the length of the <strong>longest good subsequence</strong> of <code>nums</code>.</p>

<p>&nbsp;</p>
<p><strong class="example">Example 1:</strong></p>

<div class="example-block">
<p><strong>Input:</strong> <span class="example-io">nums = [5,20,11]</span></p>

<p><strong>Output:</strong> <span class="example-io">2</span></p>

<p><strong>Explanation:</strong></p>

<ul>
	<li>One of the longest good subsequences of <code>nums</code> is <code>[5, 11]</code>.</li>
	<li>The selected elements are at indices 0 and 2.</li>
	<li>The difference between their indices is <code>2 - 0 = 2</code>, which is prime.</li>
	<li>Thus, the answer is 2.</li>
</ul>
</div>

<p><strong class="example">Example 2:</strong></p>

<div class="example-block">
<p><strong>Input:</strong> <span class="example-io">nums = [12,5,10,13,15,6]</span></p>

<p><strong>Output:</strong> <span class="example-io">3</span></p>

<p><strong>Explanation:</strong></p>

<ul>
	<li>One of the longest good subsequences of <code>nums</code> is <code>[12, 13, 6]</code>.</li>
	<li>The selected elements are at indices 0, 3, and 5.</li>
	<li>The differences between adjacent indices are <code>3 - 0 = 3</code> and <code>5 - 3 = 2</code>, both of which are prime.</li>
	<li>Thus, the answer is 3.</li>
</ul>
</div>

<p>&nbsp;</p>
<p><strong>Constraints:</strong></p>

<ul>
	<li><code>2 &lt;= nums.length &lt;= 100</code></li>
	<li><code>1 &lt;= nums[i] &lt;= 100</code></li>
</ul>

<!-- description:end -->

## Solutions

<!-- solution:start -->

### Solution 1: Mathematics

<!-- thinking:start -->

> **Thinking**
>
> $n$ is only $100$, so dynamic programming on the indices would fit. A good subsequence constrains the gaps between chosen indices, and the values in $\textit{nums}$ are never compared.
>
> The smallest prime is $2$, so two adjacent indices cannot both be chosen. Picking every other index makes every gap $2$ and produces length $\lfloor(n+1)/2\rfloor$.
>
> $k$ indices need $k-1$ gaps of at least $2$, and those gaps sum to at most $n-1$, so $k\le(n+1)/2$. The two bounds meet, and that length is the answer.

<!-- thinking:end -->

A good subsequence only requires each gap between consecutive chosen indices to be prime. The values in $\textit{nums}$ do not matter.

The smallest prime is $2$. Starting at index $0$ and taking every other index makes every gap $2$, which is a good subsequence of length $\lfloor(n+1)/2\rfloor$.

On the other hand, $k$ indices have $k-1$ gaps, each at least $2$, and those gaps sum to at most $n-1$. Thus $2(k-1)\le n-1$, so $k\le(n+1)/2$.

The bounds meet, and the maximum length is $\lfloor(n+1)/2\rfloor$. The code returns that value directly.

The time complexity is $O(1)$, and the space complexity is $O(1)$, where $n$ is the length of the array.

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
