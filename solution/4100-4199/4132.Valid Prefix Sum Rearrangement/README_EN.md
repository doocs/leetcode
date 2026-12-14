---
comments: true
difficulty: Medium
rating: 1866
source: Biweekly Contest 197 Q3
---

<!-- problem:start -->

# [4132. Valid Prefix Sum Rearrangement](https://leetcode.com/problems/valid-prefix-sum-rearrangement)

[中文文档](/solution/4100-4199/4132.Valid%20Prefix%20Sum%20Rearrangement/README.md)

## Description

<!-- description:start -->

<p>You are given an integer array <code>nums</code> and an integer <code>k</code>.</p>

<p>A <strong>rearrangement</strong> of <code>nums</code> is called <strong>valid</strong> if no <strong><span data-keyword="array-prefix">prefix</span></strong> sum is <strong>equal</strong> to <code>k</code>.</p>

<p>Return <strong>any</strong> valid rearrangement of <code>nums</code>. If no valid rearrangement exists, return an <strong>empty</strong> array.</p>

<p>&nbsp;</p>
<p><strong class="example">Example 1:</strong></p>

<div class="example-block">
<p><strong>Input:</strong> <span class="example-io">nums = [3,1,4,2], k = 5</span></p>

<p><strong>Output:</strong> <span class="example-io">[1,2,3,4]</span></p>

<p><strong>Explanation:</strong></p>

<ul>
	<li>One of the valid rearrangements of <code>nums</code> is <code>[1, 2, 3, 4]</code>.</li>
	<li>The prefix sums for this arrangement are 1, 3, 6, and 10, none of which are equal to <code><span class="example-io">k = 5</span></code>.</li>
</ul>
</div>

<p><strong class="example">Example 2:</strong></p>

<div class="example-block">
<p><strong>Input:</strong> <span class="example-io">nums = [1,2,3], k = 6</span></p>

<p><strong>Output:</strong> <span class="example-io">[]</span></p>

<p><strong>Explanation:</strong></p>

<ul>
	<li>The sum of all elements of <code>nums</code> is 6, so the prefix sum of the entire array is always 6 regardless of the rearrangement.</li>
	<li>Therefore, no valid rearrangement exists, so the answer is an empty array.</li>
</ul>
</div>

<p>&nbsp;</p>
<p><strong>Constraints:</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
	<li><code>1 &lt;= k &lt;= 10<sup>14</sup></code></li>
</ul>

<!-- description:end -->

## Solutions

<!-- solution:start -->

### Solution 1: Sorting

<!-- thinking:start -->

> **Thinking**
>
> $n$ reaches $10^5$, so trying every permutation does not fit. Every element is positive and prefix sums strictly increase, so the task is to find an order whose prefix sums all avoid $k$.
>
> Sort in nondecreasing order and scan from the left. While a prefix sum stays below $k$, a later one may still land on it. Once a prefix sum exceeds $k$, every later prefix is larger, and this order is already valid.
>
> If the prefix sum at index $i$ equals $k$ and $i$ is the last position, the total sum is $k$, so every arrangement ends on $k$. If all elements are equal, every arrangement has the same prefix sums. Neither case has an answer.
>
> Otherwise replace $\textit{nums}[i]$ with the maximum at the end, and that prefix sum becomes larger than $k$. When index $i$ already holds the maximum, swap it with $\textit{nums}[0]$ before swapping it with the end; a direct swap would exchange the maximum with itself. Swapping only with the end leaves the prefixes before $i$ unchanged. Swapping with the front first increases those prefixes by less than the sum from the next element through $i$, because those values are positive and the last of them equals the maximum, so the earlier prefixes still miss $k$. The next element is positive, and the following addition exceeds $k$.

<!-- thinking:end -->

Sort $\textit{nums}$ in nondecreasing order and keep the prefix sum $s$ in a $64$-bit integer. The maximum value of $k$ is $10^{14}$.

Continue while $s<k$. When $s>k$, every element is positive, so every later prefix sum is greater than $k$. The current array is valid, and the scan stops.

When $s=k$, return an empty array if the scan has reached the last element or $\textit{nums}[0]=\textit{nums}[n-1]$. Otherwise, if $\textit{nums}[i]$ is the maximum, swap it with $\textit{nums}[0]$ and then swap index $i$ with the end. If it is smaller than the maximum, swap it only with the end. After sorting, the end is the maximum, so the prefix sum at index $i$ becomes greater than $k$. The next element is positive, the following addition makes $s>k$, and the scan ends.

The time complexity is $O(n\log n)$, and the space complexity is $O(\log n)$, where $n$ is the length of $\textit{nums}$.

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
