---
comments: true
difficulty: 中等
rating: 1522
source: 第 533 场周赛 Q2
---

<!-- problem:start -->

# [4149. 子数组极值比之和 III](https://leetcode.cn/problems/sum-of-subarray-extremum-ratios-iii)

[English Version](/solution/4100-4199/4149.Sum%20of%20Subarray%20Extremum%20Ratios%20III/README_EN.md)

## 题目描述

<!-- description:start -->

<p>给你一个整数数组 <code>nums</code>。</p>

<p>对于一个 <strong>子数组</strong>，记：</p>

<ul>
	<li><code>mn</code> 为该子数组的 <strong>最小值</strong>。</li>
	<li><code>mx</code> 为该子数组的 <strong>最大值</strong>。</li>
</ul>

<p>子数组的 <strong>极值比</strong> 定义为 <code>mn / mx</code>，其中除法结果 <strong>向下取整</strong>。例如，<code>2 / 5 = 0</code>，<code>4 / 4 = 1</code>。</p>

<p>返回 <code>nums</code> 的所有子数组的 <strong>极值比</strong> 之和。</p>

<p><strong>子数组</strong> 是数组中一段连续且非空的元素序列。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [2,2,5]</span></p>

<p><strong>输出：</strong> <span class="example-io">4</span></p>

<p><strong>解释：</strong></p>

<table style="border: 1px solid black; text-align: center;">
	<tbody>
		<tr>
			<th style="border: 1px solid black;">子数组</th>
			<th style="border: 1px solid black;">元素</th>
			<th style="border: 1px solid black;">最小值</th>
			<th style="border: 1px solid black;">最大值</th>
			<th style="border: 1px solid black;">极值比</th>
		</tr>
		<tr>
			<td style="border: 1px solid black;">nums[0..0]</td>
			<td style="border: 1px solid black;">[2]</td>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;">2 / 2 = 1</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">nums[0..1]</td>
			<td style="border: 1px solid black;">[2, 2]</td>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;">2 / 2 = 1</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">nums[0..2]</td>
			<td style="border: 1px solid black;">[2, 2, 5]</td>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;">5</td>
			<td style="border: 1px solid black;">2 / 5 = 0</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">nums[1..1]</td>
			<td style="border: 1px solid black;">[2]</td>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;">2 / 2 = 1</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">nums[1..2]</td>
			<td style="border: 1px solid black;">[2, 5]</td>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;">5</td>
			<td style="border: 1px solid black;">2 / 5 = 0</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">nums[2..2]</td>
			<td style="border: 1px solid black;">[5]</td>
			<td style="border: 1px solid black;">5</td>
			<td style="border: 1px solid black;">5</td>
			<td style="border: 1px solid black;">5 / 5 = 1</td>
		</tr>
	</tbody>
</table>

<p>这 6 个子数组的极值比之和为 <code>1 + 1 + 0 + 1 + 0 + 1 = 4</code>。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [4,8]</span></p>

<p><strong>输出：</strong> <span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<table style="border: 1px solid black; text-align: center;">
	<tbody>
		<tr>
			<th style="border: 1px solid black;">子数组</th>
			<th style="border: 1px solid black;">元素</th>
			<th style="border: 1px solid black;">最小值</th>
			<th style="border: 1px solid black;">最大值</th>
			<th style="border: 1px solid black;">极值比</th>
		</tr>
		<tr>
			<td style="border: 1px solid black;">nums[0..0]</td>
			<td style="border: 1px solid black;">[4]</td>
			<td style="border: 1px solid black;">4</td>
			<td style="border: 1px solid black;">4</td>
			<td style="border: 1px solid black;">4 / 4 = 1</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">nums[0..1]</td>
			<td style="border: 1px solid black;">[4, 8]</td>
			<td style="border: 1px solid black;">4</td>
			<td style="border: 1px solid black;">8</td>
			<td style="border: 1px solid black;">4 / 8 = 0</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">nums[1..1]</td>
			<td style="border: 1px solid black;">[8]</td>
			<td style="border: 1px solid black;">8</td>
			<td style="border: 1px solid black;">8</td>
			<td style="border: 1px solid black;">8 / 8 = 1</td>
		</tr>
	</tbody>
</table>

<p>这 3 个子数组的极值比之和为 <code>1 + 0 + 1 = 2</code>。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1]</span></p>

<p><strong>输出：</strong> <span class="example-io">1</span></p>

<p><strong>解释：</strong></p>

<p>唯一的子数组是 <code>[1]</code>，其极值比为 <code>1 / 1 = 1</code>。因此，答案为 1。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
</ul>

<!-- description:end -->

## 解法

<!-- solution:start -->

### 方法一：计数相等段

<!-- thinking:start -->

> **思考**
>
> $n$ 达到 $10^5$，枚举全部子数组会超时。极值比是 $\lfloor \textit{mn}/\textit{mx}\rfloor$，而数组元素都是正整数，因此 $\textit{mn}\le \textit{mx}$。
>
> 当 $\textit{mn}=\textit{mx}$ 时，向下取整得到 $1$；当 $\textit{mn}<\textit{mx}$ 时，商小于 $1$，向下取整得到 $0$。所以答案等于所有元素全部相等的子数组个数。
>
> 这样的子数组只能落在一段连续相等的区间里。从左到右扫描时，用 $\textit{cnt}$ 记录以当前位置结尾的连续相等长度。每走到一个新位置，以它为右端点的全等子数组恰好有 $\textit{cnt}$ 个，把这个值累加即可。

<!-- thinking:end -->

由于元素均为正整数，子数组的最小值不超过最大值。向下取整后的极值比只有在最小值等于最大值时为 $1$，否则为 $0$。因此我们只需统计所有元素全部相等的子数组。

初始化答案和当前连续相等长度为 $1$，对应第一个元素构成的子数组。随后从左到右扫描：若当前元素与前一个元素相等，连续长度加一；否则连续长度重置为 $1$。每一步都把当前连续长度累加到答案中，因为以当前位置为右端点、且全部元素相等的子数组个数正好等于这段连续相等的长度。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是数组长度。

<!-- tabs:start -->

#### Python3

```python
class Solution:
    def extremumRatioSum(self, nums: list[int]) -> int:
        ans = cnt = 1
        for a, b in pairwise(nums):
            if a == b:
                cnt += 1
            else:
                cnt = 1
            ans += cnt
        return ans
```

#### Java

```java
class Solution {
    public long extremumRatioSum(int[] nums) {
        long ans = 1, cnt = 1;
        for (int i = 1; i < nums.length; i++) {
            if (nums[i - 1] == nums[i]) {
                cnt++;
            } else {
                cnt = 1;
            }
            ans += cnt;
        }
        return ans;
    }
}
```

#### C++

```cpp
class Solution {
public:
    long long extremumRatioSum(vector<int>& nums) {
        long long ans = 1, cnt = 1;
        for (auto [a, b] : nums | views::pairwise) {
            cnt = (a == b) ? cnt + 1 : 1;
            ans += cnt;
        }
        return ans;
    }
};
```

#### Go

```go
func extremumRatioSum(nums []int) int64 {
	ans, cnt := int64(1), int64(1)
	for i := 1; i < len(nums); i++ {
		if nums[i-1] == nums[i] {
			cnt++
		} else {
			cnt = 1
		}
		ans += cnt
	}
	return ans
}
```

#### TypeScript

```ts
function extremumRatioSum(nums: number[]): number {
    let [ans, cnt] = [1, 1];
    for (let i = 1; i < nums.length; i++) {
        if (nums[i - 1] === nums[i]) {
            cnt++;
        } else {
            cnt = 1;
        }
        ans += cnt;
    }
    return ans;
}
```

<!-- tabs:end -->

<!-- solution:end -->

<!-- problem:end -->
