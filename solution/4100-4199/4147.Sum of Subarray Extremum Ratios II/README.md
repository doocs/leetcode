---
comments: true
difficulty: 困难
rating: 2345
source: 第 198 场双周赛 Q4
---

<!-- problem:start -->

# [4147. 子数组极值比之和 II](https://leetcode.cn/problems/sum-of-subarray-extremum-ratios-ii)

[English Version](/solution/4100-4199/4147.Sum%20of%20Subarray%20Extremum%20Ratios%20II/README_EN.md)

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
	<li><code>1 &lt;= nums.length &lt;= 5 * 10<sup>4</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 5 * 10<sup>4</sup></code></li>
</ul>

<!-- description:end -->

## 解法

<!-- solution:start -->

### 方法一：分治

<!-- thinking:start -->

> **思考**
>
> 这一问 $n$ 达到 $5\times 10^4$，枚举子数组的 $O(n^2)$ 做法会超时。子数组的极值比只依赖区间最大值和最小值，适合按中点拆开统计。
>
> 把区间 $[l,r]$ 从中点 $\textit{mid}$ 切开后，完全落在左半或右半的子数组交给递归。剩下的是跨越中点的子数组，左端点位于 $[l,\textit{mid}]$，右端点位于 $[\textit{mid}+1,r]$。
>
> 从 $\textit{mid}$ 向左扩展时，左半最大值单调不降、最小值单调不升；从 $\textit{mid}+1$ 向右扩展时同样如此。固定左端后，右端继续向右走，跨区间的最大值和最小值只会在“由左半决定”和“由右半决定”之间切换。
>
> 用两个指针分别找到右半最大值仍不超过左半最大值、右半最小值仍不小于左半最小值的最远位置。三段区间分别对应左半完全主导、一侧主导、右半完全主导，再配合右半的前缀和，就能线性算完当前层的跨越贡献。

<!-- thinking:end -->

我们对区间 $[l,r]$ 分治。若 $l=r$，该子数组的极值比为 $1$。否则取中点 $\textit{mid}$，先递归统计左右两半内部的子数组。

接着预处理跨越中点所需的信息。从 $\textit{mid}$ 向左走到 $l$，记 $\textit{lmx}[i]$、 $\textit{lmn}[i]$ 为子数组 $[\textit{mid}-i,\textit{mid}]$ 的最大值和最小值。从 $\textit{mid}+1$ 向右走到 $r$，记 $\textit{rmx}[j]$、 $\textit{rmn}[j]$ 为子数组 $[\textit{mid}+1,\textit{mid}+1+j]$ 的最大值和最小值。再对右半预处理三个前缀：最小值的倒数和、最大值之和，以及极值比之和。

然后枚举左端扩展长度 $i$。由于左半最大值不降、最小值不升，可以用两个指针维护： $p_1$ 为满足 $\textit{lmx}[i]\ge \textit{rmx}[j]$ 的最大 $j$， $p_2$ 为满足 $\textit{lmn}[i]\le \textit{rmn}[j]$ 的最大 $j$。令 $a=\min(p_1,p_2)$， $b=\max(p_1,p_2)$。

对右端 $j\in[0,a]$，跨区间的最大值和最小值都由左半决定，贡献为 $(a+1)\times \textit{lmx}[i]/\textit{lmn}[i]$。对 $j\in[b+1,R-1]$，二者都由右半决定，贡献为对应的极值比前缀差。若 $p_2<p_1$，中间一段的最大值仍是 $\textit{lmx}[i]$，最小值是 $\textit{rmn}[j]$，贡献等于 $\textit{lmx}[i]$ 乘以这段倒数和。若 $p_1<p_2$，中间一段的最小值仍是 $\textit{lmn}[i]$，最大值是 $\textit{rmx}[j]$，贡献等于这段最大值之和除以 $\textit{lmn}[i]$。

当前层的跨越贡献加上左右递归结果，即为区间 $[l,r]$ 的答案。

时间复杂度 $O(n\log n)$，空间复杂度 $O(n)$。其中 $n$ 是数组长度。每一层分治的双指针扫描和前缀和都是线性的，递归深度为 $O(\log n)$。

<!-- tabs:start -->

#### Python3

```python
class Solution:
    def extremumRatioSum(self, nums: list[int]) -> float:
        def dfs(l: int, r: int) -> float:
            if l == r:
                return 1.0
            mid = (l + r) // 2
            L = mid - l + 1
            R = r - mid
            lmx = [0] * L
            lmn = [0] * L
            rmx = [0] * R
            rmn = [0] * R
            mx = mn = nums[mid]
            for i in range(L):
                v = nums[mid - i]
                mx = max(mx, v)
                mn = min(mn, v)
                lmx[i] = mx
                lmn[i] = mn
            mx = mn = nums[mid + 1]
            for j in range(R):
                v = nums[mid + 1 + j]
                mx = max(mx, v)
                mn = min(mn, v)
                rmx[j] = mx
                rmn[j] = mn
            inv = [0.0] * (R + 1)
            psum = [0.0] * (R + 1)
            pratio = [0.0] * (R + 1)
            for j in range(R):
                inv[j + 1] = inv[j] + 1.0 / rmn[j]
                psum[j + 1] = psum[j] + rmx[j]
                pratio[j + 1] = pratio[j] + rmx[j] / rmn[j]
            ans = 0.0
            p1 = p2 = -1
            for i in range(L):
                while p1 + 1 < R and lmx[i] >= rmx[p1 + 1]:
                    p1 += 1
                while p2 + 1 < R and lmn[i] <= rmn[p2 + 1]:
                    p2 += 1
                a = min(p1, p2)
                b = max(p1, p2)
                ans += (a + 1) * lmx[i] / lmn[i]
                ans += pratio[R] - pratio[b + 1]
                if p2 < p1:
                    ans += lmx[i] * (inv[p1 + 1] - inv[p2 + 1])
                elif p1 < p2:
                    ans += (psum[p2 + 1] - psum[p1 + 1]) / lmn[i]
            return ans + dfs(l, mid) + dfs(mid + 1, r)

        return dfs(0, len(nums) - 1)
```

#### Java

```java
class Solution {
    int[] nums;

    public double extremumRatioSum(int[] nums) {
        this.nums = nums;
        return dfs(0, nums.length - 1);
    }

    double dfs(int l, int r) {
        if (l == r) {
            return 1.0;
        }
        int mid = (l + r) / 2;
        int L = mid - l + 1;
        int R = r - mid;
        int[] lmx = new int[L];
        int[] lmn = new int[L];
        int[] rmx = new int[R];
        int[] rmn = new int[R];
        int mx = nums[mid];
        int mn = nums[mid];
        for (int i = 0; i < L; i++) {
            int v = nums[mid - i];
            mx = Math.max(mx, v);
            mn = Math.min(mn, v);
            lmx[i] = mx;
            lmn[i] = mn;
        }
        mx = mn = nums[mid + 1];
        for (int j = 0; j < R; j++) {
            int v = nums[mid + 1 + j];
            mx = Math.max(mx, v);
            mn = Math.min(mn, v);
            rmx[j] = mx;
            rmn[j] = mn;
        }
        double[] inv = new double[R + 1];
        double[] psum = new double[R + 1];
        double[] pratio = new double[R + 1];
        for (int j = 0; j < R; j++) {
            inv[j + 1] = inv[j] + 1.0 / rmn[j];
            psum[j + 1] = psum[j] + rmx[j];
            pratio[j + 1] = pratio[j] + (double) rmx[j] / rmn[j];
        }
        double ans = 0.0;
        int p1 = -1;
        int p2 = -1;
        for (int i = 0; i < L; i++) {
            while (p1 + 1 < R && lmx[i] >= rmx[p1 + 1]) {
                p1++;
            }
            while (p2 + 1 < R && lmn[i] <= rmn[p2 + 1]) {
                p2++;
            }
            int a = Math.min(p1, p2);
            int b = Math.max(p1, p2);
            ans += (a + 1) * (double) lmx[i] / lmn[i];
            ans += pratio[R] - pratio[b + 1];
            if (p2 < p1) {
                ans += lmx[i] * (inv[p1 + 1] - inv[p2 + 1]);
            } else if (p1 < p2) {
                ans += (psum[p2 + 1] - psum[p1 + 1]) / lmn[i];
            }
        }
        return ans + dfs(l, mid) + dfs(mid + 1, r);
    }
}
```

#### C++

```cpp
class Solution {
public:
    double extremumRatioSum(vector<int>& nums) {
        auto dfs = [&](this auto&& dfs, int l, int r) -> double {
            if (l == r) {
                return 1.0;
            }
            int mid = (l + r) / 2;
            int L = mid - l + 1;
            int R = r - mid;
            vector<int> lmx(L);
            vector<int> lmn(L);
            vector<int> rmx(R);
            vector<int> rmn(R);
            int mx = nums[mid];
            int mn = nums[mid];
            for (int i = 0; i < L; i++) {
                int v = nums[mid - i];
                mx = max(mx, v);
                mn = min(mn, v);
                lmx[i] = mx;
                lmn[i] = mn;
            }
            mx = mn = nums[mid + 1];
            for (int j = 0; j < R; j++) {
                int v = nums[mid + 1 + j];
                mx = max(mx, v);
                mn = min(mn, v);
                rmx[j] = mx;
                rmn[j] = mn;
            }
            vector<double> inv(R + 1);
            vector<double> psum(R + 1);
            vector<double> pratio(R + 1);
            for (int j = 0; j < R; j++) {
                inv[j + 1] = inv[j] + 1.0 / rmn[j];
                psum[j + 1] = psum[j] + rmx[j];
                pratio[j + 1] = pratio[j] + (double) rmx[j] / rmn[j];
            }
            double ans = 0.0;
            int p1 = -1;
            int p2 = -1;
            for (int i = 0; i < L; i++) {
                while (p1 + 1 < R && lmx[i] >= rmx[p1 + 1]) {
                    p1++;
                }
                while (p2 + 1 < R && lmn[i] <= rmn[p2 + 1]) {
                    p2++;
                }
                int a = min(p1, p2);
                int b = max(p1, p2);
                ans += (a + 1) * (double) lmx[i] / lmn[i];
                ans += pratio[R] - pratio[b + 1];
                if (p2 < p1) {
                    ans += lmx[i] * (inv[p1 + 1] - inv[p2 + 1]);
                } else if (p1 < p2) {
                    ans += (psum[p2 + 1] - psum[p1 + 1]) / lmn[i];
                }
            }
            return ans + dfs(l, mid) + dfs(mid + 1, r);
        };
        return dfs(0, (int) nums.size() - 1);
    }
};
```

#### Go

```go
func extremumRatioSum(nums []int) float64 {
	var dfs func(l, r int) float64
	dfs = func(l, r int) float64 {
		if l == r {
			return 1.0
		}
		mid := (l + r) / 2
		L := mid - l + 1
		R := r - mid
		lmx := make([]int, L)
		lmn := make([]int, L)
		rmx := make([]int, R)
		rmn := make([]int, R)
		mx, mn := nums[mid], nums[mid]
		for i := 0; i < L; i++ {
			v := nums[mid-i]
			mx = max(mx, v)
			mn = min(mn, v)
			lmx[i] = mx
			lmn[i] = mn
		}
		mx, mn = nums[mid+1], nums[mid+1]
		for j := 0; j < R; j++ {
			v := nums[mid+1+j]
			mx = max(mx, v)
			mn = min(mn, v)
			rmx[j] = mx
			rmn[j] = mn
		}
		inv := make([]float64, R+1)
		psum := make([]float64, R+1)
		pratio := make([]float64, R+1)
		for j := 0; j < R; j++ {
			inv[j+1] = inv[j] + 1.0/float64(rmn[j])
			psum[j+1] = psum[j] + float64(rmx[j])
			pratio[j+1] = pratio[j] + float64(rmx[j])/float64(rmn[j])
		}
		ans := 0.0
		p1, p2 := -1, -1
		for i := 0; i < L; i++ {
			for p1+1 < R && lmx[i] >= rmx[p1+1] {
				p1++
			}
			for p2+1 < R && lmn[i] <= rmn[p2+1] {
				p2++
			}
			a := min(p1, p2)
			b := max(p1, p2)
			ans += float64(a+1) * float64(lmx[i]) / float64(lmn[i])
			ans += pratio[R] - pratio[b+1]
			if p2 < p1 {
				ans += float64(lmx[i]) * (inv[p1+1] - inv[p2+1])
			} else if p1 < p2 {
				ans += (psum[p2+1] - psum[p1+1]) / float64(lmn[i])
			}
		}
		return ans + dfs(l, mid) + dfs(mid+1, r)
	}
	return dfs(0, len(nums)-1)
}
```

#### TypeScript

```ts
function extremumRatioSum(nums: number[]): number {
    const dfs = (l: number, r: number): number => {
        if (l === r) {
            return 1.0;
        }
        const mid = Math.floor((l + r) / 2);
        const L = mid - l + 1;
        const R = r - mid;
        const lmx = new Array<number>(L);
        const lmn = new Array<number>(L);
        const rmx = new Array<number>(R);
        const rmn = new Array<number>(R);
        let mx = nums[mid];
        let mn = nums[mid];
        for (let i = 0; i < L; i++) {
            const v = nums[mid - i];
            mx = Math.max(mx, v);
            mn = Math.min(mn, v);
            lmx[i] = mx;
            lmn[i] = mn;
        }
        mx = mn = nums[mid + 1];
        for (let j = 0; j < R; j++) {
            const v = nums[mid + 1 + j];
            mx = Math.max(mx, v);
            mn = Math.min(mn, v);
            rmx[j] = mx;
            rmn[j] = mn;
        }
        const inv = new Array<number>(R + 1).fill(0);
        const psum = new Array<number>(R + 1).fill(0);
        const pratio = new Array<number>(R + 1).fill(0);
        for (let j = 0; j < R; j++) {
            inv[j + 1] = inv[j] + 1.0 / rmn[j];
            psum[j + 1] = psum[j] + rmx[j];
            pratio[j + 1] = pratio[j] + rmx[j] / rmn[j];
        }
        let ans = 0.0;
        let p1 = -1;
        let p2 = -1;
        for (let i = 0; i < L; i++) {
            while (p1 + 1 < R && lmx[i] >= rmx[p1 + 1]) {
                p1++;
            }
            while (p2 + 1 < R && lmn[i] <= rmn[p2 + 1]) {
                p2++;
            }
            const a = Math.min(p1, p2);
            const b = Math.max(p1, p2);
            ans += ((a + 1) * lmx[i]) / lmn[i];
            ans += pratio[R] - pratio[b + 1];
            if (p2 < p1) {
                ans += lmx[i] * (inv[p1 + 1] - inv[p2 + 1]);
            } else if (p1 < p2) {
                ans += (psum[p2 + 1] - psum[p1 + 1]) / lmn[i];
            }
        }
        return ans + dfs(l, mid) + dfs(mid + 1, r);
    };
    return dfs(0, nums.length - 1);
}
```

<!-- tabs:end -->

<!-- solution:end -->

<!-- problem:end -->
