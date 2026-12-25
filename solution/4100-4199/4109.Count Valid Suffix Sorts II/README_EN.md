---
comments: true
difficulty: Hard
rating: 2384
source: Weekly Contest 527 Q4
tags:
    - Array
    - Hash Table
    - Counting
    - String Matching
    - Sliding Window
    - Hash Function
    - Rolling Hash
---

<!-- problem:start -->

# [4109. Count Valid Suffix Sorts II](https://leetcode.com/problems/count-valid-suffix-sorts-ii)

[中文文档](/solution/4100-4199/4109.Count%20Valid%20Suffix%20Sorts%20II/README.md)

## Description

<!-- description:start -->

<p>You are given two integer arrays <code>nums</code> and <code>target</code> of lengths <code>n</code> and <code>m</code>, respectively, where <code>n &lt;= m</code>.</p>

<p>For each index <code>i</code>, consider sorting the <strong>suffix</strong> <code>nums[i..n - 1]</code> of the original array in <strong>non-increasing order</strong>.</p>

<p>Return an integer array <code>ans</code> of length <code>m - n + 1</code>, where <code>ans[k]</code> is the number of indices <code>i</code> for which the resulting array equals <code>target[k..k + n - 1]</code>.</p>

<p>A <strong>suffix</strong> of an array is a <span data-keyword="subarray-nonempty">subarray</span> that begins at any index and extends to its end.</p>

<p>&nbsp;</p>
<p><strong class="example">Example 1:</strong></p>

<div class="example-block">
<p><strong>Input:</strong> <span class="example-io">nums = [2,2,3], target = [2,2,3,2,1,3,2,2]</span></p>

<p><strong>Output:</strong> <span class="example-io">[1,1,0,0,0,1]</span></p>

<p><strong>Explanation:</strong></p>

<p>Sorting the suffix starting at indices 0, 1, and 2 produces <code>[3, 2, 2]</code>, <code>[2, 3, 2]</code>, and <code>[2, 2, 3]</code>, respectively.</p>

<ul>
	<li><code>k = 0</code>: <code>[2, 2, 3]</code> is produced by <code>i = 2</code>.</li>
	<li><code>k = 1</code>: <code>[2, 3, 2]</code> is produced by <code>i = 1</code>.</li>
	<li><code>k = 2, 3, 4</code>: None of the corresponding subarrays can be produced.</li>
	<li><code>k = 5</code>: <code>[3, 2, 2]</code> is produced by <code>i = 0</code>.</li>
</ul>

<p>Therefore, the answer is <code>[1, 1, 0, 0, 0, 1]</code>.</p>
</div>

<p><strong class="example">Example 2:</strong></p>

<div class="example-block">
<p><strong>Input:</strong> <span class="example-io">nums = [5,6,5], target = [5,6,5,5,6,5]</span></p>

<p><strong>Output:</strong> <span class="example-io">[2,1,0,2]</span></p>

<p><strong>Explanation:</strong></p>

<p>Sorting the suffix starting at index 0 produces <code>[6, 5, 5]</code>, while starting at either index 1 or 2 produces <code>[5, 6, 5]</code>.</p>

<ul>
	<li><code>k = 0</code>: <code>[5, 6, 5]</code> is produced by <code>i = 1</code> and <code>i = 2</code>.</li>
	<li><code>k = 1</code>: <code>[6, 5, 5]</code> is produced by <code>i = 0</code>.</li>
	<li><code>k = 2</code>: <code>[5, 5, 6]</code> cannot be produced.</li>
	<li><code>k = 3</code>: <code>[5, 6, 5]</code> is produced by <code>i = 1</code> and <code>i = 2</code>.</li>
</ul>

<p>Therefore, the answer is <code>[2, 1, 0, 2]</code>.</p>
</div>

<p>&nbsp;</p>
<p><strong>Constraints:</strong></p>

<ul>
	<li><code>n == nums.length</code></li>
	<li><code>m == target.length</code></li>
	<li><code>1 &lt;= n &lt;= m &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i], target[i] &lt;= 10<sup>5</sup></code></li>
</ul>

<!-- description:end -->

## Solutions

<!-- solution:start -->

### Solution 1

<!-- tabs:start -->

#### Python3

```python
class Solution:
    def countSuffix(self, nums: List[int], target: List[int]) -> List[int]:
        n, m = len(nums), len(target)
        ans_len = m - n + 1
        ans = [0] * ans_len

        # Step 1: Compute Z-array for nums
        z = [0] * n
        z[0] = n
        l, r = 0, 0
        for i in range(1, n):
            if i <= r:
                z[i] = min(r - i + 1, z[i - l])
            while i + z[i] < n and nums[z[i]] == nums[i + z[i]]:
                z[i] += 1
            if i + z[i] - 1 > r:
                l, r = i, i + z[i] - 1

        # Step 2: Multiset sliding window
        freq = [0] * 100001
        non_zero = 0

        for x in nums:
            if freq[x] == 0:
                non_zero += 1
            freq[x] += 1
            if freq[x] == 0:
                non_zero -= 1

        for i in range(n):
            x = target[i]
            if freq[x] == 0:
                non_zero += 1
            freq[x] -= 1
            if freq[x] == 0:
                non_zero -= 1

        last_bad = -1
        if n > 1:
            for j in range(n - 1):
                if target[j] < target[j + 1]:
                    last_bad = j

        # Step 3: ExKMP matching
        left, right = 0, -1
        for k in range(ans_len):
            if k > 0 and n > 1:
                if target[k + n - 2] < target[k + n - 1]:
                    last_bad = k + n - 2

            lcp = 0
            if k <= right:
                k_prime = k - left
                if z[k_prime] < right - k + 1:
                    lcp = z[k_prime]
                else:
                    lcp = right - k + 1
                    while k + lcp < m and lcp < n and target[k + lcp] == nums[lcp]:
                        lcp += 1
                    left, right = k, k + lcp - 1
            else:
                while k + lcp < m and lcp < n and target[k + lcp] == nums[lcp]:
                    lcp += 1
                left, right = k, k + lcp - 1

            if non_zero == 0:
                lower = (last_bad - k + 1) if (n > 1 and last_bad >= k) else 0
                upper = min(lcp, n - 1)
                if lower <= upper:
                    ans[k] = upper - lower + 1

            if k + n < m:
                out_elem = target[k]
                if freq[out_elem] == 0:
                    non_zero += 1
                freq[out_elem] += 1
                if freq[out_elem] == 0:
                    non_zero -= 1

                in_elem = target[k + n]
                if freq[in_elem] == 0:
                    non_zero += 1
                freq[in_elem] -= 1
                if freq[in_elem] == 0:
                    non_zero -= 1

        return ans
```

#### Java

```java
class Solution {
    public int[] countSuffix(int[] nums, int[] target) {
        int n = nums.length, m = target.length;
        int len = m - n + 1;
        int[] ans = new int[len];

        int[] z = new int[n];
        z[0] = n;
        int l = 0, r = 0;
        for (int i = 1; i < n; ++i) {
            if (i <= r) {
                z[i] = Math.min(r - i + 1, z[i - l]);
            }
            while (i + z[i] < n && nums[z[i]] == nums[i + z[i]]) {
                z[i]++;
            }
            if (i + z[i] - 1 > r) {
                l = i;
                r = i + z[i] - 1;
            }
        }

        int[] freq = new int[100001];
        int nonZero = 0;

        for (int x : nums) {
            if (freq[x] == 0) nonZero++;
            freq[x]++;
            if (freq[x] == 0) nonZero--;
        }

        for (int i = 0; i < n; ++i) {
            int x = target[i];
            if (freq[x] == 0) nonZero++;
            freq[x]--;
            if (freq[x] == 0) nonZero--;
        }

        int lastBad = -1;
        if (n > 1) {
            for (int j = 0; j < n - 1; ++j) {
                if (target[j] < target[j + 1]) {
                    lastBad = j;
                }
            }
        }

        int left = 0, right = -1;
        for (int k = 0; k < len; ++k) {
            if (k > 0 && n > 1) {
                if (target[k + n - 2] < target[k + n - 1]) {
                    lastBad = k + n - 2;
                }
            }

            int lcp = 0;
            if (k <= right) {
                int kPrime = k - left;
                if (z[kPrime] < right - k + 1) {
                    lcp = z[kPrime];
                } else {
                    lcp = right - k + 1;
                    while (k + lcp < m && lcp < n && target[k + lcp] == nums[lcp]) {
                        lcp++;
                    }
                    left = k;
                    right = k + lcp - 1;
                }
            } else {
                while (k + lcp < m && lcp < n && target[k + lcp] == nums[lcp]) {
                    lcp++;
                }
                left = k;
                right = k + lcp - 1;
            }

            if (nonZero == 0) {
                int lower = (n > 1 && lastBad >= k) ? (lastBad - k + 1) : 0;
                int upper = Math.min(lcp, n - 1);
                if (lower <= upper) {
                    ans[k] = upper - lower + 1;
                }
            }

            if (k + n < m) {
                int out = target[k];
                if (freq[out] == 0) nonZero++;
                freq[out]++;
                if (freq[out] == 0) nonZero--;

                int in = target[k + n];
                if (freq[in] == 0) nonZero++;
                freq[in]--;
                if (freq[in] == 0) nonZero--;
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
    vector<int> countSuffix(vector<int>& nums, vector<int>& target) {
        int n = nums.size(), m = target.size();
        int len = m - n + 1;
        vector<int> ans(len, 0);

        // Step 1: Compute Z-array for nums
        vector<int> z(n, 0);
        z[0] = n;
        int l = 0, r = 0;
        for (int i = 1; i < n; ++i) {
            if (i <= r) {
                z[i] = min(r - i + 1, z[i - l]);
            }
            while (i + z[i] < n && nums[z[i]] == nums[i + z[i]]) {
                z[i]++;
            }
            if (i + z[i] - 1 > r) {
                l = i;
                r = i + z[i] - 1;
            }
        }

        // Step 2: Frequency delta table for multiset equivalence
        int freq[100001] = {0};
        int nonZero = 0;

        for (int x : nums) {
            if (freq[x] == 0) nonZero++;
            freq[x]++;
            if (freq[x] == 0) nonZero--;
        }

        for (int i = 0; i < n; ++i) {
            int x = target[i];
            if (freq[x] == 0) nonZero++;
            freq[x]--;
            if (freq[x] == 0) nonZero--;
        }

        // Step 3: Track latest bad index in target where target[j] < target[j+1]
        int last_bad = -1;
        if (n > 1) {
            for (int j = 0; j < n - 1; ++j) {
                if (target[j] < target[j + 1]) {
                    last_bad = j;
                }
            }
        }

        // Step 4: ExKMP matching and sliding window
        int left = 0, right = -1;
        for (int k = 0; k < len; ++k) {
            if (k > 0 && n > 1) {
                if (target[k + n - 2] < target[k + n - 1]) {
                    last_bad = k + n - 2;
                }
            }

            int lcp = 0;
            if (k <= right) {
                int k_prime = k - left;
                if (z[k_prime] < right - k + 1) {
                    lcp = z[k_prime];
                } else {
                    lcp = right - k + 1;
                    while (k + lcp < m && lcp < n && target[k + lcp] == nums[lcp]) {
                        lcp++;
                    }
                    left = k;
                    right = k + lcp - 1;
                }
            } else {
                while (k + lcp < m && lcp < n && target[k + lcp] == nums[lcp]) {
                    lcp++;
                }
                left = k;
                right = k + lcp - 1;
            }

            if (nonZero == 0) {
                int lower = (n > 1 && last_bad >= k) ? (last_bad - k + 1) : 0;
                int upper = min(lcp, n - 1);
                if (lower <= upper) {
                    ans[k] = upper - lower + 1;
                }
            }

            if (k + n < m) {
                int out = target[k];
                if (freq[out] == 0) nonZero++;
                freq[out]++;
                if (freq[out] == 0) nonZero--;

                int in = target[k + n];
                if (freq[in] == 0) nonZero++;
                freq[in]--;
                if (freq[in] == 0) nonZero--;
            }
        }

        return ans;
    }
};
```

#### Go

```go
func countSuffix(nums []int, target []int) []int {
    n, m := len(nums), len(target)
    length := m - n + 1
    ans := make([]int, length)

    z := make([]int, n)
    z[0] = n
    l, r := 0, 0
    for i := 1; i < n; i++ {
        if i <= r {
            rem := r - i + 1
            if z[i-l] < rem {
                z[i] = z[i-l]
            } else {
                z[i] = rem
            }
        }
        for i+z[i] < n && nums[z[i]] == nums[i+z[i]] {
            z[i]++
        }
        if i+z[i]-1 > r {
            l = i
            r = i + z[i] - 1
        }
    }

    freq := make([]int, 100001)
    nonZero := 0

    for _, x := range nums {
        if freq[x] == 0 {
            nonZero++
        }
        freq[x]++
        if freq[x] == 0 {
            nonZero--
        }
    }

    for i := 0; i < n; i++ {
        x := target[i]
        if freq[x] == 0 {
            nonZero++
        }
        freq[x]--
        if freq[x] == 0 {
            nonZero--
        }
    }

    lastBad := -1
    if n > 1 {
        for j := 0; j < n-1; j++ {
            if target[j] < target[j+1] {
                lastBad = j
            }
        }
    }

    left, right := 0, -1
    for k := 0; k < length; k++ {
        if k > 0 && n > 1 {
            if target[k+n-2] < target[k+n-1] {
                lastBad = k + n - 2
            }
        }

        lcp := 0
        if k <= right {
            kPrime := k - left
            if z[kPrime] < right-k+1 {
                lcp = z[kPrime]
            } else {
                lcp = right - k + 1
                for k+lcp < m && lcp < n && target[k+lcp] == nums[lcp] {
                    lcp++
                }
                left = k
                right = k + lcp - 1
            }
        } else {
            for k+lcp < m && lcp < n && target[k+lcp] == nums[lcp] {
                lcp++
            }
            left = k
            right = k + lcp - 1
        }

        if nonZero == 0 {
            lower := 0
            if n > 1 && lastBad >= k {
                lower = lastBad - k + 1
            }
            upper := lcp
            if n-1 < upper {
                upper = n - 1
            }
            if lower <= upper {
                ans[k] = upper - lower + 1
            }
        }

        if k+n < m {
            out := target[k]
            if freq[out] == 0 {
                nonZero++
            }
            freq[out]++
            if freq[out] == 0 {
                nonZero--
            }

            in := target[k+n]
            if freq[in] == 0 {
                nonZero++
            }
            freq[in]--
            if freq[in] == 0 {
                nonZero--
            }
        }
    }

    return ans
}
```

#### TypeScript

```ts
function countSuffix(nums: number[], target: number[]): number[] {
    const n = nums.length,
        m = target.length;
    const len = m - n + 1;
    const ans = new Int32Array(len);

    const z = new Int32Array(n);
    z[0] = n;
    let l = 0,
        r = 0;
    for (let i = 1; i < n; ++i) {
        if (i <= r) {
            z[i] = Math.min(r - i + 1, z[i - l]);
        }
        while (i + z[i] < n && nums[z[i]] === nums[i + z[i]]) {
            z[i]++;
        }
        if (i + z[i] - 1 > r) {
            l = i;
            r = i + z[i] - 1;
        }
    }

    const freq = new Int32Array(100001);
    let nonZero = 0;

    for (let i = 0; i < n; ++i) {
        const x = nums[i];
        if (freq[x] === 0) nonZero++;
        freq[x]++;
        if (freq[x] === 0) nonZero--;
    }

    for (let i = 0; i < n; ++i) {
        const x = target[i];
        if (freq[x] === 0) nonZero++;
        freq[x]--;
        if (freq[x] === 0) nonZero--;
    }

    let lastBad = -1;
    if (n > 1) {
        for (let j = 0; j < n - 1; ++j) {
            if (target[j] < target[j + 1]) {
                lastBad = j;
            }
        }
    }

    let left = 0,
        right = -1;
    for (let k = 0; k < len; ++k) {
        if (k > 0 && n > 1) {
            if (target[k + n - 2] < target[k + n - 1]) {
                lastBad = k + n - 2;
            }
        }

        let lcp = 0;
        if (k <= right) {
            const kPrime = k - left;
            if (z[kPrime] < right - k + 1) {
                lcp = z[kPrime];
            } else {
                lcp = right - k + 1;
                while (k + lcp < m && lcp < n && target[k + lcp] === nums[lcp]) {
                    lcp++;
                }
                left = k;
                right = k + lcp - 1;
            }
        } else {
            while (k + lcp < m && lcp < n && target[k + lcp] === nums[lcp]) {
                lcp++;
            }
            left = k;
            right = k + lcp - 1;
        }

        if (nonZero === 0) {
            const lower = n > 1 && lastBad >= k ? lastBad - k + 1 : 0;
            const upper = Math.min(lcp, n - 1);
            if (lower <= upper) {
                ans[k] = upper - lower + 1;
            }
        }

        if (k + n < m) {
            const outElem = target[k];
            if (freq[outElem] === 0) nonZero++;
            freq[outElem]++;
            if (freq[outElem] === 0) nonZero--;

            const inElem = target[k + n];
            if (freq[inElem] === 0) nonZero++;
            freq[inElem]--;
            if (freq[inElem] === 0) nonZero--;
        }
    }

    return Array.from(ans);
}
```

#### JavaScript

```js
/**
 * @param {number[]} nums
 * @param {number[]} target
 * @return {number[]}
 */
var countSuffix = function (nums, target) {
    const n = nums.length,
        m = target.length;
    const len = m - n + 1;
    const ans = new Int32Array(len);

    const z = new Int32Array(n);
    z[0] = n;
    let l = 0,
        r = 0;
    for (let i = 1; i < n; ++i) {
        if (i <= r) {
            z[i] = Math.min(r - i + 1, z[i - l]);
        }
        while (i + z[i] < n && nums[z[i]] === nums[i + z[i]]) {
            z[i]++;
        }
        if (i + z[i] - 1 > r) {
            l = i;
            r = i + z[i] - 1;
        }
    }

    const freq = new Int32Array(100001);
    let nonZero = 0;

    for (let i = 0; i < n; ++i) {
        const x = nums[i];
        if (freq[x] === 0) nonZero++;
        freq[x]++;
        if (freq[x] === 0) nonZero--;
    }

    for (let i = 0; i < n; ++i) {
        const x = target[i];
        if (freq[x] === 0) nonZero++;
        freq[x]--;
        if (freq[x] === 0) nonZero--;
    }

    let lastBad = -1;
    if (n > 1) {
        for (let j = 0; j < n - 1; ++j) {
            if (target[j] < target[j + 1]) {
                lastBad = j;
            }
        }
    }

    let left = 0,
        right = -1;
    for (let k = 0; k < len; ++k) {
        if (k > 0 && n > 1) {
            if (target[k + n - 2] < target[k + n - 1]) {
                lastBad = k + n - 2;
            }
        }

        let lcp = 0;
        if (k <= right) {
            const kPrime = k - left;
            if (z[kPrime] < right - k + 1) {
                lcp = z[kPrime];
            } else {
                lcp = right - k + 1;
                while (k + lcp < m && lcp < n && target[k + lcp] === nums[lcp]) {
                    lcp++;
                }
                left = k;
                right = k + lcp - 1;
            }
        } else {
            while (k + lcp < m && lcp < n && target[k + lcp] === nums[lcp]) {
                lcp++;
            }
            left = k;
            right = k + lcp - 1;
        }

        if (nonZero === 0) {
            const lower = n > 1 && lastBad >= k ? lastBad - k + 1 : 0;
            const upper = Math.min(lcp, n - 1);
            if (lower <= upper) {
                ans[k] = upper - lower + 1;
            }
        }

        if (k + n < m) {
            const outElem = target[k];
            if (freq[outElem] === 0) nonZero++;
            freq[outElem]++;
            if (freq[outElem] === 0) nonZero--;

            const inElem = target[k + n];
            if (freq[inElem] === 0) nonZero++;
            freq[inElem]--;
            if (freq[inElem] === 0) nonZero--;
        }
    }

    return Array.from(ans);
};
```

#### C#

```cs
public class Solution {
    public int[] CountSuffix(int[] nums, int[] target) {
        int n = nums.Length, m = target.Length;
        int len = m - n + 1;
        int[] ans = new int[len];

        int[] z = new int[n];
        z[0] = n;
        int l = 0, r = 0;
        for (int i = 1; i < n; ++i) {
            if (i <= r) {
                z[i] = Math.Min(r - i + 1, z[i - l]);
            }
            while (i + z[i] < n && nums[z[i]] == nums[i + z[i]]) {
                z[i]++;
            }
            if (i + z[i] - 1 > r) {
                l = i;
                r = i + z[i] - 1;
            }
        }

        int[] freq = new int[100001];
        int nonZero = 0;

        for (int i = 0; i < n; ++i) {
            int x = nums[i];
            if (freq[x] == 0) nonZero++;
            freq[x]++;
            if (freq[x] == 0) nonZero--;
        }

        for (int i = 0; i < n; ++i) {
            int x = target[i];
            if (freq[x] == 0) nonZero++;
            freq[x]--;
            if (freq[x] == 0) nonZero--;
        }

        int lastBad = -1;
        if (n > 1) {
            for (int j = 0; j < n - 1; ++j) {
                if (target[j] < target[j + 1]) {
                    lastBad = j;
                }
            }
        }

        int left = 0, right = -1;
        for (int k = 0; k < len; ++k) {
            if (k > 0 && n > 1) {
                if (target[k + n - 2] < target[k + n - 1]) {
                    lastBad = k + n - 2;
                }
            }

            int lcp = 0;
            if (k <= right) {
                int kPrime = k - left;
                if (z[kPrime] < right - k + 1) {
                    lcp = z[kPrime];
                } else {
                    lcp = right - k + 1;
                    while (k + lcp < m && lcp < n && target[k + lcp] == nums[lcp]) {
                        lcp++;
                    }
                    left = k;
                    right = k + lcp - 1;
                }
            } else {
                while (k + lcp < m && lcp < n && target[k + lcp] == nums[lcp]) {
                    lcp++;
                }
                left = k;
                right = k + lcp - 1;
            }

            if (nonZero == 0) {
                int lower = (n > 1 && lastBad >= k) ? (lastBad - k + 1) : 0;
                int upper = Math.Min(lcp, n - 1);
                if (lower <= upper) {
                    ans[k] = upper - lower + 1;
                }
            }

            if (k + n < m) {
                int outElem = target[k];
                if (freq[outElem] == 0) nonZero++;
                freq[outElem]++;
                if (freq[outElem] == 0) nonZero--;

                int inElem = target[k + n];
                if (freq[inElem] == 0) nonZero++;
                freq[inElem]--;
                if (freq[inElem] == 0) nonZero--;
            }
        }

        return ans;
    }
}
```

<!-- tabs:end -->

<!-- solution:end -->

<!-- problem:end -->
