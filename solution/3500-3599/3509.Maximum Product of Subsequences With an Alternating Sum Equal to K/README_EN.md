---
comments: true
difficulty: Hard
rating: 2702
source: Weekly Contest 444 Q3
tags:
    - Array
    - Hash Table
    - Dynamic Programming
---

<!-- problem:start -->

# [3509. Maximum Product of Subsequences With an Alternating Sum Equal to K](https://leetcode.com/problems/maximum-product-of-subsequences-with-an-alternating-sum-equal-to-k)

[中文文档](/solution/3500-3599/3509.Maximum%20Product%20of%20Subsequences%20With%20an%20Alternating%20Sum%20Equal%20to%20K/README.md)

## Description

<!-- description:start -->

<p>You are given an integer array <code>nums</code> and two integers, <code>k</code> and <code>limit</code>. Your task is to find a non-empty <strong><span data-keyword="subsequence-array">subsequence</span></strong> of <code>nums</code> that:</p>

<ul>
	<li>Has an <strong>alternating sum</strong> equal to <code>k</code>.</li>
	<li><strong>Maximizes</strong> the product of all its numbers <em>without the product exceeding</em> <code>limit</code>.</li>
</ul>

<p>Return the <em>product</em> of the numbers in such a subsequence. If no subsequence satisfies the requirements, return -1.</p>

<p>The <strong>alternating sum</strong> of a <strong>0-indexed</strong> array is defined as the <strong>sum</strong> of the elements at <strong>even</strong> indices <strong>minus</strong> the <strong>sum</strong> of the elements at <strong>odd</strong> indices.</p>

<p>&nbsp;</p>
<p><strong class="example">Example 1:</strong></p>

<div class="example-block">
<p><strong>Input:</strong> <span class="example-io">nums = [1,2,3], k = 2, limit = 10</span></p>

<p><strong>Output:</strong> <span class="example-io">6</span></p>

<p><strong>Explanation:</strong></p>

<p>The subsequences with an alternating sum of 2 are:</p>

<ul>
	<li><code>[1, 2, 3]</code>
    <ul>
    	<li>Alternating Sum: <code>1 - 2 + 3 = 2</code></li>
    	<li>Product: <code>1 * 2 * 3 = 6</code></li>
    </ul>
    </li>
    <li><code>[2]</code>
    <ul>
    	<li>Alternating Sum: 2</li>
    	<li>Product: 2</li>
    </ul>
    </li>
</ul>

<p>The maximum product within the limit is 6.</p>
</div>

<p><strong class="example">Example 2:</strong></p>

<div class="example-block">
<p><strong>Input:</strong> <span class="example-io">nums = [0,2,3], k = -5, limit = 12</span></p>

<p><strong>Output:</strong> <span class="example-io">-1</span></p>

<p><strong>Explanation:</strong></p>

<p>A subsequence with an alternating sum of exactly -5 does not exist.</p>
</div>

<p><strong class="example">Example 3:</strong></p>

<div class="example-block">
<p><strong>Input:</strong> <span class="example-io">nums = [2,2,3,3], k = 0, limit = 9</span></p>

<p><strong>Output:</strong> <span class="example-io">9</span></p>

<p><strong>Explanation:</strong></p>

<p>The subsequences with an alternating sum of 0 are:</p>

<ul>
	<li><code>[2, 2]</code>
    <ul>
    	<li>Alternating Sum: <code>2 - 2 = 0</code></li>
    	<li>Product: <code>2 * 2 = 4</code></li>
    </ul>
    </li>
    <li><code>[3, 3]</code>
    <ul>
    	<li>Alternating Sum: <code>3 - 3 = 0</code></li>
    	<li>Product: <code>3 * 3 = 9</code></li>
    </ul>
    </li>
    <li><code>[2, 2, 3, 3]</code>
    <ul>
    	<li>Alternating Sum: <code>2 - 2 + 3 - 3 = 0</code></li>
    	<li>Product: <code>2 * 2 * 3 * 3 = 36</code></li>
    </ul>
    </li>
</ul>

<p>The subsequence <code>[2, 2, 3, 3]</code> has the greatest product with an alternating sum equal to <code>k</code>, but <code>36 &gt; 9</code>. The next greatest product is 9, which is within the limit.</p>
</div>

<p>&nbsp;</p>
<p><strong>Constraints:</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 150</code></li>
	<li><code>0 &lt;= nums[i] &lt;= 12</code></li>
	<li><code>-10<sup>5</sup> &lt;= k &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= limit &lt;= 5000</code></li>
</ul>

<!-- description:end -->

## Solutions

<!-- solution:start -->

### Solution 1

<!-- thinking:start -->

> **Thinking**
>
> There are $2^n$ subsequences and $n \le 150$. Alternating sum and product must be tracked together; $k$ is wide, but $\textit{limit} \le 5000$ and $\textit{nums}[i] \le 12$, so products above $\textit{limit}$ can be discarded.
>
> DP over the index, the parity of the chosen length, the running alternating sum, and the capped product. A zero in $\textit{nums}$ needs a separate zero-product case.

<!-- thinking:end -->

<!-- tabs:start -->

#### Python3

```python
class Solution:
    def maxProduct(self, nums: list[int], k: int, limit: int) -> int:
        total_sum = sum(nums)
        if abs(k) > total_sum:
            return -1

        OFFSET = 1800

        def max_pos_product() -> int:
            mask0 = [0] * (limit + 1)
            mask1 = [0] * (limit + 1)
            is_active = [False] * (limit + 1)
            active_products = []

            for x in nums:
                if x == 0:
                    continue

                to_add0 = {}
                to_add1 = {}

                if x <= limit:
                    to_add1[x] = 1 << (OFFSET + x)

                for p in active_products:
                    np = p * x
                    if np <= limit:
                        s1 = mask0[p] << x
                        s0 = mask1[p] >> x
                        if s1:
                            to_add1[np] = to_add1.get(np, 0) | s1
                        if s0:
                            to_add0[np] = to_add0.get(np, 0) | s0

                touched = set(to_add0.keys()) | set(to_add1.keys())
                for np in touched:
                    if np in to_add0:
                        mask0[np] |= to_add0[np]
                    if np in to_add1:
                        mask1[np] |= to_add1[np]
                    if not is_active[np]:
                        is_active[np] = True
                        active_products.append(np)

            target_bit = OFFSET + k
            for p in range(limit, 0, -1):
                if is_active[p]:
                    if ((mask0[p] >> target_bit) & 1) or ((mask1[p] >> target_bit) & 1):
                        return p

            return -1

        def can_make_zero() -> bool:
            no0 = 0
            no1 = 0
            has0 = 0
            has1 = 0

            for x in nums:
                if x == 0:
                    new_has0 = has0 | has1 | no1
                    new_has1 = has1 | has0 | no0 | (1 << OFFSET)
                    has0 = new_has0
                    has1 = new_has1
                else:
                    add_no0 = no1 >> x
                    add_no1 = (no0 << x) | (1 << (OFFSET + x))

                    add_has0 = has1 >> x
                    add_has1 = has0 << x

                    no0 |= add_no0
                    no1 |= add_no1
                    has0 |= add_has0
                    has1 |= add_has1

            target_bit = OFFSET + k
            return bool(((has0 >> target_bit) & 1) or ((has1 >> target_bit) & 1))

        pos_ans = max_pos_product()
        if pos_ans != -1:
            return pos_ans

        if any(x == 0 for x in nums) and can_make_zero():
            return 0

        return -1
```

#### Java

```java
class Solution {
    private static final int W = 57;
    private static final int OFFSET = 1800;

    private static void shiftLeftAndOr(long[] src, int shift, long[] dst) {
        int rshift = 64 - shift;
        dst[0] |= (src[0] << shift);
        for (int i = 1; i < W; i++) {
            dst[i] |= (src[i] << shift) | (src[i - 1] >>> rshift);
        }
    }

    private static void shiftRightAndOr(long[] src, int shift, long[] dst) {
        int lshift = 64 - shift;
        for (int i = 0; i < W - 1; i++) {
            dst[i] |= (src[i] >>> shift) | (src[i + 1] << lshift);
        }
        dst[W - 1] |= (src[W - 1] >>> shift);
    }

    private static void setBit(long[] arr, int bit) {
        arr[bit >> 6] |= (1L << (bit & 63));
    }

    private static boolean testBit(long[] arr, int bit) {
        return (arr[bit >> 6] & (1L << (bit & 63))) != 0;
    }

    private int maxPosProduct(int[] nums, int k, int limit) {
        long[][] mask0 = new long[limit + 1][W];
        long[][] mask1 = new long[limit + 1][W];
        long[][] toAdd0 = new long[limit + 1][W];
        long[][] toAdd1 = new long[limit + 1][W];

        boolean[] isActive = new boolean[limit + 1];
        boolean[] touched = new boolean[limit + 1];
        int[] activeProducts = new int[limit + 1];
        int activeCount = 0;
        int[] touchedProducts = new int[limit + 1];
        int touchedCount = 0;

        for (int x : nums) {
            if (x == 0) continue;

            if (x <= limit) {
                if (!touched[x]) {
                    touched[x] = true;
                    touchedProducts[touchedCount++] = x;
                    Arrays.fill(toAdd0[x], 0L);
                    Arrays.fill(toAdd1[x], 0L);
                }
                setBit(toAdd1[x], OFFSET + x);
            }

            for (int i = 0; i < activeCount; i++) {
                int p = activeProducts[i];
                int np = p * x;
                if (np <= limit) {
                    if (!touched[np]) {
                        touched[np] = true;
                        touchedProducts[touchedCount++] = np;
                        Arrays.fill(toAdd0[np], 0L);
                        Arrays.fill(toAdd1[np], 0L);
                    }
                    shiftLeftAndOr(mask0[p], x, toAdd1[np]);
                    shiftRightAndOr(mask1[p], x, toAdd0[np]);
                }
            }

            for (int i = 0; i < touchedCount; i++) {
                int np = touchedProducts[i];
                for (int j = 0; j < W; j++) {
                    mask0[np][j] |= toAdd0[np][j];
                    mask1[np][j] |= toAdd1[np][j];
                }
                touched[np] = false;
                if (!isActive[np]) {
                    isActive[np] = true;
                    activeProducts[activeCount++] = np;
                }
            }
            touchedCount = 0;
        }

        int targetBit = OFFSET + k;
        for (int p = limit; p >= 1; p--) {
            if (isActive[p]) {
                if (testBit(mask0[p], targetBit) || testBit(mask1[p], targetBit)) {
                    return p;
                }
            }
        }
        return -1;
    }

    private boolean canMakeZero(int[] nums, int k) {
        long[][] noZero = new long[2][W];
        long[][] hasZero = new long[2][W];

        long[] addNo0 = new long[W];
        long[] addNo1 = new long[W];
        long[] addHas0 = new long[W];
        long[] addHas1 = new long[W];
        long[] newHas0 = new long[W];
        long[] newHas1 = new long[W];

        for (int x : nums) {
            if (x == 0) {
                for (int i = 0; i < W; i++) {
                    newHas0[i] = hasZero[0][i] | hasZero[1][i] | noZero[1][i];
                    newHas1[i] = hasZero[1][i] | hasZero[0][i] | noZero[0][i];
                }
                setBit(newHas1, OFFSET);
                System.arraycopy(newHas0, 0, hasZero[0], 0, W);
                System.arraycopy(newHas1, 0, hasZero[1], 0, W);
            } else {
                Arrays.fill(addNo0, 0L);
                Arrays.fill(addNo1, 0L);
                Arrays.fill(addHas0, 0L);
                Arrays.fill(addHas1, 0L);

                shiftRightAndOr(noZero[1], x, addNo0);
                shiftLeftAndOr(noZero[0], x, addNo1);
                setBit(addNo1, OFFSET + x);

                shiftRightAndOr(hasZero[1], x, addHas0);
                shiftLeftAndOr(hasZero[0], x, addHas1);

                for (int i = 0; i < W; i++) {
                    noZero[0][i] |= addNo0[i];
                    noZero[1][i] |= addNo1[i];
                    hasZero[0][i] |= addHas0[i];
                    hasZero[1][i] |= addHas1[i];
                }
            }
        }

        int targetBit = OFFSET + k;
        return testBit(hasZero[0], targetBit) || testBit(hasZero[1], targetBit);
    }

    public int maxProduct(int[] nums, int k, int limit) {
        int totalSum = 0;
        boolean hasZero = false;
        for (int x : nums) {
            totalSum += x;
            if (x == 0) hasZero = true;
        }
        if (Math.abs(k) > totalSum) return -1;

        int posAns = maxPosProduct(nums, k, limit);
        if (posAns != -1) return posAns;

        if (hasZero && canMakeZero(nums, k)) {
            return 0;
        }

        return -1;
    }
}
```

#### C++

```cpp
static const auto fast_io = []() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    return 0;
}();

class Solution {
    static const int OFFSET = 1800;
    using BS = bitset<3605>;

    int maxPosProduct(const vector<int>& nums, int k, int limit) {
        vector<array<BS, 2>> mask(limit + 1);
        vector<array<BS, 2>> to_add(limit + 1);
        vector<bool> is_active(limit + 1, false);
        vector<bool> touched(limit + 1, false);
        vector<int> active_products;
        vector<int> touched_products;

        for (int x : nums) {
            if (x == 0) continue;

            if (x <= limit) {
                if (!touched[x]) {
                    touched[x] = true;
                    touched_products.push_back(x);
                    to_add[x][0].reset();
                    to_add[x][1].reset();
                }
                to_add[x][1].set(OFFSET + x);
            }

            for (int p : active_products) {
                int np = p * x;
                if (np <= limit) {
                    if (!touched[np]) {
                        touched[np] = true;
                        touched_products.push_back(np);
                        to_add[np][0].reset();
                        to_add[np][1].reset();
                    }
                    to_add[np][1] |= (mask[p][0] << x);
                    to_add[np][0] |= (mask[p][1] >> x);
                }
            }

            for (int np : touched_products) {
                mask[np][0] |= to_add[np][0];
                mask[np][1] |= to_add[np][1];
                touched[np] = false;
                if (!is_active[np]) {
                    is_active[np] = true;
                    active_products.push_back(np);
                }
            }
            touched_products.clear();
        }

        int target_bit = OFFSET + k;
        for (int p = limit; p >= 1; --p) {
            if (is_active[p]) {
                if (mask[p][0].test(target_bit) || mask[p][1].test(target_bit)) {
                    return p;
                }
            }
        }
        return -1;
    }

    bool canMakeZero(const vector<int>& nums, int k) {
        BS no_zero[2];
        BS has_zero[2];

        for (int x : nums) {
            if (x == 0) {
                BS new_has0 = has_zero[0] | has_zero[1] | no_zero[1];
                BS new_has1 = has_zero[1] | has_zero[0] | no_zero[0];
                new_has1.set(OFFSET);
                has_zero[0] = new_has0;
                has_zero[1] = new_has1;
            } else {
                BS add_no0 = no_zero[1] >> x;
                BS add_no1 = (no_zero[0] << x);
                add_no1.set(OFFSET + x);

                BS add_has0 = has_zero[1] >> x;
                BS add_has1 = has_zero[0] << x;

                no_zero[0] |= add_no0;
                no_zero[1] |= add_no1;
                has_zero[0] |= add_has0;
                has_zero[1] |= add_has1;
            }
        }

        int target_bit = OFFSET + k;
        return has_zero[0].test(target_bit) || has_zero[1].test(target_bit);
    }

public:
    int maxProduct(vector<int>& nums, int k, int limit) {
        int total_sum = 0;
        bool has_zero = false;
        for (int x : nums) {
            total_sum += x;
            if (x == 0) has_zero = true;
        }
        if (abs(k) > total_sum) return -1;

        int pos_ans = maxPosProduct(nums, k, limit);
        if (pos_ans != -1) return pos_ans;

        if (has_zero && canMakeZero(nums, k)) {
            return 0;
        }

        return -1;
    }
};
```

#### Go

```go
func maxProduct(nums []int, k int, limit int) int {
    totalSum := 0
    hasZero := false
    for _, x := range nums {
        totalSum += x
        if x == 0 {
            hasZero = true
        }
    }
    if k > totalSum || k < -totalSum {
        return -1
    }

    const W = 57
    const OFFSET = 1800

    shiftLeftAndOr := func(src []uint64, shift int, dst []uint64) {
        rshift := 64 - shift
        dst[0] |= (src[0] << shift)
        for i := 1; i < W; i++ {
            dst[i] |= (src[i] << shift) | (src[i-1] >> rshift)
        }
    }

    shiftRightAndOr := func(src []uint64, shift int, dst []uint64) {
        lshift := 64 - shift
        for i := 0; i < W-1; i++ {
            dst[i] |= (src[i] >> shift) | (src[i+1] << lshift)
        }
        dst[W-1] |= (src[W-1] >> shift)
    }

    setBit := func(arr []uint64, bit int) {
        arr[bit>>6] |= (1 << (bit & 63))
    }

    testBit := func(arr []uint64, bit int) bool {
        return (arr[bit>>6] & (1 << (bit & 63))) != 0
    }

    maxPosProduct := func() int {
        mask0 := make([][]uint64, limit+1)
        mask1 := make([][]uint64, limit+1)
        toAdd0 := make([][]uint64, limit+1)
        toAdd1 := make([][]uint64, limit+1)
        for i := 0; i <= limit; i++ {
            mask0[i] = make([]uint64, W)
            mask1[i] = make([]uint64, W)
            toAdd0[i] = make([]uint64, W)
            toAdd1[i] = make([]uint64, W)
        }

        isActive := make([]bool, limit+1)
        touched := make([]bool, limit+1)
        activeProducts := make([]int, 0, limit+1)
        touchedProducts := make([]int, 0, limit+1)

        for _, x := range nums {
            if x == 0 {
                continue
            }

            if x <= limit {
                if !touched[x] {
                    touched[x] = true
                    touchedProducts = append(touchedProducts, x)
                    for j := 0; j < W; j++ {
                        toAdd0[x][j] = 0
                        toAdd1[x][j] = 0
                    }
                }
                setBit(toAdd1[x], OFFSET+x)
            }

            for _, p := range activeProducts {
                np := p * x
                if np <= limit {
                    if !touched[np] {
                        touched[np] = true
                        touchedProducts = append(touchedProducts, np)
                        for j := 0; j < W; j++ {
                            toAdd0[np][j] = 0
                            toAdd1[np][j] = 0
                        }
                    }
                    shiftLeftAndOr(mask0[p], x, toAdd1[np])
                    shiftRightAndOr(mask1[p], x, toAdd0[np])
                }
            }

            for _, np := range touchedProducts {
                for j := 0; j < W; j++ {
                    mask0[np][j] |= toAdd0[np][j]
                    mask1[np][j] |= toAdd1[np][j]
                }
                touched[np] = false
                if !isActive[np] {
                    isActive[np] = true
                    activeProducts = append(activeProducts, np)
                }
            }
            touchedProducts = touchedProducts[:0]
        }

        targetBit := OFFSET + k
        for p := limit; p >= 1; p-- {
            if isActive[p] {
                if testBit(mask0[p], targetBit) || testBit(mask1[p], targetBit) {
                    return p
                }
            }
        }
        return -1
    }

    canMakeZero := func() bool {
        noZero := [2][]uint64{make([]uint64, W), make([]uint64, W)}
        hasZero := [2][]uint64{make([]uint64, W), make([]uint64, W)}

        addNo0 := make([]uint64, W)
        addNo1 := make([]uint64, W)
        addHas0 := make([]uint64, W)
        addHas1 := make([]uint64, W)
        newHas0 := make([]uint64, W)
        newHas1 := make([]uint64, W)

        for _, x := range nums {
            if x == 0 {
                for i := 0; i < W; i++ {
                    newHas0[i] = hasZero[0][i] | hasZero[1][i] | noZero[1][i]
                    newHas1[i] = hasZero[1][i] | hasZero[0][i] | noZero[0][i]
                }
                setBit(newHas1, OFFSET)
                copy(hasZero[0], newHas0)
                copy(hasZero[1], newHas1)
            } else {
                for i := 0; i < W; i++ {
                    addNo0[i] = 0
                    addNo1[i] = 0
                    addHas0[i] = 0
                    addHas1[i] = 0
                }

                shiftRightAndOr(noZero[1], x, addNo0)
                shiftLeftAndOr(noZero[0], x, addNo1)
                setBit(addNo1, OFFSET+x)

                shiftRightAndOr(hasZero[1], x, addHas0)
                shiftLeftAndOr(hasZero[0], x, addHas1)

                for i := 0; i < W; i++ {
                    noZero[0][i] |= addNo0[i]
                    noZero[1][i] |= addNo1[i]
                    hasZero[0][i] |= addHas0[i]
                    hasZero[1][i] |= addHas1[i]
                }
            }
        }

        targetBit := OFFSET + k
        return testBit(hasZero[0], targetBit) || testBit(hasZero[1], targetBit)
    }

    posAns := maxPosProduct()
    if posAns != -1 {
        return posAns
    }

    if hasZero && canMakeZero() {
        return 0
    }

    return -1
}
```

#### TypesScript

```ts
function maxProduct(nums: number[], k: number, limit: number): number {
    let totalSum = 0;
    let hasZero = false;
    for (let i = 0; i < nums.length; i++) {
        totalSum += nums[i];
        if (nums[i] === 0) hasZero = true;
    }
    if (Math.abs(k) > totalSum) return -1;

    const OFFSET = 1800;

    function maxPosProduct(): number {
        const mask0: bigint[] = new Array(limit + 1).fill(0n);
        const mask1: bigint[] = new Array(limit + 1).fill(0n);
        const isActive = new Uint8Array(limit + 1);
        const activeProducts: number[] = [];

        for (let i = 0; i < nums.length; i++) {
            const x = nums[i];
            if (x === 0) continue;

            const bigX = BigInt(x);
            const toAdd0 = new Map<number, bigint>();
            const toAdd1 = new Map<number, bigint>();

            if (x <= limit) {
                toAdd1.set(x, 1n << BigInt(OFFSET + x));
            }

            for (let j = 0; j < activeProducts.length; j++) {
                const p = activeProducts[j];
                const np = p * x;
                if (np <= limit) {
                    const s1 = mask0[p] << bigX;
                    const s0 = mask1[p] >> bigX;
                    if (s1 !== 0n) {
                        toAdd1.set(np, (toAdd1.get(np) || 0n) | s1);
                    }
                    if (s0 !== 0n) {
                        toAdd0.set(np, (toAdd0.get(np) || 0n) | s0);
                    }
                }
            }

            const touched = new Set<number>([...toAdd0.keys(), ...toAdd1.keys()]);
            for (const np of touched) {
                if (toAdd0.has(np)) mask0[np] |= toAdd0.get(np)!;
                if (toAdd1.has(np)) mask1[np] |= toAdd1.get(np)!;
                if (!isActive[np]) {
                    isActive[np] = 1;
                    activeProducts.push(np);
                }
            }
        }

        const targetBit = BigInt(OFFSET + k);
        for (let p = limit; p >= 1; p--) {
            if (isActive[p]) {
                if (
                    ((mask0[p] >> targetBit) & 1n) === 1n ||
                    ((mask1[p] >> targetBit) & 1n) === 1n
                ) {
                    return p;
                }
            }
        }
        return -1;
    }

    function canMakeZero(): boolean {
        let no0 = 0n,
            no1 = 0n,
            has0 = 0n,
            has1 = 0n;

        for (let i = 0; i < nums.length; i++) {
            const x = nums[i];
            if (x === 0) {
                const newHas0 = has0 | has1 | no1;
                const newHas1 = has1 | has0 | no0 | (1n << BigInt(OFFSET));
                has0 = newHas0;
                has1 = newHas1;
            } else {
                const bigX = BigInt(x);
                const addNo0 = no1 >> bigX;
                const addNo1 = (no0 << bigX) | (1n << BigInt(OFFSET + x));

                const addHas0 = has1 >> bigX;
                const addHas1 = has0 << bigX;

                no0 |= addNo0;
                no1 |= addNo1;
                has0 |= addHas0;
                has1 |= addHas1;
            }
        }

        const targetBit = BigInt(OFFSET + k);
        return ((has0 >> targetBit) & 1n) === 1n || ((has1 >> targetBit) & 1n) === 1n;
    }

    const posAns = maxPosProduct();
    if (posAns !== -1) return posAns;

    if (hasZero && canMakeZero()) {
        return 0;
    }

    return -1;
}
```

#### JavaScript

```js
/**
 * @param {number[]} nums
 * @param {number} k
 * @param {number} limit
 * @return {number}
 */
var maxProduct = function (nums, k, limit) {
    let totalSum = 0;
    let hasZero = false;
    for (let i = 0; i < nums.length; i++) {
        totalSum += nums[i];
        if (nums[i] === 0) hasZero = true;
    }
    if (Math.abs(k) > totalSum) return -1;

    const OFFSET = 1800;

    function maxPosProduct() {
        const mask0 = new Array(limit + 1).fill(0n);
        const mask1 = new Array(limit + 1).fill(0n);
        const isActive = new Uint8Array(limit + 1);
        const activeProducts = [];

        for (let i = 0; i < nums.length; i++) {
            const x = nums[i];
            if (x === 0) continue;

            const bigX = BigInt(x);
            const toAdd0 = new Map();
            const toAdd1 = new Map();

            if (x <= limit) {
                toAdd1.set(x, 1n << BigInt(OFFSET + x));
            }

            for (let j = 0; j < activeProducts.length; j++) {
                const p = activeProducts[j];
                const np = p * x;
                if (np <= limit) {
                    const s1 = mask0[p] << bigX;
                    const s0 = mask1[p] >> bigX;
                    if (s1 !== 0n) {
                        toAdd1.set(np, (toAdd1.get(np) || 0n) | s1);
                    }
                    if (s0 !== 0n) {
                        toAdd0.set(np, (toAdd0.get(np) || 0n) | s0);
                    }
                }
            }

            const touched = new Set([...toAdd0.keys(), ...toAdd1.keys()]);
            for (const np of touched) {
                if (toAdd0.has(np)) mask0[np] |= toAdd0.get(np);
                if (toAdd1.has(np)) mask1[np] |= toAdd1.get(np);
                if (!isActive[np]) {
                    isActive[np] = 1;
                    activeProducts.push(np);
                }
            }
        }

        const targetBit = BigInt(OFFSET + k);
        for (let p = limit; p >= 1; p--) {
            if (isActive[p]) {
                if (
                    ((mask0[p] >> targetBit) & 1n) === 1n ||
                    ((mask1[p] >> targetBit) & 1n) === 1n
                ) {
                    return p;
                }
            }
        }
        return -1;
    }

    function canMakeZero() {
        let no0 = 0n,
            no1 = 0n,
            has0 = 0n,
            has1 = 0n;

        for (let i = 0; i < nums.length; i++) {
            const x = nums[i];
            if (x === 0) {
                const newHas0 = has0 | has1 | no1;
                const newHas1 = has1 | has0 | no0 | (1n << BigInt(OFFSET));
                has0 = newHas0;
                has1 = newHas1;
            } else {
                const bigX = BigInt(x);
                const addNo0 = no1 >> bigX;
                const addNo1 = (no0 << bigX) | (1n << BigInt(OFFSET + x));

                const addHas0 = has1 >> bigX;
                const addHas1 = has0 << bigX;

                no0 |= addNo0;
                no1 |= addNo1;
                has0 |= addHas0;
                has1 |= addHas1;
            }
        }

        const targetBit = BigInt(OFFSET + k);
        return ((has0 >> targetBit) & 1n) === 1n || ((has1 >> targetBit) & 1n) === 1n;
    }

    const posAns = maxPosProduct();
    if (posAns !== -1) return posAns;

    if (hasZero && canMakeZero()) {
        return 0;
    }

    return -1;
};
```

#### C#

```cs
public class Solution {
    private const int W = 57;
    private const int OFFSET = 1800;

    private static void ShiftLeftAndOr(ulong[] src, int shift, ulong[] dst) {
        int rshift = 64 - shift;
        dst[0] |= (src[0] << shift);
        for (int i = 1; i < W; i++) {
            dst[i] |= (src[i] << shift) | (src[i - 1] >> rshift);
        }
    }

    private static void ShiftRightAndOr(ulong[] src, int shift, ulong[] dst) {
        int lshift = 64 - shift;
        for (int i = 0; i < W - 1; i++) {
            dst[i] |= (src[i] >> shift) | (src[i + 1] << lshift);
        }
        dst[W - 1] |= (src[W - 1] >> shift);
    }

    private static void SetBit(ulong[] arr, int bit) {
        arr[bit >> 6] |= (1UL << (bit & 63));
    }

    private static bool TestBit(ulong[] arr, int bit) {
        return (arr[bit >> 6] & (1UL << (bit & 63))) != 0;
    }

    private int MaxPosProduct(int[] nums, int k, int limit) {
        ulong[][] mask0 = new ulong[limit + 1][];
        ulong[][] mask1 = new ulong[limit + 1][];
        ulong[][] toAdd0 = new ulong[limit + 1][];
        ulong[][] toAdd1 = new ulong[limit + 1][];

        for (int i = 0; i <= limit; i++) {
            mask0[i] = new ulong[W];
            mask1[i] = new ulong[W];
            toAdd0[i] = new ulong[W];
            toAdd1[i] = new ulong[W];
        }

        bool[] isActive = new bool[limit + 1];
        bool[] touched = new bool[limit + 1];
        int[] activeProducts = new int[limit + 1];
        int activeCount = 0;
        int[] touchedProducts = new int[limit + 1];
        int touchedCount = 0;

        foreach (int x in nums) {
            if (x == 0) continue;

            if (x <= limit) {
                if (!touched[x]) {
                    touched[x] = true;
                    touchedProducts[touchedCount++] = x;
                    Array.Clear(toAdd0[x], 0, W);
                    Array.Clear(toAdd1[x], 0, W);
                }
                SetBit(toAdd1[x], OFFSET + x);
            }

            for (int i = 0; i < activeCount; i++) {
                int p = activeProducts[i];
                int np = p * x;
                if (np <= limit) {
                    if (!touched[np]) {
                        touched[np] = true;
                        touchedProducts[touchedCount++] = np;
                        Array.Clear(toAdd0[np], 0, W);
                        Array.Clear(toAdd1[np], 0, W);
                    }
                    ShiftLeftAndOr(mask0[p], x, toAdd1[np]);
                    ShiftRightAndOr(mask1[p], x, toAdd0[np]);
                }
            }

            for (int i = 0; i < touchedCount; i++) {
                int np = touchedProducts[i];
                for (int j = 0; j < W; j++) {
                    mask0[np][j] |= toAdd0[np][j];
                    mask1[np][j] |= toAdd1[np][j];
                }
                touched[np] = false;
                if (!isActive[np]) {
                    isActive[np] = true;
                    activeProducts[activeCount++] = np;
                }
            }
            touchedCount = 0;
        }

        int targetBit = OFFSET + k;
        for (int p = limit; p >= 1; p--) {
            if (isActive[p]) {
                if (TestBit(mask0[p], targetBit) || TestBit(mask1[p], targetBit)) {
                    return p;
                }
            }
        }
        return -1;
    }

    private bool CanMakeZero(int[] nums, int k) {
        ulong[][] noZero = new ulong[2][] { new ulong[W], new ulong[W] };
        ulong[][] hasZero = new ulong[2][] { new ulong[W], new ulong[W] };

        ulong[] addNo0 = new ulong[W];
        ulong[] addNo1 = new ulong[W];
        ulong[] addHas0 = new ulong[W];
        ulong[] addHas1 = new ulong[W];
        ulong[] newHas0 = new ulong[W];
        ulong[] newHas1 = new ulong[W];

        foreach (int x in nums) {
            if (x == 0) {
                for (int i = 0; i < W; i++) {
                    newHas0[i] = hasZero[0][i] | hasZero[1][i] | noZero[1][i];
                    newHas1[i] = hasZero[1][i] | hasZero[0][i] | noZero[0][i];
                }
                SetBit(newHas1, OFFSET);
                Array.Copy(newHas0, hasZero[0], W);
                Array.Copy(newHas1, hasZero[1], W);
            } else {
                Array.Clear(addNo0, 0, W);
                Array.Clear(addNo1, 0, W);
                Array.Clear(addHas0, 0, W);
                Array.Clear(addHas1, 0, W);

                ShiftRightAndOr(noZero[1], x, addNo0);
                ShiftLeftAndOr(noZero[0], x, addNo1);
                SetBit(addNo1, OFFSET + x);

                ShiftRightAndOr(hasZero[1], x, addHas0);
                ShiftLeftAndOr(hasZero[0], x, addHas1);

                for (int i = 0; i < W; i++) {
                    noZero[0][i] |= addNo0[i];
                    noZero[1][i] |= addNo1[i];
                    hasZero[0][i] |= addHas0[i];
                    hasZero[1][i] |= addHas1[i];
                }
            }
        }

        int targetBit = OFFSET + k;
        return TestBit(hasZero[0], targetBit) || TestBit(hasZero[1], targetBit);
    }

    public int MaxProduct(int[] nums, int k, int limit) {
        int totalSum = 0;
        bool hasZero = false;
        foreach (int x in nums) {
            totalSum += x;
            if (x == 0) hasZero = true;
        }
        if (Math.Abs(k) > totalSum) return -1;

        int posAns = MaxPosProduct(nums, k, limit);
        if (posAns != -1) return posAns;

        if (hasZero && CanMakeZero(nums, k)) {
            return 0;
        }

        return -1;
    }
}
```

<!-- tabs:end -->

<!-- solution:end -->

<!-- problem:end -->
