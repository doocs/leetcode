---
comments: true
difficulty: Easy
rating: 1298
source: Weekly Contest 531 Q1
---

<!-- problem:start -->

# [4134. K-Step Array Simulation](https://leetcode.com/problems/k-step-array-simulation)

[中文文档](/solution/4100-4199/4134.K-Step%20Array%20Simulation/README.md)

## Description

<!-- description:start -->

<p>You are given an integer array <code>nums</code> of length <code>n</code> and an integer <code>k</code>.</p>

<p>Initially, <code>updated</code> is a copy of <code>nums</code>.</p>

<p>In each step, <code>updated</code> is modified using <code>nums</code>. For each index <code>i</code>, independently apply the following rules:</p>

<ul>
    <li>If <code>i &gt; 0</code> and <code>nums[i] &gt; nums[i - 1]</code>, increment <code>updated[i]</code> by 1.</li>
    <li>If <code>i &lt; n - 1</code> and <code>nums[i] &lt;= nums[i + 1]</code>, decrement <code>updated[i]</code> by 1.</li>
</ul>

<p>All updates are performed <strong>simultaneously</strong>, using only the values from the current array <code>nums</code> to determine the changes.</p>

<p>After computing the <code>updated</code> array for the current step, set <code>nums = updated</code> for the next step.</p>

<p>Return <code>nums</code> after <strong>exactly</strong> <code>k</code> steps.</p>
<p>&nbsp;</p>
<p><strong class="example">Example 1:</strong></p>

<div class="example-block">
<p><strong>Input:</strong> <span class="example-io">nums = [3,1,2,4,2], k = 1</span></p>

<p><strong>Output:</strong> <span class="example-io">[3,0,2,5,2]</span></p>

<p><strong>Explanation:</strong></p>

<p>Initially, <code>updated = nums = [3, 1, 2, 4, 2]</code>. The Step 1 updates are as follows:</p>

<table style="border: 1px solid black; text-align: center;">
	<tbody>
		<tr>
			<th style="border: 1px solid black;">i</th>
			<th style="border: 1px solid black;">nums[i]</th>
			<th style="border: 1px solid black;">nums[i] &gt; nums[i - 1]</th>
			<th style="border: 1px solid black;">nums[i] &lt;= nums[i + 1]</th>
			<th style="border: 1px solid black;">Change</th>
			<th style="border: 1px solid black;">updated[i]</th>
		</tr>
		<tr>
			<td style="border: 1px solid black;">0</td>
			<td style="border: 1px solid black;">3</td>
			<td style="border: 1px solid black;">No left neighbor</td>
			<td style="border: 1px solid black;">False</td>
			<td style="border: 1px solid black;">0</td>
			<td style="border: 1px solid black;">3</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">False</td>
			<td style="border: 1px solid black;">True</td>
			<td style="border: 1px solid black;">-1</td>
			<td style="border: 1px solid black;">0</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;">True</td>
			<td style="border: 1px solid black;">True</td>
			<td style="border: 1px solid black;">(+1) + (-1) = 0</td>
			<td style="border: 1px solid black;">2</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">3</td>
			<td style="border: 1px solid black;">4</td>
			<td style="border: 1px solid black;">True</td>
			<td style="border: 1px solid black;">False</td>
			<td style="border: 1px solid black;">+1</td>
			<td style="border: 1px solid black;">5</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">4</td>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;">False</td>
			<td style="border: 1px solid black;">No right neighbor</td>
			<td style="border: 1px solid black;">0</td>
			<td style="border: 1px solid black;">2</td>
		</tr>
	</tbody>
</table>

<p>After Step 1, <code>nums = updated = [3, 0, 2, 5, 2]</code>. Since <code>k = 1</code>, we return <code>[3, 0, 2, 5, 2]</code>.</p>
</div>

<p><strong class="example">Example 2:</strong></p>

<div class="example-block">
<p><strong>Input:</strong> <span class="example-io">nums = [1,1,2,2], k = 2</span></p>

<p><strong>Output:</strong> <span class="example-io">[-1,-1,2,2]</span></p>

<p><strong>Explanation:</strong></p>

<p>Initially, <code>updated = nums = [1, 1, 2, 2]</code>. The Step 1 updates are as follows:</p>

<table style="border: 1px solid black; text-align: center;">
	<tbody>
		<tr>
			<th style="border: 1px solid black;">i</th>
			<th style="border: 1px solid black;">nums[i]</th>
			<th style="border: 1px solid black;">nums[i] &gt; nums[i - 1]</th>
			<th style="border: 1px solid black;">nums[i] &lt;= nums[i + 1]</th>
			<th style="border: 1px solid black;">Change</th>
			<th style="border: 1px solid black;">updated[i]</th>
		</tr>
		<tr>
			<td style="border: 1px solid black;">0</td>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">No left neighbor</td>
			<td style="border: 1px solid black;">True</td>
			<td style="border: 1px solid black;">-1</td>
			<td style="border: 1px solid black;">0</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">False</td>
			<td style="border: 1px solid black;">True</td>
			<td style="border: 1px solid black;">-1</td>
			<td style="border: 1px solid black;">0</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;">True</td>
			<td style="border: 1px solid black;">True</td>
			<td style="border: 1px solid black;">(+1) + (-1) = 0</td>
			<td style="border: 1px solid black;">2</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">3</td>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;">False</td>
			<td style="border: 1px solid black;">No right neighbor</td>
			<td style="border: 1px solid black;">0</td>
			<td style="border: 1px solid black;">2</td>
		</tr>
	</tbody>
</table>

<p>After Step 1, <code>nums = updated = [0, 0, 2, 2]</code>. The Step 2 updates are as follows:</p>

<table style="border: 1px solid black; text-align: center;">
	<tbody>
		<tr>
			<th style="border: 1px solid black;">i</th>
			<th style="border: 1px solid black;">nums[i]</th>
			<th style="border: 1px solid black;">nums[i] &gt; nums[i - 1]</th>
			<th style="border: 1px solid black;">nums[i] &lt;= nums[i + 1]</th>
			<th style="border: 1px solid black;">Change</th>
			<th style="border: 1px solid black;">updated[i]</th>
		</tr>
		<tr>
			<td style="border: 1px solid black;">0</td>
			<td style="border: 1px solid black;">0</td>
			<td style="border: 1px solid black;">No left neighbor</td>
			<td style="border: 1px solid black;">True</td>
			<td style="border: 1px solid black;">-1</td>
			<td style="border: 1px solid black;">-1</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">0</td>
			<td style="border: 1px solid black;">False</td>
			<td style="border: 1px solid black;">True</td>
			<td style="border: 1px solid black;">-1</td>
			<td style="border: 1px solid black;">-1</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;">True</td>
			<td style="border: 1px solid black;">True</td>
			<td style="border: 1px solid black;">(+1) + (-1) = 0</td>
			<td style="border: 1px solid black;">2</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">3</td>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;">False</td>
			<td style="border: 1px solid black;">No right neighbor</td>
			<td style="border: 1px solid black;">0</td>
			<td style="border: 1px solid black;">2</td>
		</tr>
	</tbody>
</table>

<p>After Step 2, <code>nums = updated = [-1, -1, 2, 2]</code>. Since <code>k = 2</code>, we return <code>[-1, -1, 2, 2]</code>.</p>
</div>

<p>&nbsp;</p>
<p><strong>Constraints:</strong></p>

<ul>
	<li><code>2 &lt;= n == nums.length &lt;= 100</code></li>
	<li><code>1 &lt;= nums[i] &lt;= 100</code></li>
	<li><code>1 &lt;= k &lt;= 100</code></li>
</ul>

<!-- description:end -->

## Solutions

<!-- solution:start -->

### Solution 1: Simulation

<!-- thinking:start -->

> **Thinking**
>
> Both $n$ and $k$ are at most $100$, so performing the steps exactly as stated is enough.
>
> In one step, every change depends on the neighbors from before that step. Writing into $\textit{nums}$ directly would make a right-hand comparison read a value that was already changed.
>
> Comparisons therefore stay on the current $\textit{nums}$, and the increments are stored in the copy $\textit{updated}$. A value greater than its left neighbor gains $1$, and a value that is not greater than its right neighbor loses $1$. Both changes can apply together.
>
> $\textit{updated}$ starts as a copy of $\textit{nums}$. Each later step only adds the new changes, then copies the result back to $\textit{nums}$, so the next comparison uses the previous step.

<!-- thinking:end -->

Copy $\textit{nums}$ into $\textit{updated}$, then repeat the update for $k$ steps.

Each step reads only the current $\textit{nums}$. For index $i$, if $i>0$ and $\textit{nums}[i]>\textit{nums}[i-1]$, add $1$ to $\textit{updated}[i]$. If $i<n-1$ and $\textit{nums}[i]\le\textit{nums}[i+1]$, subtract $1$ from $\textit{updated}[i]$. The two conditions can both hold. After the step, replace $\textit{nums}$ with a copy of $\textit{updated}$. $\textit{updated}$ keeps that result, and the next step continues from it.

The time complexity is $O(nk)$, and the space complexity is $O(n)$, where $n$ is the length of the array and $k$ is the number of steps.

<!-- tabs:start -->

#### Python3

```python
class Solution:
    def simulateArray(self, nums: list[int], k: int) -> list[int]:
        updated = nums[:]
        n = len(nums)
        for _ in range(k):
            for i in range(n):
                if i > 0 and nums[i] > nums[i - 1]:
                    updated[i] += 1
                if i < n - 1 and nums[i] <= nums[i + 1]:
                    updated[i] -= 1
            nums = updated[:]
        return nums
```

#### Java

```java
class Solution {
    public int[] simulateArray(int[] nums, int k) {
        int[] updated = nums.clone();
        int n = nums.length;
        for (int t = 0; t < k; t++) {
            for (int i = 0; i < n; i++) {
                if (i > 0 && nums[i] > nums[i - 1]) {
                    updated[i]++;
                }
                if (i < n - 1 && nums[i] <= nums[i + 1]) {
                    updated[i]--;
                }
            }
            nums = updated.clone();
        }
        return nums;
    }
}
```

#### C++

```cpp
class Solution {
public:
    vector<int> simulateArray(vector<int>& nums, int k) {
        vector<int> updated = nums;
        int n = nums.size();
        for (int t = 0; t < k; t++) {
            for (int i = 0; i < n; i++) {
                if (i > 0 && nums[i] > nums[i - 1]) {
                    updated[i]++;
                }
                if (i < n - 1 && nums[i] <= nums[i + 1]) {
                    updated[i]--;
                }
            }
            nums = updated;
        }
        return nums;
    }
};
```

#### Go

```go
func simulateArray(nums []int, k int) []int {
	updated := slices.Clone(nums)
	n := len(nums)
	for t := 0; t < k; t++ {
		for i, x := range nums {
			if i > 0 && x > nums[i-1] {
				updated[i]++
			}
			if i < n-1 && x <= nums[i+1] {
				updated[i]--
			}
		}
		nums = slices.Clone(updated)
	}
	return nums
}
```

#### TypeScript

```ts
function simulateArray(nums: number[], k: number): number[] {
    let updated = [...nums];
    const n = nums.length;
    for (let t = 0; t < k; t++) {
        for (let i = 0; i < n; i++) {
            if (i > 0 && nums[i] > nums[i - 1]) {
                updated[i]++;
            }
            if (i < n - 1 && nums[i] <= nums[i + 1]) {
                updated[i]--;
            }
        }
        nums = [...updated];
    }
    return nums;
}
```

<!-- tabs:end -->

<!-- solution:end -->

<!-- problem:end -->
