---
comments: true
difficulty: 中等
rating: 1762
source: 第 531 场周赛 Q3
---

<!-- problem:start -->

# [4136. 使数组变为回文数组的最少操作次数](https://leetcode.cn/problems/minimum-operations-to-make-array-palindromic)

[English Version](/solution/4100-4199/4136.Minimum%20Operations%20to%20Make%20Array%20Palindromic/README_EN.md)

## 题目描述

<!-- description:start -->

<p>给你一个整数数组 <code>nums</code>。</p>

<p>你可以执行下述操作 <strong>任意</strong> 次（包括零次）：</p>

<ul>
	<li>选择两个整数 <code>x</code> 和 <code>y</code>，将 <code>nums</code> 中所有值为 <code>x</code> 的元素替换为 <code>y</code>。</li>
</ul>

<p>返回将 <code>nums</code> 变成 <strong>回文数组</strong> 所需的 <strong>最少</strong>操作次数。</p>

<p>如果一个数组从左到右和从右到左读取的结果相同，则称它为 <strong>回文数组</strong>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,2,3,3,1,4]</span></p>

<p><strong>输出：</strong> <span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<p>以下是一种将 <code>nums</code> 变成回文数组的操作序列：</p>

<ul>
	<li>选择 <code>x = 1</code> 和 <code>y = 4</code>，将 <code>nums</code> 变为 <code>[4, 2, 3, 3, 4, 4]</code>。</li>
	<li>选择 <code>x = 2</code> 和 <code>y = 4</code>，将 <code>nums</code> 变为 <code>[4, 4, 3, 3, 4, 4]</code>，这是一个回文数组。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,2,3,4,5]</span></p>

<p><strong>输出：</strong> <span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<p>以下是一种将 <code>nums</code> 变成回文数组的操作序列：</p>

<ul>
	<li>选择 <code>x = 1</code> 和 <code>y = 5</code>，将 <code>nums</code> 变为 <code>[5, 2, 3, 4, 5]</code>。</li>
	<li>选择 <code>x = 4</code> 和 <code>y = 2</code>，将 <code>nums</code> 变为 <code>[5, 2, 3, 2, 5]</code>，这是一个回文数组。</li>
</ul>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [3,4,3]</span></p>

<p><strong>输出：</strong> <span class="example-io">0</span></p>

<p><strong>解释：</strong></p>

<p><code>nums</code> 已经是一个回文数组。</p>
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

### 方法一：并查集

<!-- thinking:start -->

> **思考**
>
> $n$ 达到 $10^5$，数值达到 $10^9$。一次操作会把某个值的全部出现都改掉，按位置单独替换和这个效果对不上。
>
> 回文只要求每一对对称位置最终相等。操作改的是数值本身，一个数值要么整组保留，要么整组换成另一个数值。
>
> 因此 $\textit{nums}[i]$ 与 $\textit{nums}[n-1-i]$ 不相等时，这两个值必须变成同一个值。要求可以传递，连在一起的值形成一个连通块。块里有 $s$ 个不同的值，就需要 $s-1$ 次替换。已经相等的对称位置不产生新的要求。
>
> 用并查集记录这些值。一对位置的两个根不同就合并，并计一次操作；根相同说明它们已经在同一个块里。数值太大，父节点放在哈希表中，查找时做路径压缩。奇数长度的正中间没有配对，循环只处理 $n/2$ 对。

<!-- thinking:end -->

回文要求下标 $i$ 与 $n-1-i$ 最终相等。一次操作把某个值的全部出现改成另一个值，所以要合并的是数值。

从两端向中间扫描。若 $\textit{nums}[i]=\textit{nums}[n-1-i]$，这一对已经满足。否则这两个值必须变成同一个值，在并查集里合并它们所在的集合。两个根不同才合并，并把答案加 $1$。同一组值被多对位置重复要求时，根已经相同，不会重复计数。一个连通块含有 $s$ 个不同的值时，合并次数恰好是 $s-1$。

时间复杂度 $O(n\alpha(n))$，空间复杂度 $O(n)$。其中 $n$ 是 $\textit{nums}$ 的长度， $\alpha$ 是阿克曼函数的反函数。

<!-- tabs:start -->

#### Python3

```python
class Solution:
    def minOperations(self, nums: list[int]) -> int:
        p = {}

        def find(x: int) -> int:
            if x not in p:
                p[x] = x
            if p[x] != x:
                p[x] = find(p[x])
            return p[x]

        ans = 0
        n = len(nums)
        for i in range(n // 2):
            x, y = nums[i], nums[n - i - 1]
            if x != y:
                px, py = find(x), find(y)
                if px != py:
                    p[px] = py
                    ans += 1
        return ans
```

#### Java

```java
class Solution {
    Map<Integer, Integer> p = new HashMap<>();

    int find(int x) {
        p.putIfAbsent(x, x);
        if (p.get(x) != x) {
            p.put(x, find(p.get(x)));
        }
        return p.get(x);
    }

    public int minOperations(int[] nums) {
        int ans = 0, n = nums.length;
        for (int i = 0; i < n / 2; i++) {
            int x = nums[i], y = nums[n - i - 1];
            if (x != y) {
                int px = find(x), py = find(y);
                if (px != py) {
                    p.put(px, py);
                    ans++;
                }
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
    int minOperations(vector<int>& nums) {
        unordered_map<int, int> p;

        auto find = [&](this auto&& find, int x) -> int {
            if (!p.count(x)) {
                p[x] = x;
            }
            if (p[x] != x) {
                p[x] = find(p[x]);
            }
            return p[x];
        };

        int ans = 0, n = nums.size();
        for (int i = 0; i < n / 2; i++) {
            int x = nums[i], y = nums[n - i - 1];
            if (x != y) {
                int px = find(x), py = find(y);
                if (px != py) {
                    p[px] = py;
                    ans++;
                }
            }
        }
        return ans;
    }
};
```

#### Go

```go
func minOperations(nums []int) int {
	p := map[int]int{}

	var find func(int) int
	find = func(x int) int {
		if _, ok := p[x]; !ok {
			p[x] = x
		}
		if p[x] != x {
			p[x] = find(p[x])
		}
		return p[x]
	}

	ans, n := 0, len(nums)
	for i := 0; i < n/2; i++ {
		x, y := nums[i], nums[n-i-1]
		if x != y {
			px, py := find(x), find(y)
			if px != py {
				p[px] = py
				ans++
			}
		}
	}
	return ans
}
```

#### TypeScript

```ts
function minOperations(nums: number[]): number {
    const p = new Map<number, number>();

    const find = (x: number): number => {
        if (!p.has(x)) {
            p.set(x, x);
        }
        if (p.get(x) !== x) {
            p.set(x, find(p.get(x)!));
        }
        return p.get(x)!;
    };

    let ans = 0;
    const n = nums.length;
    for (let i = 0; i < n / 2; i++) {
        const x = nums[i],
            y = nums[n - i - 1];
        if (x !== y) {
            const px = find(x),
                py = find(y);
            if (px !== py) {
                p.set(px, py);
                ans++;
            }
        }
    }
    return ans;
}
```

<!-- tabs:end -->

<!-- solution:end -->

<!-- problem:end -->
