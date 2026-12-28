---
comments: true
difficulty: Medium
---

<!-- problem:start -->

# [4155. Number of Subarrays With Bitwise AND Equal to GCD I](https://leetcode.com/problems/number-of-subarrays-with-bitwise-and-equal-to-gcd-i)

[中文文档](/solution/4100-4199/4155.Number%20of%20Subarrays%20With%20Bitwise%20AND%20Equal%20to%20GCD%20I/README.md)

## Description

<!-- description:start -->

<p>You are given an integer array <code>nums</code>.</p>

<p>Return the number of <strong><span data-keyword="subarray-nonempty">subarrays</span></strong> <code>a</code> of <code>nums</code> in which the <strong>bitwise AND</strong> of all elements in <code>a</code> <strong>equals</strong> <span data-keyword="gcd-array"><code>gcd(a)</code></span>.</p>

<p>Two subarrays are <strong>different</strong> if they start or end at different indices.</p>

<p>&nbsp;</p>
<p><strong class="example">Example 1:</strong></p>

<div class="example-block">
<p><strong>Input:</strong> <span class="example-io">nums = [2,6,3]</span></p>

<p><strong>Output:</strong> <span class="example-io">4</span></p>

<p><strong>Explanation:</strong></p>

<p>The following subarrays have equal bitwise AND and GCD:</p>

<table border="1" bordercolor="#ccc" cellpadding="5" cellspacing="0" style="border-collapse:collapse">
	<thead>
		<tr>
			<th style="text-align:center;">Subarray</th>
			<th style="text-align:center;">Bitwise AND</th>
			<th style="text-align:center;">GCD</th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td style="text-align:center;">[2]</td>
			<td style="text-align:center;">2</td>
			<td style="text-align:center;">2</td>
		</tr>
		<tr>
			<td style="text-align:center;">[6]</td>
			<td style="text-align:center;">6</td>
			<td style="text-align:center;">6</td>
		</tr>
		<tr>
			<td style="text-align:center;">[3]</td>
			<td style="text-align:center;">3</td>
			<td style="text-align:center;">3</td>
		</tr>
		<tr>
			<td style="text-align:center;">[2, 6]</td>
			<td style="text-align:center;">2</td>
			<td style="text-align:center;">2</td>
		</tr>
	</tbody>
</table>

<p>Therefore, the answer is 4.</p>
</div>

<p><strong class="example">Example 2:</strong></p>

<div class="example-block">
<p><strong>Input:</strong> <span class="example-io">nums = [1,3,7]</span></p>

<p><strong>Output:</strong> <span class="example-io">5</span></p>

<p><strong>Explanation:</strong></p>

<p>The following subarrays have equal bitwise AND and GCD:</p>

<table border="1" bordercolor="#ccc" cellpadding="5" cellspacing="0" style="border-collapse:collapse">
	<thead>
		<tr>
			<th style="text-align:center;">Subarray</th>
			<th style="text-align:center;">Bitwise AND</th>
			<th style="text-align:center;">GCD</th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td style="text-align:center;">[1]</td>
			<td style="text-align:center;">1</td>
			<td style="text-align:center;">1</td>
		</tr>
		<tr>
			<td style="text-align:center;">[3]</td>
			<td style="text-align:center;">3</td>
			<td style="text-align:center;">3</td>
		</tr>
		<tr>
			<td style="text-align:center;">[7]</td>
			<td style="text-align:center;">7</td>
			<td style="text-align:center;">7</td>
		</tr>
		<tr>
			<td style="text-align:center;">[1, 3]</td>
			<td style="text-align:center;">1</td>
			<td style="text-align:center;">1</td>
		</tr>
		<tr>
			<td style="text-align:center;">[1, 3, 7]</td>
			<td style="text-align:center;">1</td>
			<td style="text-align:center;">1</td>
		</tr>
	</tbody>
</table>

<p>Therefore, the answer is 5.</p>
</div>

<p><strong class="example">Example 3:</strong></p>

<div class="example-block">
<p><strong>Input:</strong> <span class="example-io">nums = [4,4,4]</span></p>

<p><strong>Output:</strong> <span class="example-io">6</span></p>

<p><strong>Explanation:</strong></p>

<p>Since all elements are equal, every subarray has bitwise AND and GCD equal to 4. Therefore, the answer is 6.</p>
</div>

<p>&nbsp;</p>
<p><strong>Constraints:</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
</ul>

<!-- description:end -->

## Solutions

<!-- solution:start -->

### Solution 1: Enumerate the Right Endpoint

<!-- thinking:start -->

> **Thinking**
>
> $n$ reaches $10^5$, so enumerating every subarray and computing its bitwise AND and GCD is at least $O(n^2)$ and too slow.
>
> Fix the right endpoint and move the left endpoint leftward. The bitwise AND can only lose bits, so it changes $O(\log M)$ times. The GCD always becomes a divisor of the previous value, so it also changes $O(\log M)$ times. Subarrays ending at the same index therefore produce only $O(\log M)$ distinct pairs of bitwise AND and GCD.
>
> Store those pairs from the previous right endpoint together with their frequencies. After appending the current element, each pair can update its AND and GCD directly. Adjacent pairs that become identical are merged by adding their counts. The singleton subarray of the current element is inserted separately.
>
> Scan the updated groups, add the counts whose AND equals the GCD, and roll the list forward to the next right endpoint.

<!-- thinking:end -->

We enumerate the right endpoint of the subarray and keep a list $\textit{pre}$ of the subarrays that end at the previous index. Each entry is a triple $(v, g, \textit{cnt})$, where $v$ is the bitwise AND, $g$ is the GCD, and $\textit{cnt}$ is the number of subarrays that share the same pair $(v, g)$. Adjacent subarrays with the same pair have already been merged.

When the right endpoint moves to the current index, let $x$ be the current element. First insert the singleton subarray $[x]$ into a new list $\textit{cur}$ as $(x, x, 1)$. Then iterate over every triple in $\textit{pre}$ and set $v \leftarrow v \& x$ and $g \leftarrow \gcd(g, x)$. If the updated pair $(v, g)$ equals the last pair in $\textit{cur}$, add $\textit{cnt}$ to that last entry; otherwise append the new triple to $\textit{cur}$.

After all subarrays ending at the current index have been formed, scan $\textit{cur}$ and add every $\textit{cnt}$ whose $v = g$ to the answer. Finally set $\textit{pre} = \textit{cur}$ and continue with the next right endpoint.

The time complexity is $O(n \log M)$, and the space complexity is $O(\log M)$. Here $n$ is the length of $\textit{nums}$, and $M$ is the maximum value in the array. For each ending index, the number of distinct pairs of bitwise AND and GCD is $O(\log M)$.

<!-- tabs:start -->

#### Python3

```python
class Solution:
    def countSubarrays(self, nums: list[int]) -> int:
        ans = 0
        pre = []
        for x in nums:
            cur = [(x, x, 1)]
            for v, g, cnt in pre:
                v &= x
                g = gcd(g, x)
                if cur[-1][0] == v and cur[-1][1] == g:
                    cur[-1] = (v, g, cur[-1][2] + cnt)
                else:
                    cur.append((v, g, cnt))
            for v, g, cnt in cur:
                if v == g:
                    ans += cnt
            pre = cur
        return ans
```

#### Java

```java
class Solution {
    public long countSubarrays(int[] nums) {
        long ans = 0;
        List<long[]> pre = new ArrayList<>();
        for (int x : nums) {
            List<long[]> cur = new ArrayList<>();
            cur.add(new long[] {x, x, 1});
            for (long[] p : pre) {
                long v = p[0] & x;
                long g = gcd(p[1], x);
                long cnt = p[2];
                long[] last = cur.get(cur.size() - 1);
                if (last[0] == v && last[1] == g) {
                    last[2] += cnt;
                } else {
                    cur.add(new long[] {v, g, cnt});
                }
            }
            for (long[] p : cur) {
                if (p[0] == p[1]) {
                    ans += p[2];
                }
            }
            pre = cur;
        }
        return ans;
    }

    private long gcd(long a, long b) {
        while (b != 0) {
            long t = a % b;
            a = b;
            b = t;
        }
        return a;
    }
}
```

#### C++

```cpp
class Solution {
public:
    long long countSubarrays(vector<int>& nums) {
        long long ans = 0;
        vector<array<long long, 3>> pre;
        for (int x : nums) {
            vector<array<long long, 3>> cur;
            cur.push_back({x, x, 1});
            for (auto& p : pre) {
                long long v = p[0] & x;
                long long g = gcd(p[1], (long long) x);
                long long cnt = p[2];
                auto& last = cur.back();
                if (last[0] == v && last[1] == g) {
                    last[2] += cnt;
                } else {
                    cur.push_back({v, g, cnt});
                }
            }
            for (auto& p : cur) {
                if (p[0] == p[1]) {
                    ans += p[2];
                }
            }
            pre = move(cur);
        }
        return ans;
    }
};
```

#### Go

```go
func countSubarrays(nums []int) int64 {
	type State struct {
		v, g, cnt int64
	}
	gcd := func(a, b int64) int64 {
		for b != 0 {
			a, b = b, a%b
		}
		return a
	}
	var ans int64
	pre := []State{}
	for _, x := range nums {
		cur := []State{{int64(x), int64(x), 1}}
		for _, p := range pre {
			v := p.v & int64(x)
			g := gcd(p.g, int64(x))
			last := &cur[len(cur)-1]
			if last.v == v && last.g == g {
				last.cnt += p.cnt
			} else {
				cur = append(cur, State{v, g, p.cnt})
			}
		}
		for _, p := range cur {
			if p.v == p.g {
				ans += p.cnt
			}
		}
		pre = cur
	}
	return ans
}
```

#### TypeScript

```ts
function countSubarrays(nums: number[]): number {
    let ans = 0;
    let pre: [number, number, number][] = [];
    const gcd = (a: number, b: number): number => {
        while (b) {
            [a, b] = [b, a % b];
        }
        return a;
    };
    for (const x of nums) {
        const cur: [number, number, number][] = [[x, x, 1]];
        for (const [v, g, cnt] of pre) {
            const a = v & x;
            const b = gcd(g, x);
            const last = cur[cur.length - 1];
            if (last[0] === a && last[1] === b) {
                last[2] += cnt;
            } else {
                cur.push([a, b, cnt]);
            }
        }
        for (const [v, g, cnt] of cur) {
            if (v === g) {
                ans += cnt;
            }
        }
        pre = cur;
    }
    return ans;
}
```

<!-- tabs:end -->

<!-- solution:end -->

<!-- problem:end -->
