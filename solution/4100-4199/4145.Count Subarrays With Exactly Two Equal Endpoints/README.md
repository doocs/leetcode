---
comments: true
difficulty: 中等
rating: 1506
source: 第 198 场双周赛 Q2
---

<!-- problem:start -->

# [4145. 统计恰好两端等值子数组数目](https://leetcode.cn/problems/count-subarrays-with-exactly-two-equal-endpoints)

[English Version](/solution/4100-4199/4145.Count%20Subarrays%20With%20Exactly%20Two%20Equal%20Endpoints/README_EN.md)

## 题目描述

<!-- description:start -->

<p>给你一个整数数组 <code>nums</code>。</p>

<p>如果一个 <strong>子数组</strong> 的第一个元素和最后一个元素 <strong>相等</strong>，且该值在子数组中 <strong>恰好出现两次</strong>，则称该子数组为 <strong>有效的</strong>。</p>

<p>返回 <code>nums</code> 中 <strong>有效子数组</strong> 的数量。</p>

<p><strong>子数组</strong> 是数组中连续且 <b>非空</b> 的元素序列。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,2,1,2,1]</span></p>

<p><strong>输出：</strong> <span class="example-io">3</span></p>

<p><strong>解释：</strong></p>

<p>子数组 <code>nums[0..2] = [<strong>1</strong>, 2, <strong>1</strong>]</code>，<code>nums[1..3] = [<strong>2</strong>, 1, <strong>2</strong>]</code>，以及 <code>nums[2..4] = [<strong>1</strong>, 2, <strong>1</strong>]</code> 是有效子数组。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [2,2,2]</span></p>

<p><strong>输出：</strong> <span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<p>子数组 <code>nums[0..1] = [<strong>2</strong>, <strong>2</strong>]</code> 以及 <code>nums[1..2] = [<strong>2</strong>, <strong>2</strong>]</code> 是有效子数组。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,2,3]</span></p>

<p><strong>输出：</strong> <span class="example-io">0</span></p>

<p><strong>解释：</strong></p>

<p>不存在有效子数组。</p>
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

### 方法一：哈希表

<!-- thinking:start -->

> **思考**
>
> $n$ 达到 $10^5$，枚举全部子数组会超时。有效子数组要求两端相等，并且该值在区间内恰好出现两次。
>
> 若某个值在数组中出现 $k$ 次，只有相邻两次出现所夹的那段子数组满足条件：两端就是这两次出现，中间不再出现该值。相隔更远的两次出现，中间至少还有一次，出现次数会超过 $2$。
>
> 从左到右扫描时，某个值第一次出现不会产生新的有效子数组；之后每再出现一次，就与上一次出现构成一个有效子数组。答案等于 $n$ 减去不同元素的个数。

<!-- thinking:end -->

我们用哈希集合记录已经出现过的值。扫描 $\textit{nums}$ 时，若当前值尚未出现，就把它加入集合；若已经出现，说明它与上一次出现构成一个有效子数组，答案加一。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是数组长度。

<!-- tabs:start -->

#### Python3

```python
class Solution:
    def countSubarrays(self, nums: list[int]) -> int:
        st = set()
        ans = 0
        for x in nums:
            if x in st:
                ans += 1
            else:
                st.add(x)
        return ans
```

#### Java

```java
class Solution {
    public int countSubarrays(int[] nums) {
        Set<Integer> st = new HashSet<>();
        int ans = 0;
        for (int x : nums) {
            if (!st.add(x)) {
                ans++;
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
    int countSubarrays(vector<int>& nums) {
        unordered_set<int> st;
        int ans = 0;
        for (int x : nums) {
            if (!st.insert(x).second) {
                ans++;
            }
        }
        return ans;
    }
};
```

#### Go

```go
func countSubarrays(nums []int) int {
	st := map[int]bool{}
	ans := 0
	for _, x := range nums {
		if st[x] {
			ans++
		} else {
			st[x] = true
		}
	}
	return ans
}
```

#### TypeScript

```ts
function countSubarrays(nums: number[]): number {
    const st = new Set<number>();
    let ans = 0;
    for (const x of nums) {
        if (st.has(x)) {
            ans++;
        } else {
            st.add(x);
        }
    }
    return ans;
}
```

<!-- tabs:end -->

<!-- solution:end -->

<!-- problem:end -->
