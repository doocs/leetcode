---
comments: true
difficulty: 中等
rating: 1506
source: 第 532 场周赛 Q2
---

<!-- problem:start -->

# [4140. 统计数位和相等且满足下标间距的数对](https://leetcode.cn/problems/count-pairs-with-equal-digit-sum-and-index-gap)

[English Version](/solution/4100-4199/4140.Count%20Pairs%20With%20Equal%20Digit%20Sum%20and%20Index%20Gap/README_EN.md)

## 题目描述

<!-- description:start -->

<p>给你一个长度为 <code>n</code> 的整数数组 <code>nums</code> 和一个整数 <code>d</code>。</p>

<p>如果下标对 <code>(i, j)</code> 满足以下条件，则称它是&nbsp;<strong>有效</strong>&nbsp;下标对：</p>

<ul>
	<li><code>0 &lt;= i &lt; j &lt;&nbsp;n</code></li>
	<li><code>j - i &gt;= d</code></li>
	<li><code>nums[i]</code> 和 <code>nums[j]</code> 的数位和相等。</li>
</ul>

<p>返回有效下标对的 <strong>数量</strong>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [12,21,30,3], d = 1</span></p>

<p><strong>输出：</strong> <span class="example-io">6</span></p>

<p><strong>解释：</strong></p>

<p><code>nums</code> 中各元素的数位和依次为 <code>[3, 3, 3, 3]</code>。</p>

<p>如果下标对 <code>(i, j)</code> 对应的两个元素的数位和相等，且 <code>j - i &gt;= 1</code>，则该下标对是有效下标对。</p>

<p>有效下标对如下：</p>

<ul>
	<li>当 <code>i = 0</code> 时，有 <code>(0, 1)</code>、<code>(0, 2)</code>、<code>(0, 3)</code></li>
	<li>当 <code>i = 1</code> 时，有 <code>(1, 2)</code>、<code>(1, 3)</code></li>
	<li>当 <code>i = 2</code> 时，有 <code>(2, 3)</code></li>
</ul>

<p>因此，答案为 6。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [13,23,5,31], d = 2</span></p>

<p><strong>输出：</strong> <span class="example-io">1</span></p>

<p><strong>解释：</strong></p>

<p><code>nums</code> 中各元素的数位和依次为 <code>[4, 5, 5, 4]</code>。</p>

<p>如果下标对 <code>(i, j)</code> 对应的两个元素的数位和相等，且 <code>j - i &gt;= 2</code>，则该下标对是有效下标对。</p>

<p>唯一有效下标对是 <code>(0, 3)</code>。因此，答案为 1。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [5], d = 1</span></p>

<p><strong>输出：</strong> <span class="example-io">0</span></p>

<p><strong>解释：</strong></p>

<p>由于数组中只有一个元素，不存在满足 <code>0 &lt;= i &lt; j &lt; n</code> 的下标对 <code>(i, j)</code>。</p>

<p>因此，答案为 0。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n == nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
	<li><code>1 &lt;= d &lt;= n</code></li>
</ul>

<!-- description:end -->

## 解法

<!-- solution:start -->

### 方法一：哈希表 + 二分查找

<!-- thinking:start -->

> **思考**
>
> $n$ 达到 $10^5$，两两检查会超时。有效数对只要求数位和相同，并且右端点比左端点至少大 $d$。
>
> 不超过 $10^9$ 的数位和至多是 $81$。按数位和分组后，从左到右扫描，每组下标按出现顺序递增。
>
> 扫描到右端点 $i$ 时，组里已经出现的下标都小于 $i$。其中不超过 $i-d$ 的那些，间距至少为 $d$，也就是严格小于 $i-d+1$。
>
> 有序列表上二分第一个不小于 $i-d+1$ 的位置，它左边的个数就是以 $i$ 为右端点的新数对。统计完再把 $i$ 追加进去。

<!-- thinking:end -->

从左到右扫描。对 $\textit{nums}[i]$ 求数位和 $y$，在哈希表中取出数位和为 $y$ 的下标列表。列表按插入顺序递增。

二分查找第一个大于等于 $i-d+1$ 的位置。该位置左边的下标都满足不超过 $i-d$，与 $i$ 的间距至少为 $d$，把这个个数累加进答案。当前下标 $i$ 本身不小于 $i-d+1$，不会被计进去。然后再把 $i$ 追加到列表末尾。

时间复杂度 $O(n\log n)$，空间复杂度 $O(n)$。其中 $n$ 是数组长度。

<!-- tabs:start -->

#### Python3

```python
class Solution:
    def countPairs(self, nums: list[int], d: int) -> int:
        ans = 0
        g = defaultdict(list)
        for i, x in enumerate(nums):
            y = 0
            while x:
                y += x % 10
                x //= 10
            g[y].append(i)
            j = bisect_left(g[y], i - d + 1)
            ans += j
        return ans
```

#### Java

```java
class Solution {
    public long countPairs(int[] nums, int d) {
        long ans = 0;
        Map<Integer, List<Integer>> g = new HashMap<>();
        for (int i = 0; i < nums.length; i++) {
            int x = nums[i];
            int y = 0;
            while (x > 0) {
                y += x % 10;
                x /= 10;
            }
            List<Integer> list = g.computeIfAbsent(y, k -> new ArrayList<>());
            list.add(i);
            int j = Collections.binarySearch(list, i - d + 1);
            if (j < 0) {
                j = -j - 1;
            }
            ans += j;
        }
        return ans;
    }
}
```

#### C++

```cpp
class Solution {
public:
    long long countPairs(vector<int>& nums, int d) {
        long long ans = 0;
        unordered_map<int, vector<int>> g;
        for (int i = 0; i < (int)nums.size(); i++) {
            int x = nums[i];
            int y = 0;
            while (x > 0) {
                y += x % 10;
                x /= 10;
            }
            auto& list = g[y];
            list.push_back(i);
            int j = lower_bound(list.begin(), list.end(), i - d + 1) - list.begin();
            ans += j;
        }
        return ans;
    }
};
```

#### Go

```go
func countPairs(nums []int, d int) int64 {
	var ans int64 = 0
	g := make(map[int][]int)
	for i, x := range nums {
		y := 0
		for x > 0 {
			y += x % 10
			x /= 10
		}
		g[y] = append(g[y], i)
		list := g[y]
		j := sort.SearchInts(list, i-d+1)
		ans += int64(j)
	}
	return ans
}
```

#### TypeScript

```ts
function countPairs(nums: number[], d: number): number {
    let ans = 0;
    const g = new Map<number, number[]>();
    for (let i = 0; i < nums.length; i++) {
        let x = nums[i];
        let y = 0;
        while (x > 0) {
            y += x % 10;
            x = Math.floor(x / 10);
        }
        let list = g.get(y);
        if (!list) {
            list = [];
            g.set(y, list);
        }
        list.push(i);
        const j = _.sortedIndex(list, i - d + 1);
        ans += j;
    }
    return ans;
}
```

<!-- tabs:end -->

<!-- solution:end -->

<!-- problem:end -->
