---
comments: true
difficulty: 中等
rating: 1848
source: 第 530 场周赛 Q3
---

<!-- problem:start -->

# [4127. 最大广告牌收益](https://leetcode.cn/problems/maximum-billboard-revenue)

[English Version](/solution/4100-4199/4127.Maximum%20Billboard%20Revenue/README_EN.md)

## 题目描述

<!-- description:start -->

<p>给你一个&nbsp;<strong>严格递增&nbsp;</strong>的整数数组 <code>positions</code>，其中 <code>positions[i]</code> 是城市 <code>i</code> 在一条直线上的位置，以及一个整数数组 <code>revenue</code>，其中 <code>revenue[i]</code> 是在城市 <code>i</code> 建造普通广告牌所能获得的收益。</p>

<p>同时给你两个整数 <code>gap</code> 和 <code>boost</code>。</p>

<p>你可以在每个城市&nbsp;<strong>最多&nbsp;</strong>建造一个广告牌。任意两个广告牌之间的距离必须&nbsp;<strong>至少&nbsp;</strong>为 <code>gap</code>，其中城市 <code>i</code> 和城市 <code>j</code> 之间的距离为 <code>abs(positions[i] - positions[j])</code>。</p>

<p>你&nbsp;<strong>最多&nbsp;</strong>可以将其中一个建造的广告牌设为&nbsp;<strong>数字广告牌&nbsp;</strong>。在城市 <code>i</code> 的数字广告牌可以获得 <code>boost * revenue[i]</code> 的收益，而不是 <code>revenue[i]</code>，但它与任何其他广告牌之间的距离必须&nbsp;<strong>至少&nbsp;</strong>为 <code>2 * gap</code>。</p>

<p>返回所能获得的&nbsp;<strong>最大&nbsp;</strong>总收益。</p>

<p>如果一个数组的每个元素都&nbsp;<strong>严格大于&nbsp;</strong>它&nbsp;<strong>前一个&nbsp;</strong>元素（如果存在），则称该数组是&nbsp;<strong>严格递增&nbsp;</strong>的。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">positions = [1,5,9], revenue = [2,3,4], gap = 4, boost = 2</span></p>

<p><strong>输出:</strong> <span class="example-io">10</span></p>

<p><strong>解释:</strong></p>

<ul>
	<li>在 <code>positions[2] = 9</code> 建造一个数字广告牌，获得收益 <code>boost * revenue[2] = 2 * 4 = 8</code>。</li>
	<li>其他所有广告牌必须距离它至少 <code>2 * gap = 8</code>：
	<ul>
		<li><code>positions[2] - positions[1] = 9 - 5 = 4</code>，小于 8，因此不在该城市建广告牌。</li>
		<li><code>positions[2] - positions[0] = 9 - 1 = 8</code>，可以建造广告牌。</li>
	</ul>
	</li>
	<li>在 <code>positions[0] = 1</code> 建造一个普通广告牌，获得收益 <code>revenue[0] = 2</code>。</li>
	<li>总收益为 <code>8 + 2 = 10</code>。</li>
</ul>
</div>

<p><strong class="example">示例 2:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">positions = [1,3,5], revenue = [2,6,3], gap = 2, boost = 2</span></p>

<p><strong>输出:</strong> <span class="example-io">12</span></p>

<p><strong>解释:</strong></p>

<ul>
	<li>在 <code>positions[1] = 3</code> 建造一个数字广告牌，获得收益 <code>boost * revenue[1] = 2 * 6 = 12</code>。</li>
	<li>其他所有广告牌必须距离它至少 <code>2 * gap = 4</code>：
	<ul>
		<li><code>positions[1] - positions[0] = 3 - 1 = 2</code>，小于 4，因此不在该城市建广告牌。</li>
		<li><code>positions[2] - positions[1] = 5 - 3 = 2</code>，小于 4，因此不在该城市建广告牌。</li>
	</ul>
	</li>
	<li>总收益为 12，来自这单个广告牌。</li>
</ul>
</div>

<p><strong class="example">示例 3:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">positions = [1,3,5], revenue = [2,3,2], gap = 2, boost = 2</span></p>

<p><strong>输出:</strong> <span class="example-io">7</span></p>

<p><strong>解释:</strong></p>

<ul>
	<li>在所有三个城市都建造普通广告牌，这是允许的，因为不需要数字广告牌：
	<ul>
		<li><code>positions[1] - positions[0] = 3 - 1 = 2</code>，至少为 <code>gap = 2</code>。</li>
		<li><code>positions[2] - positions[1] = 5 - 3 = 2</code>，至少为 <code>gap = 2</code>。</li>
	</ul>
	</li>
	<li>总收益为 <code>2 + 3 + 2 = 7</code>。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>1 &lt;= positions.length == revenue.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= positions[i], revenue[i] &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= gap, boost &lt;= 10<sup>5</sup></code></li>
	<li><code>positions</code> 按严格递增顺序排序</li>
</ul>

<!-- description:end -->

## 解法

<!-- solution:start -->

### 方法一：动态规划 + 二分查找

<!-- thinking:start -->

> **思考**
>
> $n$ 达到 $10^5$。每座城市都向前线性寻找上一块合法广告牌，再枚举数字广告牌的位置，是 $O(n^2)$，无法通过。
>
> 每次扫描只为了找到距离刚好跨过阈值的那个下标。 $\textit{positions}$ 严格递增，这个下标可以由二分直接给出。
>
> 只放普通广告牌时，选中城市 $i$ 的方案只与阈值外侧那段前缀或后缀的最优方案有关。数字广告牌一旦放在 $i$，左右禁区之外的两段互不重叠，而且彼此距离至少为 $4 \times \textit{gap}$，普通间距自动满足。
>
> 前缀转移只依赖更早的前缀，后缀转移只依赖更晚的后缀，所以 $\textit{left}$ 从左往右填， $\textit{right}$ 从右往左填。数字牌的两侧直接读取这两段结果，枚举放在它们算完之后。

<!-- thinking:end -->

我们先只考虑普通广告牌，要求任意两块的距离至少为 $\textit{gap}$。令 $\textit{left}[i+1]$ 表示城市 $0..i$ 上的最大收益， $\textit{right}[i]$ 表示城市 $i..n-1$ 上的最大收益，空区间记为 $0$。

从左到右处理城市 $i$。不选它时沿用 $\textit{left}[i]$。选它时，左侧广告牌的位置不能大于 $\textit{positions}[i]-\textit{gap}$。坐标都是整数，可用城市就是位置严格小于 $\textit{positions}[i]-\textit{gap}+1$ 的那些。二分得到第一个不小于这个值的下标 $k$，对应前缀 $0..k-1$ 的最优收益是 $\textit{left}[k]$。因此 $\textit{left}[i+1]=\max(\textit{left}[i],\textit{left}[k]+\textit{revenue}[i])$。

从右到左做对称的转移。选中城市 $i$ 时，右侧从第一个位置不小于 $\textit{positions}[i]+\textit{gap}$ 的下标 $k$ 接上，即 $\textit{right}[i]=\max(\textit{right}[i+1],\textit{revenue}[i]+\textit{right}[k])$。

一块数字广告牌都不放时，答案是 $\textit{left}[n]$。

把城市 $i$ 设为数字广告牌，收益改为 $\textit{boost}\times\textit{revenue}[i]$，其余广告牌与它的距离至少为 $2 \times \textit{gap}$。左侧用到位置不超过 $\textit{positions}[i]-2 \times \textit{gap}$ 的城市，二分得到下标 $l$ 后取 $\textit{left}[l]$。右侧从位置不小于 $\textit{positions}[i]+2 \times \textit{gap}$ 的下标 $r$ 取 $\textit{right}[r]$。这两段之间至少相距 $4 \times \textit{gap}$，普通广告牌的间距已经满足。枚举 $i$，用 $\textit{left}[l]+\textit{boost}\times\textit{revenue}[i]+\textit{right}[r]$ 更新答案。

时间复杂度 $O(n\log n)$，空间复杂度 $O(n)$。其中 $n$ 是城市个数。

<!-- tabs:start -->

#### Python3

```python
class Solution:
    def maxRevenue(
        self, positions: list[int], revenue: list[int], gap: int, boost: int
    ) -> int:
        n = len(positions)
        left = [0] * (n + 1)
        right = [0] * (n + 1)

        for i, pos in enumerate(positions):
            k = bisect_left(positions, pos - gap + 1)
            left[i + 1] = max(left[i], left[k] + revenue[i])

        for i in range(n - 1, -1, -1):
            k = bisect_left(positions, positions[i] + gap)
            right[i] = max(right[i + 1], revenue[i] + right[k])

        ans = left[n]
        for i, pos in enumerate(positions):
            l = bisect_left(positions, pos - gap * 2 + 1)
            r = bisect_left(positions, pos + gap * 2)
            ans = max(ans, left[l] + boost * revenue[i] + right[r])

        return ans
```

#### Java

```java
class Solution {
    public long maxRevenue(int[] positions, int[] revenue, int gap, int boost) {
        int n = positions.length;
        long[] left = new long[n + 1];
        long[] right = new long[n + 1];

        for (int i = 0; i < n; i++) {
            int k = lowerBound(positions, positions[i] - gap + 1);
            left[i + 1] = Math.max(left[i], left[k] + revenue[i]);
        }

        for (int i = n - 1; i >= 0; i--) {
            int k = lowerBound(positions, positions[i] + gap);
            right[i] = Math.max(right[i + 1], revenue[i] + right[k]);
        }

        long ans = left[n];
        for (int i = 0; i < n; i++) {
            int l = lowerBound(positions, positions[i] - gap * 2 + 1);
            int r = lowerBound(positions, positions[i] + gap * 2);
            ans = Math.max(ans, left[l] + (long) boost * revenue[i] + right[r]);
        }
        return ans;
    }

    private int lowerBound(int[] nums, int target) {
        int l = 0, r = nums.length;
        while (l < r) {
            int mid = l + (r - l) / 2;
            if (nums[mid] < target) {
                l = mid + 1;
            } else {
                r = mid;
            }
        }
        return l;
    }
}
```

#### C++

```cpp
class Solution {
public:
    long long maxRevenue(vector<int>& positions, vector<int>& revenue, int gap, int boost) {
        int n = positions.size();
        vector<long long> left(n + 1), right(n + 1);

        for (int i = 0; i < n; i++) {
            int k = lower_bound(positions.begin(), positions.end(), positions[i] - gap + 1) - positions.begin();
            left[i + 1] = max(left[i], left[k] + revenue[i]);
        }

        for (int i = n - 1; i >= 0; i--) {
            int k = lower_bound(positions.begin(), positions.end(), positions[i] + gap) - positions.begin();
            right[i] = max(right[i + 1], revenue[i] + right[k]);
        }

        long long ans = left[n];
        for (int i = 0; i < n; i++) {
            int l = lower_bound(positions.begin(), positions.end(), positions[i] - gap * 2 + 1) - positions.begin();
            int r = lower_bound(positions.begin(), positions.end(), positions[i] + gap * 2) - positions.begin();
            ans = max(ans, left[l] + (long long) boost * revenue[i] + right[r]);
        }
        return ans;
    }
};
```

#### Go

```go
func maxRevenue(positions []int, revenue []int, gap int, boost int) int64 {
	n := len(positions)
	left := make([]int64, n+1)
	right := make([]int64, n+1)

	for i, pos := range positions {
		k := sort.SearchInts(positions, pos-gap+1)
		left[i+1] = max(left[i], left[k]+int64(revenue[i]))
	}

	for i := n - 1; i >= 0; i-- {
		k := sort.SearchInts(positions, positions[i]+gap)
		right[i] = max(right[i+1], int64(revenue[i])+right[k])
	}

	ans := left[n]
	for i, pos := range positions {
		l := sort.SearchInts(positions, pos-gap*2+1)
		r := sort.SearchInts(positions, pos+gap*2)
		ans = max(ans, left[l]+int64(boost)*int64(revenue[i])+right[r])
	}
	return ans
}
```

#### TypeScript

```ts
function maxRevenue(positions: number[], revenue: number[], gap: number, boost: number): number {
    const n = positions.length;
    const left = new Array(n + 1).fill(0);
    const right = new Array(n + 1).fill(0);

    for (let i = 0; i < n; i++) {
        const k = _.sortedIndex(positions, positions[i] - gap + 1);
        left[i + 1] = Math.max(left[i], left[k] + revenue[i]);
    }

    for (let i = n - 1; i >= 0; i--) {
        const k = _.sortedIndex(positions, positions[i] + gap);
        right[i] = Math.max(right[i + 1], revenue[i] + right[k]);
    }

    let ans = left[n];
    for (let i = 0; i < n; i++) {
        const l = _.sortedIndex(positions, positions[i] - gap * 2 + 1);
        const r = _.sortedIndex(positions, positions[i] + gap * 2);
        ans = Math.max(ans, left[l] + boost * revenue[i] + right[r]);
    }

    return ans;
}
```

<!-- tabs:end -->

<!-- solution:end -->

<!-- problem:end -->
