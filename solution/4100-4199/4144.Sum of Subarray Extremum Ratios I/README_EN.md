---
comments: true
difficulty: Easy
rating: 1454
source: Biweekly Contest 198 Q1
---

<!-- problem:start -->

# [4144. Sum of Subarray Extremum Ratios I](https://leetcode.com/problems/sum-of-subarray-extremum-ratios-i)

[中文文档](/solution/4100-4199/4144.Sum%20of%20Subarray%20Extremum%20Ratios%20I/README.md)

## Description

<!-- description:start -->

<p>You are given an integer array <code>nums</code>.</p>

<p>For a <strong>subarray</strong>, let:</p>

<ul>
	<li><code>mx</code> be the <strong>maximum</strong> value of the subarray.</li>
	<li><code>mn</code> be the <strong>minimum</strong> value of the subarray.</li>
</ul>

<p>The <strong>extremum ratio</strong> of a subarray is defined as <code>mx / mn</code>, where the division is performed <strong>exactly</strong> without rounding. For example, <code>3 / 2 = 1.5</code> and <code>7 / 4 = 1.75</code>.</p>

<p>Return the sum of the <strong>extremum ratios</strong> of all subarrays of <code>nums</code>.</p>

<p>Answers within <code>10<sup>-5</sup></code> of the actual answer will be accepted. Standard 64-bit floating-point types, such as <code>double</code> in C++ and Java, <code>Number</code> in JavaScript, and <code>float</code> in Python, provide sufficient precision to meet this tolerance.</p>

<p>A <strong>subarray</strong> is a contiguous, non-empty sequence of elements within an array.</p>

<p>&nbsp;</p>
<p><strong class="example">Example 1:</strong></p>

<div class="example-block">
<p><strong>Input:</strong> <span class="example-io">nums = [1,3,2]</span></p>

<p><strong>Output:</strong> <span class="example-io">10.50000</span></p>

<p><strong>Explanation:</strong></p>

<table style="border: 1px solid black; text-align: center;">
	<tbody>
		<tr>
			<th style="border: 1px solid black;">Subarray</th>
			<th style="border: 1px solid black;">Values</th>
			<th style="border: 1px solid black;">Maximum Value</th>
			<th style="border: 1px solid black;">Minimum Value</th>
			<th style="border: 1px solid black;">Extremum Ratio</th>
		</tr>
		<tr>
			<td style="border: 1px solid black;">nums[0..0]</td>
			<td style="border: 1px solid black;">[1]</td>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">1 / 1 = 1</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">nums[0..1]</td>
			<td style="border: 1px solid black;">[1, 3]</td>
			<td style="border: 1px solid black;">3</td>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">3 / 1 = 3</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">nums[0..2]</td>
			<td style="border: 1px solid black;">[1, 3, 2]</td>
			<td style="border: 1px solid black;">3</td>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">3 / 1 = 3</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">nums[1..1]</td>
			<td style="border: 1px solid black;">[3]</td>
			<td style="border: 1px solid black;">3</td>
			<td style="border: 1px solid black;">3</td>
			<td style="border: 1px solid black;">3 / 3 = 1</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">nums[1..2]</td>
			<td style="border: 1px solid black;">[3, 2]</td>
			<td style="border: 1px solid black;">3</td>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;">3 / 2 = 1.5</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">nums[2..2]</td>
			<td style="border: 1px solid black;">[2]</td>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;">2 / 2 = 1</td>
		</tr>
	</tbody>
</table>

<p>The sum of the extremum ratios of all 6 subarrays is <code>1 + 3 + 3 + 1 + 1.5 + 1 = 10.5</code>.</p>
</div>

<p><strong class="example">Example 2:</strong></p>

<div class="example-block">
<p><strong>Input:</strong> <span class="example-io">nums = [3,7]</span></p>

<p><strong>Output:</strong> <span class="example-io">4.33333</span></p>

<p><strong>Explanation:</strong></p>

<table style="border: 1px solid black; text-align: center;">
	<tbody>
		<tr>
			<th style="border: 1px solid black;">Subarray</th>
			<th style="border: 1px solid black;">Values</th>
			<th style="border: 1px solid black;">Maximum Value</th>
			<th style="border: 1px solid black;">Minimum Value</th>
			<th style="border: 1px solid black;">Extremum Ratio</th>
		</tr>
		<tr>
			<td style="border: 1px solid black;">nums[0..0]</td>
			<td style="border: 1px solid black;">[3]</td>
			<td style="border: 1px solid black;">3</td>
			<td style="border: 1px solid black;">3</td>
			<td style="border: 1px solid black;">3 / 3 = 1</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">nums[0..1]</td>
			<td style="border: 1px solid black;">[3, 7]</td>
			<td style="border: 1px solid black;">7</td>
			<td style="border: 1px solid black;">3</td>
			<td style="border: 1px solid black;">7 / 3 &asymp; 2.33333</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">nums[1..1]</td>
			<td style="border: 1px solid black;">[7]</td>
			<td style="border: 1px solid black;">7</td>
			<td style="border: 1px solid black;">7</td>
			<td style="border: 1px solid black;">7 / 7 = 1</td>
		</tr>
	</tbody>
</table>

<p>The sum of the extremum ratios of all 3 subarrays is <code>1 + 7 / 3 + 1 &asymp; 4.33333</code>.</p>
</div>

<p><strong class="example">Example 3:</strong></p>

<div class="example-block">
<p><strong>Input:</strong> <span class="example-io">nums = [6,6,6,6,6]</span></p>

<p><strong>Output:</strong> <span class="example-io">15.00000</span></p>

<p><strong>Explanation:</strong></p>

<ul>
	<li>
	<p>All 15 subarrays have a maximum value of 6 and a minimum value of 6. Thus, each subarray has an extremum ratio of <code>6 / 6 = 1</code>.</p>
	</li>
	<li>
	<p>Therefore, the sum of the extremum ratios of all subarrays is 15.</p>
	</li>
</ul>
</div>

<p>&nbsp;</p>
<p><strong>Constraints:</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 100</code></li>
	<li><code>1 &lt;= nums[i] &lt;= 100</code></li>
</ul>

<!-- description:end -->

## Solutions

<!-- solution:start -->

### Solution 1: Enumeration

<!-- thinking:start -->

> **Thinking**
>
> $n$ is at most $100$, so there are only $O(n^2)$ subarrays. After fixing the left endpoint, extending the right endpoint and keeping the running maximum and minimum yields the next extremum ratio in amortized $O(1)$ time.
>
> Every value lies in $[1,100]$, so the maximum can start at $0$ and the minimum can start at $100$. Each extension adds $\textit{mx}/\textit{mn}$ to the answer.
>
> Every subarray is visited once, and floating-point arithmetic is accurate enough for the $10^{-5}$ tolerance.

<!-- thinking:end -->

We enumerate the left endpoint $i$ of a subarray and extend the right endpoint $j$ from $i$ onward. During the extension we maintain the maximum $\textit{mx}$ and the minimum $\textit{mn}$ of the current interval, and add $\textit{mx}/\textit{mn}$ to the answer.

The time complexity is $O(n^2)$, and the space complexity is $O(1)$. Here $n$ is the length of the array.

<!-- tabs:start -->

#### Python3

```python
class Solution:
    def extremumRatioSum(self, nums: list[int]) -> float:
        ans = 0
        n = len(nums)
        for i in range(n):
            mx, mn = 0, 100
            for j in range(i, n):
                mx = max(mx, nums[j])
                mn = min(mn, nums[j])
                ans += mx / mn
        return ans
```

#### Java

```java
class Solution {
    public double extremumRatioSum(int[] nums) {
        double ans = 0;
        int n = nums.length;
        for (int i = 0; i < n; i++) {
            int mx = 0, mn = 100;
            for (int j = i; j < n; j++) {
                mx = Math.max(mx, nums[j]);
                mn = Math.min(mn, nums[j]);
                ans += (double) mx / mn;
            }
        }
        return ans;
    }
}
```

#### C++

```cpp
class Solution {
public:
    double extremumRatioSum(vector<int>& nums) {
        double ans = 0;
        int n = nums.size();
        for (int i = 0; i < n; i++) {
            int mx = 0, mn = 100;
            for (int j = i; j < n; j++) {
                mx = max(mx, nums[j]);
                mn = min(mn, nums[j]);
                ans += (double) mx / mn;
            }
        }
        return ans;
    }
};
```

#### Go

```go
func extremumRatioSum(nums []int) float64 {
	ans := 0.0
	n := len(nums)
	for i := 0; i < n; i++ {
		mx, mn := 0, 100
		for j := i; j < n; j++ {
			mx = max(mx, nums[j])
			mn = min(mn, nums[j])
			ans += float64(mx) / float64(mn)
		}
	}
	return ans
}
```

#### TypeScript

```ts
function extremumRatioSum(nums: number[]): number {
    let ans = 0;
    const n = nums.length;
    for (let i = 0; i < n; i++) {
        let [mx, mn] = [0, 100];
        for (let j = i; j < n; j++) {
            mx = Math.max(mx, nums[j]);
            mn = Math.min(mn, nums[j]);
            ans += mx / mn;
        }
    }
    return ans;
}
```

<!-- tabs:end -->

<!-- solution:end -->

<!-- problem:end -->
