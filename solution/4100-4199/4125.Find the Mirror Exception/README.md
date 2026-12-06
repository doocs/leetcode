---
comments: true
difficulty: 简单
rating: 1265
source: 第 530 场周赛 Q1
---

<!-- problem:start -->

# [4125. 找出镜像例外](https://leetcode.cn/problems/find-the-mirror-exception)

[English Version](/solution/4100-4199/4125.Find%20the%20Mirror%20Exception/README_EN.md)

## 题目描述

<!-- description:start -->

<p>给你一个整数数组 <code>nums</code>。</p>

<p>如果将 <code>nums</code> 中某个整数的各位数字反转（忽略反转后的前导零）后，得到的整数不在 <code>nums</code> 中，那么该整数是一个 <strong>镜像例外</strong>。</p>

<p>返回镜像例外的 <strong>值</strong>。如果不存在镜像例外，则返回 -1。</p>

<p>题目保证，在 <code>nums</code> 中<strong>至多</strong>有一个值是镜像异常的，即使该值出现多次。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [19,18,18,18,91]</span></p>

<p><strong>输出：</strong> <span class="example-io">18</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li><code>nums</code> 中不同的整数有 18、19 和 91。</li>
	<li>19 反转后得到 91，91 在 <code>nums</code> 中。</li>
	<li>91 反转后得到 19，19 在 <code>nums</code> 中。</li>
	<li>18 反转后得到 81，81 不在 <code>nums</code> 中。</li>
	<li>因此，18 是镜像例外。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [7]</span></p>

<p><strong>输出：</strong> <span class="example-io">-1</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>7 反转后仍为 7，7 在 <code>nums</code> 中。</li>
	<li>因此，不存在镜像例外，返回 -1。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 100</code></li>
	<li><code>1 &lt;= nums[i] &lt;= 100</code></li>
	<li>题目保证，按 <strong>不同的值</strong> 计，nums 中 <strong>至多</strong> 有一个镜像例外。</li>
</ul>

<!-- description:end -->

## 解法

<!-- solution:start -->

### 方法一：哈希表

<!-- thinking:start -->

> **思考**
>
> $n$ 不超过 $100$，每个数也不超过 $100$。对每个数反转后再线性扫描数组，判断反转值是否出现，时间上也能通过。
>
> 扫描只为了回答同一个问题：反转后的整数在不在 $\textit{nums}$ 里。同一组数会被反复遍历。
>
> 把全部数值放进哈希集合后，存在性查询与数组长度无关。题目保证不同的镜像例外至多一个，第一次找不到就可以返回。
>
> 因此先建集合，再按输入顺序逐个反转。集合记下所有原值，取余和整除只负责生成当前数的反转值。

<!-- thinking:end -->

我们先把 $\textit{nums}$ 中的整数放入哈希集合。随后按原顺序枚举每个整数 $x$，用 $t$ 保存 $x$，反复把 $t$ 的末位接到 $y$ 的末尾，再令 $t$ 整除 $10$，直到 $t$ 变为 $0$，得到忽略前导零后的反转值 $y$。若 $y$ 不在集合中，则 $x$ 就是镜像例外，直接返回。若每个数的反转值都在集合中，返回 $-1$。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是数组长度。每个数至多三位，反转可以看成常数时间。

<!-- tabs:start -->

#### Python3

```python
class Solution:
    def findMirrorException(self, nums: list[int]) -> int:
        st = set(nums)
        for x in nums:
            y, t = 0, x
            t = x
            while t:
                y = y * 10 + t % 10
                t //= 10
            if y not in st:
                return x
        return -1
```

#### Java

```java
class Solution {
    public int findMirrorException(int[] nums) {
        Set<Integer> st = new HashSet<>();
        for (int x : nums) {
            st.add(x);
        }
        for (int x : nums) {
            int y = 0, t = x;
            while (t > 0) {
                y = y * 10 + t % 10;
                t /= 10;
            }
            if (!st.contains(y)) {
                return x;
            }
        }
        return -1;
    }
}
```

#### C++

```cpp
class Solution {
public:
    int findMirrorException(vector<int>& nums) {
        unordered_set<int> st(nums.begin(), nums.end());
        for (int x : nums) {
            int y = 0, t = x;
            while (t) {
                y = y * 10 + t % 10;
                t /= 10;
            }
            if (!st.count(y)) {
                return x;
            }
        }
        return -1;
    }
};
```

#### Go

```go
func findMirrorException(nums []int) int {
	st := make(map[int]bool)
	for _, x := range nums {
		st[x] = true
	}
	for _, x := range nums {
		y, t := 0, x
		for t > 0 {
			y = y*10 + t%10
			t /= 10
		}
		if !st[y] {
			return x
		}
	}
	return -1
}
```

#### TypeScript

```ts
function findMirrorException(nums: number[]): number {
    const st = new Set(nums);
    for (const x of nums) {
        let y = 0;
        let t = x;
        while (t > 0) {
            y = y * 10 + (t % 10);
            t = Math.floor(t / 10);
        }
        if (!st.has(y)) {
            return x;
        }
    }
    return -1;
}
```

<!-- tabs:end -->

<!-- solution:end -->

<!-- problem:end -->
