---
comments: true
difficulty: 困难
rating: 2532
source: 第 418 场周赛 Q4
tags:
    - 数组
    - 哈希表
    - 数学
    - 二分查找
    - 组合数学
    - 计数
    - 最大公约数
    - 数论
    - 前缀和
    - 欧几里得算法
---

<!-- problem:start -->

# [3312. 查询排序后的最大公约数](https://leetcode.cn/problems/sorted-gcd-pair-queries)

[English Version](/solution/3300-3399/3312.Sorted%20GCD%20Pair%20Queries/README_EN.md)

## 题目描述

<!-- description:start -->

<p>给你一个长度为 <code>n</code>&nbsp;的整数数组&nbsp;<code>nums</code>&nbsp;和一个整数数组&nbsp;<code>queries</code>&nbsp;。</p>

<p><code>gcdPairs</code>&nbsp;表示数组 <code>nums</code>&nbsp;中所有满足 <code>0 &lt;= i &lt; j &lt; n</code>&nbsp;的数对 <code>(nums[i], nums[j])</code> 的 <span data-keyword="gcd-function">最大公约数</span> <strong>升序</strong>&nbsp;排列构成的数组。</p>

<p>对于每个查询&nbsp;<code>queries[i]</code>&nbsp;，你需要找到&nbsp;<code>gcdPairs</code>&nbsp;中下标为&nbsp;<code>queries[i]</code>&nbsp;的元素。</p>

<p>请你返回一个整数数组&nbsp;<code>answer</code>&nbsp;，其中&nbsp;<code>answer[i]</code>&nbsp;是&nbsp;<code>gcdPairs[queries[i]]</code>&nbsp;的值。</p>

<p><code>gcd(a, b)</code>&nbsp;表示 <code>a</code>&nbsp;和 <code>b</code>&nbsp;的 <strong>最大公约数</strong>&nbsp;。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [2,3,4], queries = [0,2,2]</span></p>

<p><span class="example-io"><b>输出：</b>[1,2,2]</span></p>

<p><strong>解释：</strong></p>

<p><code>gcdPairs = [gcd(nums[0], nums[1]), gcd(nums[0], nums[2]), gcd(nums[1], nums[2])] = [1, 2, 1]</code>.</p>

<p>升序排序后得到&nbsp;<code>gcdPairs = [1, 1, 2]</code>&nbsp;。</p>

<p>所以答案为&nbsp;<code>[gcdPairs[queries[0]], gcdPairs[queries[1]], gcdPairs[queries[2]]] = [1, 2, 2]</code>&nbsp;。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [4,4,2,1], queries = [5,3,1,0]</span></p>

<p><span class="example-io"><b>输出：</b>[4,2,1,1]</span></p>

<p><strong>解释：</strong></p>

<p><code>gcdPairs</code>&nbsp;升序排序后得到&nbsp;<code>[1, 1, 1, 2, 2, 4]</code>&nbsp;。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [2,2], queries = [0,0]</span></p>

<p><span class="example-io"><b>输出：</b>[2,2]</span></p>

<p><b>解释：</b></p>

<p><code>gcdPairs = [2]</code>&nbsp;。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= n == nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 5 * 10<sup>4</sup></code></li>
	<li><code>1 &lt;= queries.length &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;= queries[i] &lt; n * (n - 1) / 2</code></li>
</ul>

<!-- description:end -->

## 解法

<!-- solution:start -->

### 方法一：预处理 + 前缀和 + 二分查找

<!-- thinking:start -->

> **思考**
>
> 询问的是所有无序对 GCD 升序后的第 $q$ 项。 $n \le 10^5$，不能枚举数对。
>
> 对数论计数可先算「GCD 为 $i$ 的倍数」再容斥：倍数个数为 $v$ 时先加 $v(v-1)/2$，再从大到小减去 $\textit{cntG}[2i],\textit{cntG}[3i],\ldots$，得到恰为 $i$ 的对数。
>
> 对 $\textit{cntG}$ 做前缀和后，每个询问二分第一个超过 $q$ 的位置即为答案。

<!-- thinking:end -->

我们可以预处理得到数组 $\textit{nums}$ 中的所有数对的最大公约数的出现次数，记录在数组 $\textit{cntG}$ 中。然后，我们计算数组 $\textit{cntG}$ 的前缀和。最后，对于每个查询，我们可以通过二分查找在数组 $\textit{cntG}$ 中找到第一个大于 $\textit{queries}[i]$ 的元素的下标，即为答案。

我们用 $mx$ 表示数组 $\textit{nums}$ 中的最大值，用 $\textit{cnt}$ 记录数组 $\textit{nums}$ 中每个数的出现次数。我们用 $\textit{cntG}[i]$ 表示数组 $\textit{nums}$ 中最大公约数等于 $i$ 的数对个数。为了计算 $\textit{cntG}[i]$，我们可以按照以下步骤进行：

1. 计算数组 $\textit{nums}$ 中 $i$ 的倍数的出现次数 $v$，那么从这些元素中任选两个元素组成的数对一定满足最大公约数是 $i$ 的倍数，即 $\textit{cntG}[i]$ 需要增加 $v \times (v - 1) / 2$；
1. 我们需要排除最大公约数是 $i$ 的倍数且大于 $i$ 的数对，因此，对于 $i$ 的倍数 $j$，我们需要减去 $\textit{cntG}[j]$。

以上需要我们从大到小遍历 $i$，这样才能保证我们在计算 $\textit{cntG}[i]$ 时已经计算了所有的 $\textit{cntG}[j]$。

最后，我们计算数组 $\textit{cntG}$ 的前缀和，然后对于每个查询，我们可以通过二分查找在数组 $\textit{cntG}$ 中找到第一个大于 $\textit{queries}[i]$ 的元素的下标，即为答案。

时间复杂度 $O(n + (M + q) \log M)$，空间复杂度 $O(M)$。其中 $n$ 和 $M$ 分别是数组 $\textit{nums}$ 的长度和最大值，而 $q$ 是查询的数量。

<!-- tabs:start -->

#### Python3

```python
class Solution:
    def gcdValues(self, nums: list[int], queries: list[int]) -> list[int]:
        mx = max(nums)
        cnt = Counter(nums)
        cnt_g = [0] * (mx + 1)
        for i in range(mx, 0, -1):
            v = 0
            for j in range(i, mx + 1, i):
                v += cnt[j]
                cnt_g[i] -= cnt_g[j]
            cnt_g[i] += v * (v - 1) // 2
        s = list(accumulate(cnt_g))
        return [bisect_right(s, q) for q in queries]
```

#### Java

```java
class Solution {
    public int[] gcdValues(int[] nums, long[] queries) {
        int mx = Arrays.stream(nums).max().getAsInt();
        int[] cnt = new int[mx + 1];
        long[] cntG = new long[mx + 1];
        for (int x : nums) {
            ++cnt[x];
        }
        for (int i = mx; i > 0; --i) {
            int v = 0;
            for (int j = i; j <= mx; j += i) {
                v += cnt[j];
                cntG[i] -= cntG[j];
            }
            cntG[i] += 1L * v * (v - 1) / 2;
        }
        for (int i = 2; i <= mx; ++i) {
            cntG[i] += cntG[i - 1];
        }
        int m = queries.length;
        int[] ans = new int[m];
        for (int i = 0; i < m; ++i) {
            ans[i] = search(cntG, queries[i]);
        }
        return ans;
    }

    private int search(long[] nums, long x) {
        int n = nums.length;
        int l = 0, r = n;
        while (l < r) {
            int mid = l + r >> 1;
            if (nums[mid] > x) {
                r = mid;
            } else {
                l = mid + 1;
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
    vector<int> gcdValues(vector<int>& nums, vector<long long>& queries) {
        int mx = ranges::max(nums);
        vector<int> cnt(mx + 1);
        vector<long long> cntG(mx + 1);
        for (int x : nums) {
            ++cnt[x];
        }
        for (int i = mx; i; --i) {
            long long v = 0;
            for (int j = i; j <= mx; j += i) {
                v += cnt[j];
                cntG[i] -= cntG[j];
            }
            cntG[i] += 1LL * v * (v - 1) / 2;
        }
        for (int i = 2; i <= mx; ++i) {
            cntG[i] += cntG[i - 1];
        }
        vector<int> ans;
        for (auto&& q : queries) {
            ans.push_back(upper_bound(cntG.begin(), cntG.end(), q) - cntG.begin());
        }
        return ans;
    }
};
```

#### Go

```go
func gcdValues(nums []int, queries []int64) (ans []int) {
	mx := slices.Max(nums)
	cnt := make([]int, mx+1)
	cntG := make([]int, mx+1)
	for _, x := range nums {
		cnt[x]++
	}
	for i := mx; i > 0; i-- {
		var v int
		for j := i; j <= mx; j += i {
			v += cnt[j]
			cntG[i] -= cntG[j]
		}
		cntG[i] += v * (v - 1) / 2
	}
	for i := 2; i <= mx; i++ {
		cntG[i] += cntG[i-1]
	}
	for _, q := range queries {
		ans = append(ans, sort.SearchInts(cntG, int(q)+1))
	}
	return
}
```

#### TypeScript

```ts
function gcdValues(nums: number[], queries: number[]): number[] {
    const maxValue = Math.max(...nums);

    const freq: number[] = Array(maxValue + 1).fill(0);

    for (const num of nums) {
        freq[num]++;
    }

    const count: number[] = Array(maxValue + 1).fill(0);

    for (let gcdValue = maxValue; gcdValue >= 1; gcdValue--) {
        let total = 0;

        for (let multiple = gcdValue; multiple <= maxValue; multiple += gcdValue) {
            total += freq[multiple];
        }

        let pairs = (total * (total - 1)) / 2;

        for (let multiple = 2 * gcdValue; multiple <= maxValue; multiple += gcdValue) {
            pairs -= count[multiple];
        }

        count[gcdValue] = pairs;
    }

    const prefix: number[] = [];
    const values: number[] = [];

    let sum = 0;

    for (let gcdValue = 1; gcdValue <= maxValue; gcdValue++) {
        if (count[gcdValue] > 0) {
            sum += count[gcdValue];
            prefix.push(sum);
            values.push(gcdValue);
        }
    }

    const result: number[] = [];

    for (const query of queries) {
        const target = query + 1;

        let left = 0;
        let right = prefix.length;

        while (left < right) {
            const mid = Math.floor((left + right) / 2);

            if (prefix[mid] < target) {
                left = mid + 1;
            } else {
                right = mid;
            }
        }

        result.push(values[left]);
    }

    return result;
}
```

#### JavaScript

```js
/**
 * @param {number[]} nums
 * @param {number[]} queries
 * @return {number[]}
 */
var gcdValues = function (nums, queries) {
    const maxValue = Math.max(...nums);

    const freq = Array(maxValue + 1).fill(0);

    for (const num of nums) {
        freq[num]++;
    }

    const count = Array(maxValue + 1).fill(0);

    for (let gcdValue = maxValue; gcdValue >= 1; gcdValue--) {
        let total = 0;

        for (let multiple = gcdValue; multiple <= maxValue; multiple += gcdValue) {
            total += freq[multiple];
        }

        let pairs = (total * (total - 1)) / 2;

        for (let multiple = 2 * gcdValue; multiple <= maxValue; multiple += gcdValue) {
            pairs -= count[multiple];
        }

        count[gcdValue] = pairs;
    }

    const prefix = [];
    const values = [];

    let sum = 0;

    for (let gcdValue = 1; gcdValue <= maxValue; gcdValue++) {
        if (count[gcdValue] > 0) {
            sum += count[gcdValue];
            prefix.push(sum);
            values.push(gcdValue);
        }
    }

    const result = [];

    for (const query of queries) {
        const target = query + 1;

        let left = 0;
        let right = prefix.length;

        while (left < right) {
            const mid = Math.floor((left + right) / 2);

            if (prefix[mid] < target) {
                left = mid + 1;
            } else {
                right = mid;
            }
        }

        result.push(values[left]);
    }

    return result;
};
```

#### C#

```cs
public class Solution {
    public int[] GcdValues(int[] nums, long[] queries) {
        int m = nums.Max();
        long[] cnt = new long[m + 1];
        foreach (int num in nums) {
            cnt[num]++;
        }
        for (int i = 1; i <= m; i++) {
            for (int j = i * 2; j <= m; j += i) {
                cnt[i] += cnt[j];
            }
        }
        for (int i = 1; i <= m; i++) {
            cnt[i] = cnt[i] * (cnt[i] - 1) / 2;
        }
        for (int i = m; i >= 1; i--) {
            for (int j = i * 2; j <= m; j += i) {
                cnt[i] -= cnt[j];
            }
        }
        for (int i = 1; i <= m; i++) {
            cnt[i] += cnt[i - 1];
        }
        int[] ans = new int[queries.Length];
        for (int k = 0; k < queries.Length; k++) {
            long q = queries[k] + 1;
            int left = 1, right = m;
            while (left < right) {
                int mid = (left + right) / 2;
                if (cnt[mid] >= q) {
                    right = mid;
                } else {
                    left = mid + 1;
                }
            }
            ans[k] = left;
        }
        return ans;
    }
}
```

<!-- tabs:end -->

<!-- solution:end -->

<!-- problem:end -->
