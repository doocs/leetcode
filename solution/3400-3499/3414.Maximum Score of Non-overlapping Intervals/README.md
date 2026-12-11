---
comments: true
difficulty: 困难
rating: 2723
source: 第 431 场周赛 Q4
tags:
    - 数组
    - 二分查找
    - 动态规划
    - 排序
---

<!-- problem:start -->

# [3414. 不重叠区间的最大得分](https://leetcode.cn/problems/maximum-score-of-non-overlapping-intervals)

[English Version](/solution/3400-3499/3414.Maximum%20Score%20of%20Non-overlapping%20Intervals/README_EN.md)

## 题目描述

<!-- description:start -->

<p>给你一个二维整数数组 <code>intervals</code>，其中 <code>intervals[i] = [l<sub>i</sub>, r<sub>i</sub>, weight<sub>i</sub>]</code>。区间 <code>i</code> 的起点为 <code>l<sub>i</sub></code>，终点为 <code>r<sub>i</sub></code>，权重为 <code>weight<sub>i</sub></code>。你最多可以选择 <strong>4 个互不重叠&nbsp;</strong>的区间。所选择区间的&nbsp;<strong>得分&nbsp;</strong>定义为这些区间权重的总和。</p>

<p>返回一个至多包含 4 个下标且 <span data-keyword="lexicographically-smaller-array">字典序最小</span> 的数组，表示从 <code>intervals</code> 中选中的互不重叠且得分最大的区间。</p>

<p>如果两个区间没有任何重叠点，则称二者&nbsp;<strong>互不重叠&nbsp;</strong>。特别地，如果两个区间共享左边界或右边界，也认为二者重叠。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">intervals = [[1,3,2],[4,5,2],[1,5,5],[6,9,3],[6,7,1],[8,9,1]]</span></p>

<p><strong>输出：</strong> <span class="example-io">[2,3]</span></p>

<p><strong>解释：</strong></p>

<p>可以选择下标为 2 和 3 的区间，其权重分别为 5 和 3。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">intervals = [[5,8,1],[6,7,7],[4,7,3],[9,10,6],[7,8,2],[11,14,3],[3,5,5]]</span></p>

<p><strong>输出：</strong> <span class="example-io">[1,3,5,6]</span></p>

<p><strong>解释：</strong></p>

<p>可以选择下标为 1、3、5 和 6 的区间，其权重分别为 7、6、3 和 5。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= intervals.length &lt;= 5 * 10<sup>4</sup></code></li>
	<li><code>intervals[i].length == 3</code></li>
	<li><code>intervals[i] = [l<sub>i</sub>, r<sub>i</sub>, weight<sub>i</sub>]</code></li>
	<li><code>1 &lt;= l<sub>i</sub> &lt;= r<sub>i</sub> &lt;= 10<sup>9</sup></code></li>
	<li><code>1 &lt;= weight<sub>i</sub> &lt;= 10<sup>9</sup></code></li>
</ul>

<!-- description:end -->

## 解法

<!-- solution:start -->

### 方法一：排序 + 二分查找 + 动态规划

<!-- thinking:start -->

> **思考**
>
> 在加权区间中选出至多四个互不重叠的区间，使权重和最大，并在同分时取字典序最小的下标序列。 $n\le 5\times 10^4$，子集枚举不可行。
>
> 这是带「最多选 $4$ 个」限制的加权区间调度。按左端点排序后，下一个不冲突区间可用二分找到。
>
> 状态 $(i,k)$ 表示从第 $i$ 个区间起还能再选 $k$ 个。转移为「跳过」或「选中并跳到 $\textit{nxt}[i]$」。同时比较权重与下标序列，保证字典序最小。

<!-- thinking:end -->

我们先把区间复制出来并记下原始下标，再按左端点从小到大排序。对每个区间 $i$，用二分找到第一个左端点严格大于 $i$ 右端点的位置 $\textit{nxt}[i]$（端点重合视为重叠）。

令 $f[i][k]$ 表示从第 $i$ 个区间起最多再选 $k$ 个区间能得到的最大权重，并用 $g[i][k]$ 保存对应的字典序最小下标序列。从后往前转移：不选第 $i$ 个区间则继承 $f[i+1][k]$；选中则把原始下标插入 $g[\textit{nxt}[i]][k-1]$，并加上当前权重。取权重更大的方案，权重相同时取下标序列字典序更小者。答案为 $g[0][4]$。

时间复杂度 $O(n \log n)$，空间复杂度 $O(n)$。最多选择 $4$ 个区间，插入与比较下标序列的代价可视为常数。

<!-- tabs:start -->

#### Python3

```python
class Solution:
    def maximumWeight(self, intervals: list[list[int]]) -> list[int]:
        n = len(intervals)
        arr = [[e[0], e[1], e[2], i] for i, e in enumerate(intervals)]
        arr.sort()
        nxt = [0] * n
        for i in range(n):
            l, r = i + 1, n
            while l < r:
                mid = (l + r) >> 1
                if arr[mid][0] > arr[i][1]:
                    r = mid
                else:
                    l = mid + 1
            nxt[i] = l
        f = [[0] * 5 for _ in range(n + 1)]
        g = [[[] for _ in range(5)] for _ in range(n + 1)]
        for i in range(n - 1, -1, -1):
            for k in range(1, 5):
                s1, a1 = f[i + 1][k], g[i + 1][k]
                a2 = g[nxt[i]][k - 1][:]
                x = arr[i][3]
                j = 0
                while j < len(a2) and a2[j] < x:
                    j += 1
                a2.insert(j, x)
                s2 = f[nxt[i]][k - 1] + arr[i][2]
                if s2 > s1 or (s2 == s1 and a2 < a1):
                    f[i][k] = s2
                    g[i][k] = a2
                else:
                    f[i][k] = s1
                    g[i][k] = a1
        return g[0][4]
```

#### Java

```java
class Solution {
    public int[] maximumWeight(List<List<Integer>> intervals) {
        int n = intervals.size();
        int[][] arr = new int[n][4];
        for (int i = 0; i < n; ++i) {
            List<Integer> e = intervals.get(i);
            arr[i] = new int[] {e.get(0), e.get(1), e.get(2), i};
        }
        Arrays.sort(arr,
            (a, b) -> a[0] != b[0] ? Integer.compare(a[0], b[0]) : Integer.compare(a[1], b[1]));
        int[] nxt = new int[n];
        for (int i = 0; i < n; ++i) {
            nxt[i] = search(arr, arr[i][1], i + 1);
        }
        long[][] f = new long[n + 1][5];
        int[][][] g = new int[n + 1][5][];
        for (int k = 0; k < 5; ++k) {
            g[n][k] = new int[0];
        }
        for (int i = n - 1; i >= 0; --i) {
            g[i][0] = new int[0];
            for (int k = 1; k < 5; ++k) {
                long s1 = f[i + 1][k];
                int[] a1 = g[i + 1][k];
                long s2 = f[nxt[i]][k - 1] + arr[i][2];
                int[] a2 = insert(g[nxt[i]][k - 1], arr[i][3]);
                if (s2 > s1 || (s2 == s1 && less(a2, a1))) {
                    f[i][k] = s2;
                    g[i][k] = a2;
                } else {
                    f[i][k] = s1;
                    g[i][k] = a1;
                }
            }
        }
        return g[0][4];
    }

    private int search(int[][] arr, int x, int l) {
        int r = arr.length;
        while (l < r) {
            int mid = (l + r) >> 1;
            if (arr[mid][0] > x) {
                r = mid;
            } else {
                l = mid + 1;
            }
        }
        return l;
    }

    private int[] insert(int[] a, int x) {
        int n = a.length;
        int[] b = new int[n + 1];
        int i = 0;
        while (i < n && a[i] < x) {
            b[i] = a[i];
            ++i;
        }
        b[i] = x;
        while (i < n) {
            b[i + 1] = a[i];
            ++i;
        }
        return b;
    }

    private boolean less(int[] a, int[] b) {
        int m = Math.min(a.length, b.length);
        for (int i = 0; i < m; ++i) {
            if (a[i] != b[i]) {
                return a[i] < b[i];
            }
        }
        return a.length < b.length;
    }
}
```

#### C++

```cpp
class Solution {
public:
    vector<int> maximumWeight(vector<vector<int>>& intervals) {
        int n = intervals.size();
        vector<array<int, 4>> arr(n);
        for (int i = 0; i < n; ++i) {
            arr[i] = {intervals[i][0], intervals[i][1], intervals[i][2], i};
        }
        ranges::sort(arr);
        vector<int> nxt(n);
        for (int i = 0; i < n; ++i) {
            int l = i + 1, r = n;
            while (l < r) {
                int mid = (l + r) >> 1;
                if (arr[mid][0] > arr[i][1]) {
                    r = mid;
                } else {
                    l = mid + 1;
                }
            }
            nxt[i] = l;
        }
        vector<vector<long long>> f(n + 1, vector<long long>(5));
        vector<vector<vector<int>>> g(n + 1, vector<vector<int>>(5));
        for (int i = n - 1; i >= 0; --i) {
            for (int k = 1; k < 5; ++k) {
                long long s1 = f[i + 1][k];
                vector<int> a1 = g[i + 1][k];
                long long s2 = f[nxt[i]][k - 1] + arr[i][2];
                vector<int> a2 = g[nxt[i]][k - 1];
                a2.insert(ranges::lower_bound(a2, arr[i][3]), arr[i][3]);
                if (s2 > s1 || (s2 == s1 && a2 < a1)) {
                    f[i][k] = s2;
                    g[i][k] = move(a2);
                } else {
                    f[i][k] = s1;
                    g[i][k] = move(a1);
                }
            }
        }
        return g[0][4];
    }
};
```

#### C#

```csharp
public class Solution {
    public string LexGreaterPermutation(string s, string target) {
        int n = s.Length;
        int[] cnt = new int[26];
        for (int i = 0; i < n; i++) cnt[s[i] - 'a']++;

        int p = 0;
        while (p < n && cnt[target[p] - 'a'] > 0) {
            cnt[target[p] - 'a']--;
            p++;
        }

        for (int i = p; i >= 0; i--) {
            if (i < n) {
                int t = target[i] - 'a';
                int pick = -1;
                for (int c = t + 1; c < 26; c++) {
                    if (cnt[c] > 0) {
                        pick = c;
                        break;
                    }
                }

                if (pick != -1) {
                    char[] ans = new char[n];
                    for (int j = 0; j < i; j++) ans[j] = target[j];
                    ans[i] = (char)('a' + pick);
                    cnt[pick]--;

                    int idx = i + 1;
                    for (int c = 0; c < 26; c++) {
                        while (cnt[c]-- > 0) ans[idx++] = (char)('a' + c);
                    }
                    return new string(ans);
                }
            }
            if (i > 0) {
                cnt[target[i - 1] - 'a']++;
            }
        }

        return "";
    }
}
```

#### Go

```go
func maximumWeight(intervals [][]int) []int {
	n := len(intervals)
	arr := make([][4]int, n)
	for i, e := range intervals {
		arr[i] = [4]int{e[0], e[1], e[2], i}
	}
	sort.Slice(arr, func(i, j int) bool {
		if arr[i][0] != arr[j][0] {
			return arr[i][0] < arr[j][0]
		}
		return arr[i][1] < arr[j][1]
	})
	nxt := make([]int, n)
	for i := 0; i < n; i++ {
		l, r := i+1, n
		for l < r {
			mid := (l + r) >> 1
			if arr[mid][0] > arr[i][1] {
				r = mid
			} else {
				l = mid + 1
			}
		}
		nxt[i] = l
	}
	f := make([][5]int64, n+1)
	g := make([][5][]int, n+1)
	for i := n - 1; i >= 0; i-- {
		for k := 1; k < 5; k++ {
			s1, a1 := f[i+1][k], g[i+1][k]
			a2 := append([]int(nil), g[nxt[i]][k-1]...)
			x := arr[i][3]
			j := sort.SearchInts(a2, x)
			a2 = append(a2, 0)
			copy(a2[j+1:], a2[j:])
			a2[j] = x
			s2 := f[nxt[i]][k-1] + int64(arr[i][2])
			if s2 > s1 || (s2 == s1 && lessInts(a2, a1)) {
				f[i][k] = s2
				g[i][k] = a2
			} else {
				f[i][k] = s1
				g[i][k] = a1
			}
		}
	}
	return g[0][4]
}

func lessInts(a, b []int) bool {
	m := min(len(a), len(b))
	for i := 0; i < m; i++ {
		if a[i] != b[i] {
			return a[i] < b[i]
		}
	}
	return len(a) < len(b)
}
```

#### Rust

```rust
impl Solution {
    pub fn maximum_weight(intervals: Vec<Vec<i32>>) -> Vec<i32> {
        let n = intervals.len();
        let mut arr: Vec<[i32; 4]> = intervals
            .iter()
            .enumerate()
            .map(|(i, e)| [e[0], e[1], e[2], i as i32])
            .collect();
        arr.sort_unstable();
        let mut nxt = vec![0; n];
        for i in 0..n {
            let mut l = i + 1;
            let mut r = n;
            while l < r {
                let mid = (l + r) >> 1;
                if arr[mid][0] > arr[i][1] {
                    r = mid;
                } else {
                    l = mid + 1;
                }
            }
            nxt[i] = l;
        }
        let mut f = vec![[0i64; 5]; n + 1];
        let mut g: Vec<[Vec<i32>; 5]> = vec![Default::default(); n + 1];
        for i in (0..n).rev() {
            for k in 1..5 {
                let s1 = f[i + 1][k];
                let a1 = g[i + 1][k].clone();
                let mut a2 = g[nxt[i]][k - 1].clone();
                let x = arr[i][3];
                let j = a2.partition_point(|&v| v < x);
                a2.insert(j, x);
                let s2 = f[nxt[i]][k - 1] + arr[i][2] as i64;
                if s2 > s1 || (s2 == s1 && a2 < a1) {
                    f[i][k] = s2;
                    g[i][k] = a2;
                } else {
                    f[i][k] = s1;
                    g[i][k] = a1;
                }
            }
        }
        g[0][4].clone()
    }
}
```

#### JavaScript

```js
/**
 * @param {string} s
 * @param {string} target
 * @return {string}
 */
var lexGreaterPermutation = function (s, target) {
    const n = s.length;
    const cnt = new Int32Array(26);
    for (let i = 0; i < n; i++) cnt[s.charCodeAt(i) - 97]++;

    let p = 0;
    while (p < n) {
        const c = target.charCodeAt(p) - 97;
        if (cnt[c] === 0) break;
        cnt[c]--;
        p++;
    }

    for (let i = p; i >= 0; i--) {
        if (i < n) {
            const t = target.charCodeAt(i) - 97;
            let pick = -1;
            for (let c = t + 1; c < 26; c++) {
                if (cnt[c] > 0) {
                    pick = c;
                    break;
                }
            }

            if (pick !== -1) {
                const ans = new Uint8Array(n);
                for (let j = 0; j < i; j++) ans[j] = target.charCodeAt(j);
                ans[i] = 97 + pick;
                cnt[pick]--;

                let idx = i + 1;
                for (let c = 0; c < 26; c++) {
                    const count = cnt[c];
                    const code = 97 + c;
                    for (let k = 0; k < count; k++) ans[idx++] = code;
                }
                return String.fromCharCode(...ans);
            }
        }
        if (i > 0) {
            cnt[target.charCodeAt(i - 1) - 97]++;
        }
    }

    return '';
};
```

#### TypeScript

```ts
function lexGreaterPermutation(s: string, target: string): string {
    const n = s.length;
    const cnt = new Int32Array(26);
    for (let i = 0; i < n; i++) cnt[s.charCodeAt(i) - 97]++;

    let p = 0;
    while (p < n) {
        const c = target.charCodeAt(p) - 97;
        if (cnt[c] === 0) break;
        cnt[c]--;
        p++;
    }

    for (let i = p; i >= 0; i--) {
        if (i < n) {
            const t = target.charCodeAt(i) - 97;
            let pick = -1;
            for (let c = t + 1; c < 26; c++) {
                if (cnt[c] > 0) {
                    pick = c;
                    break;
                }
            }

            if (pick !== -1) {
                const ans = new Uint8Array(n);
                for (let j = 0; j < i; j++) ans[j] = target.charCodeAt(j);
                ans[i] = 97 + pick;
                cnt[pick]--;

                let idx = i + 1;
                for (let c = 0; c < 26; c++) {
                    const count = cnt[c];
                    const code = 97 + c;
                    for (let k = 0; k < count; k++) ans[idx++] = code;
                }
                return String.fromCharCode(...ans);
            }
        }
        if (i > 0) {
            cnt[target.charCodeAt(i - 1) - 97]++;
        }
    }

    return '';
}
```

<!-- tabs:end -->

<!-- solution:end -->

<!-- problem:end -->
