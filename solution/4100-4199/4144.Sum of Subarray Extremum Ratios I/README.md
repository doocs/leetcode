---
comments: true
difficulty: 简单
rating: 1454
source: 第 198 场双周赛 Q1
---

<!-- problem:start -->

# [4144. 子数组极值比之和 I](https://leetcode.cn/problems/sum-of-subarray-extremum-ratios-i)

[English Version](/solution/4100-4199/4144.Sum%20of%20Subarray%20Extremum%20Ratios%20I/README_EN.md)

## 题目描述

<!-- description:start -->

<p>给你一个整数数组 <code>nums</code>。</p>

<p>对于一个 <strong>子数组</strong>，设：</p>

<ul>
	<li><code>mx</code> 为子数组的 <strong>最大值</strong>。</li>
	<li><code>mn</code> 为子数组的 <strong>最小值</strong>。</li>
</ul>

<p>子数组的 <strong>极值比</strong> 定义为 <code>mx / mn</code>，其中除法是 <strong>精确</strong> 执行的，不进行四舍五入。例如，<code>3 / 2 = 1.5</code> 且 <code>7 / 4 = 1.75</code>。</p>

<p>返回 <code>nums</code> 所有子数组的 <strong>极值比</strong> 之和。</p>

<p>与真实答案误差在 <code>10<sup>-5</sup></code> 以内的答案将被接受。标准的 64 位浮点数类型（如 C++ 和 Java 中的 <code>double</code>，JavaScript 中的 <code>Number</code>，以及 Python 中的 <code>float</code>）具有足够的精度来满足此误差范围。</p>

<p><strong>子数组</strong> 是数组中连续且非空的元素序列。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,3,2]</span></p>

<p><strong>输出：</strong> <span class="example-io">10.50000</span></p>

<p><strong>解释：</strong></p>

<table style="border: 1px solid black; text-align: center;">
	<tbody>
		<tr>
			<th style="border: 1px solid black;">子数组</th>
			<th style="border: 1px solid black;">元素</th>
			<th style="border: 1px solid black;">最大值</th>
			<th style="border: 1px solid black;">最小值</th>
			<th style="border: 1px solid black;">极值比</th>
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

<p>所有 6 个子数组的极值比之和为 <code>1 + 3 + 3 + 1 + 1.5 + 1 = 10.5</code>。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [3,7]</span></p>

<p><strong>输出：</strong> <span class="example-io">4.33333</span></p>

<p><strong>解释：</strong></p>

<table style="border: 1px solid black; text-align: center;">
	<tbody>
		<tr>
			<th style="border: 1px solid black;">子数组</th>
			<th style="border: 1px solid black;">元素</th>
			<th style="border: 1px solid black;">最大值</th>
			<th style="border: 1px solid black;">最小值</th>
			<th style="border: 1px solid black;">极值比</th>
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
			<td style="border: 1px solid black;">7 / 3 ≈ 2.33333</td>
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

<p>所有 3 个子数组的极值比之和为 <code>1 + 7 / 3 + 1 ≈ 4.33333</code>。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [6,6,6,6,6]</span></p>

<p><strong>输出：</strong> <span class="example-io">15.00000</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>
	<p>所有 15 个子数组的最大值均为 6，最小值也均为 6。因此，每个子数组的极值比为 <code>6 / 6 = 1</code>。</p>
	</li>
	<li>
	<p>因此，所有子数组的极值比之和为 15。</p>
	</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 100</code></li>
	<li><code>1 &lt;= nums[i] &lt;= 100</code></li>
</ul>

<!-- description:end -->

## 解法

<!-- solution:start -->

### 方法一：枚举

<!-- thinking:start -->

> **思考**
>
> $n$ 不超过 $100$，全部子数组只有 $O(n^2)$ 个。固定左端点后向右扩展，同步维护当前最大值和最小值，就能在均摊 $O(1)$ 时间内得到新子数组的极值比。
>
> 题目保证 $\textit{nums}[i]$ 落在 $[1,100]$，因此最大值可以从 $0$ 起步，最小值可以从 $100$ 起步。每扩展一步，把 $\textit{mx}/\textit{mn}$ 累加进答案。
>
> 每个子数组恰好被访问一次，浮点精度也满足 $10^{-5}$ 的误差要求。

<!-- thinking:end -->

我们枚举子数组的左端点 $i$，再从 $i$ 向右扩展右端点 $j$。扩展过程中维护区间的最大值 $\textit{mx}$ 与最小值 $\textit{mn}$，并把 $\textit{mx}/\textit{mn}$ 累加到答案中。

时间复杂度 $O(n^2)$，空间复杂度 $O(1)$。其中 $n$ 是数组长度。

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
