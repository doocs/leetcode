---
comments: true
difficulty: 中等
rating: 1866
source: 第 197 场双周赛 Q3
---

<!-- problem:start -->

# [4132. 重新排列有效前缀和](https://leetcode.cn/problems/valid-prefix-sum-rearrangement)

[English Version](/solution/4100-4199/4132.Valid%20Prefix%20Sum%20Rearrangement/README_EN.md)

## 题目描述

<!-- description:start -->

<p>给你一个整数数组 <code>nums</code> 和一个整数 <code>k</code>。</p>

<p>如果 <code>nums</code> 的某个&nbsp;<strong>重新排列&nbsp;</strong>中，没有任何一个&nbsp;<strong>前缀&nbsp;</strong>和&nbsp;<strong>等于</strong> <code>k</code>，则称该重新排列是&nbsp;<strong>有效&nbsp;</strong>的。</p>

<p>返回 <code>nums</code> 的&nbsp;<strong>任意&nbsp;</strong>一个有效重新排列。如果不存在有效的重新排列，则返回一个&nbsp;<strong>空&nbsp;</strong>数组。</p>

<p>数组的&nbsp;<strong>前缀&nbsp;</strong>是指从数组开头开始并延伸到数组中任意位置的子数组。</p>

<p><strong>子数组&nbsp;</strong>是数组中连续的&nbsp;<strong>非空&nbsp;</strong>元素序列。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">nums = [3,1,4,2], k = 5</span></p>

<p><strong>输出:</strong> <span class="example-io">[1,2,3,4]</span></p>

<p><strong>解释:</strong></p>

<ul>
	<li><code>nums</code> 的有效重新排列之一是 <code>[1, 2, 3, 4]</code>。</li>
	<li>该排列的前缀和分别为 1、3、6 和 10，其中没有一个等于 <code><span class="example-io">k = 5</span></code>。</li>
</ul>
</div>

<p><strong class="example">示例 2:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">nums = [1,2,3], k = 6</span></p>

<p><strong>输出:</strong> <span class="example-io">[]</span></p>

<p><strong>解释:</strong></p>

<ul>
	<li><code>nums</code> 的所有元素之和为 6，因此无论如何重新排列，整个数组的前缀和始终为 6。</li>
	<li>因此，不存在有效的重新排列，答案为空数组。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
	<li><code>1 &lt;= k &lt;= 10<sup>14</sup></code></li>
</ul>

<!-- description:end -->

## 解法

<!-- solution:start -->

### 方法一：排序

<!-- thinking:start -->

> **思考**
>
> $n$ 达到 $10^5$，枚举全部排列无法通过。元素都是正数，前缀和严格递增，要找的是一个每个前缀和都避开 $k$ 的顺序。
>
> 先升序排序，再从左累加。前缀和小于 $k$ 时，后面仍可能撞上；一旦某个前缀和超过 $k$，后面只会更大，这个顺序已经有效。
>
> 前缀和在下标 $i$ 处等于 $k$ 时，若 $i$ 是最后一个位置，总和就是 $k$，任何排列的最后一个前缀都等于 $k$。若所有元素相等，任何排列的前缀和都相同。这两种情形没有答案。
>
> 其余情况下，把 $\textit{nums}[i]$ 换成末尾的最大值，该前缀和就大于 $k$。 $i$ 处已经是最大值时，先与 $\textit{nums}[0]$ 交换，再与末尾交换，否则最大值会和自己交换。只与末尾交换时， $i$ 之前的前缀不变。先与开头交换时， $i$ 之前的前缀增加的量严格小于从后一个元素加到 $i$ 的和，因为这些数都是正数，且最后一个等于最大值，所以更早的前缀仍然不等于 $k$。元素为正，下一次累加就超过 $k$。

<!-- thinking:end -->

将 $\textit{nums}$ 升序排序，用 $64$ 位整数维护前缀和 $s$。 $k$ 最大为 $10^{14}$。

$s<k$ 时继续累加。 $s>k$ 时，每个元素都为正，之后的前缀和都大于 $k$，当前数组已经有效，结束扫描并返回。

$s=k$ 时，若已经加到最后一个元素，或者 $\textit{nums}[0]=\textit{nums}[n-1]$，返回空数组。否则当 $\textit{nums}[i]$ 等于最大值时，先将它与 $\textit{nums}[0]$ 交换，再将下标 $i$ 与数组末尾交换；当它小于最大值时，只与末尾交换。排序后的末尾就是最大值，因此下标 $i$ 上的前缀和变为大于 $k$。下一个元素为正，继续累加后 $s>k$，扫描结束。

时间复杂度 $O(n\log n)$，空间复杂度 $O(\log n)$。其中 $n$ 是 $\textit{nums}$ 的长度。

<!-- tabs:start -->

#### Python3

```python
class Solution:
    def rearrangeArray(self, nums: list[int], k: int) -> list[int]:
        nums.sort()
        n = len(nums)
        s = 0
        for i, x in enumerate(nums):
            s += x
            if s < k:
                continue
            if s > k:
                break
            if i == n - 1 or nums[0] == nums[-1]:
                return []
            if nums[i] == nums[-1]:
                nums[i], nums[0] = nums[0], nums[i]
            nums[i], nums[-1] = nums[-1], nums[i]
        return nums
```

#### Java

```java
class Solution {
    public int[] rearrangeArray(int[] nums, long k) {
        Arrays.sort(nums);
        int n = nums.length;
        long s = 0;
        for (int i = 0; i < n; i++) {
            s += nums[i];
            if (s < k) {
                continue;
            }
            if (s > k) {
                break;
            }
            if (i == n - 1 || nums[0] == nums[n - 1]) {
                return new int[0];
            }
            if (nums[i] == nums[n - 1]) {
                int t = nums[i];
                nums[i] = nums[0];
                nums[0] = t;
            }
            int t = nums[i];
            nums[i] = nums[n - 1];
            nums[n - 1] = t;
        }
        return nums;
    }
}
```

#### C++

```cpp
class Solution {
public:
    vector<int> rearrangeArray(vector<int>& nums, long long k) {
        ranges::sort(nums);
        int n = nums.size();
        long long s = 0;
        for (int i = 0; i < n; i++) {
            s += nums[i];
            if (s < k) {
                continue;
            }
            if (s > k) {
                break;
            }
            if (i == n - 1 || nums[0] == nums[n - 1]) {
                return {};
            }
            if (nums[i] == nums[n - 1]) {
                swap(nums[i], nums[0]);
            }
            swap(nums[i], nums[n - 1]);
        }
        return nums;
    }
};
```

#### Go

```go
func rearrangeArray(nums []int, k int64) []int {
	sort.Ints(nums)
	n := len(nums)
	var s int64
	for i, x := range nums {
		s += int64(x)
		if s < k {
			continue
		}
		if s > k {
			break
		}
		if i == n-1 || nums[0] == nums[n-1] {
			return []int{}
		}
		if nums[i] == nums[n-1] {
			nums[i], nums[0] = nums[0], nums[i]
		}
		nums[i], nums[n-1] = nums[n-1], nums[i]
	}
	return nums
}
```

#### TypeScript

```ts
function rearrangeArray(nums: number[], k: number): number[] {
    nums.sort((a, b) => a - b);
    const n = nums.length;
    let s = 0;
    for (let i = 0; i < n; i++) {
        s += nums[i];
        if (s < k) {
            continue;
        }
        if (s > k) {
            break;
        }
        if (i === n - 1 || nums[0] === nums[n - 1]) {
            return [];
        }
        if (nums[i] === nums[n - 1]) {
            [nums[i], nums[0]] = [nums[0], nums[i]];
        }
        [nums[i], nums[n - 1]] = [nums[n - 1], nums[i]];
    }
    return nums;
}
```

<!-- tabs:end -->

<!-- solution:end -->

<!-- problem:end -->
