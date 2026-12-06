---
comments: true
difficulty: Easy
rating: 1265
source: Weekly Contest 530 Q1
---

<!-- problem:start -->

# [4125. Find the Mirror Exception](https://leetcode.com/problems/find-the-mirror-exception)

[中文文档](/solution/4100-4199/4125.Find%20the%20Mirror%20Exception/README.md)

## Description

<!-- description:start -->

<p>You are given an integer array <code>nums</code>.</p>
<p>An integer in <code>nums</code> is a <strong>Mirror Exception</strong> if reversing its digits (ignoring leading zeros) produces an integer that is not in <code>nums</code>.</p>
<p>Return the <strong>value</strong> of the Mirror Exception, or -1 if none exists.</p>
<p>It is guaranteed that <strong>at most</strong> one <strong>distinct</strong> value in <code>nums</code> is a Mirror Exception, even if it appears multiple times.</p>
<p>&nbsp;</p>
<p><strong class="example">Example 1:</strong></p>

<div class="example-block">
<p><strong>Input:</strong> <span class="example-io">nums = [19,18,18,18,91]</span></p>

<p><strong>Output:</strong> <span class="example-io">18</span></p>

<p><strong>Explanation:</strong></p>

<ul>
	<li>The distinct integers in <code>nums</code> are 18, 19, and 91.</li>
	<li>The reverse of 19 is 91, which is present in <code>nums</code>.</li>
	<li>The reverse of 91 is 19, which is present in <code>nums</code>.</li>
	<li>The reverse of 18 is 81, which is not present in <code>nums</code>.</li>
	<li>Therefore, 18 is the Mirror Exception.</li>
</ul>
</div>

<p><strong class="example">Example 2:</strong></p>

<div class="example-block">
<p><strong>Input:</strong> <span class="example-io">nums = [7]</span></p>

<p><strong>Output:</strong> <span class="example-io">-1</span></p>

<p><strong>Explanation:</strong></p>

<ul>
	<li>The reverse of 7 is 7 itself, which is present in <code>nums</code>.</li>
	<li>Therefore, no Mirror Exception exists, and we return -1.</li>
</ul>
</div>

<p>&nbsp;</p>
<p><strong>Constraints:</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 100</code></li>
	<li><code>1 &lt;= nums[i] &lt;= 100</code></li>
	<li>It is guaranteed that <strong>at most</strong> one <strong>distinct </strong>value in nums is a Mirror Exception.</li>
</ul>

<!-- description:end -->

## Solutions

<!-- solution:start -->

### Solution 1: Hash Table

<!-- thinking:start -->

> **Thinking**
>
> $n$ is at most $100$, and each value is at most $100$. Reversing a number and scanning the array for that reverse still fits the limits.
>
> The scan only answers whether the reversed integer occurs in $\textit{nums}$, and the same array is walked again for every value.
>
> A hash set of the values makes that test independent of the array length. At most one distinct mirror exception exists, so the first missing reverse is the answer.
>
> Build the set before the scan, then reverse each value in input order. The set records every original value, and the remainder-and-division loop only builds the reverse of the current number.

<!-- thinking:end -->

Put every integer of $\textit{nums}$ into a hash set. Then walk the array in its original order. For each integer $x$, copy it into $t$ and build $y$ by appending the last digit of $t$ and dividing $t$ by $10$ until $t$ becomes $0$. Leading zeros disappear because they are never written. If $y$ is absent from the set, return $x$. If every reverse is present, return $-1$.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of $\textit{nums}$. Each value has at most three digits, so reversing one number takes constant time.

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
