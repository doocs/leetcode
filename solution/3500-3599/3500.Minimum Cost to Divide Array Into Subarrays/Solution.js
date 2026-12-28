/**
 * @param {number[]} nums
 * @param {number[]} cost
 * @param {number} k
 * @return {number}
 */
var minimumCost = function (nums, cost, k) {
    const n = nums.length;
    const prefN = new BigInt64Array(n + 1);
    const prefC = new BigInt64Array(n + 1);
    for (let i = 0; i < n; i++) {
        prefN[i + 1] = prefN[i] + BigInt(nums[i]);
        prefC[i + 1] = prefC[i] + BigInt(cost[i]);
    }

    const dp = new BigInt64Array(n + 1);
    const q = new Int32Array(n + 1);
    let head = 0,
        tail = 0;

    const bigK = BigInt(k);

    function evalLine(i, x) {
        return dp[i] - prefC[i] * x;
    }

    function isRedundant(l1, l2, l3) {
        const lhs = (dp[l3] - dp[l2]) * (prefC[l2] - prefC[l1]);
        const rhs = (dp[l2] - dp[l1]) * (prefC[l3] - prefC[l2]);
        return lhs <= rhs;
    }

    q[tail++] = 0;

    for (let j = 1; j <= n; j++) {
        const x = prefN[j] + bigK;

        while (head + 1 < tail && evalLine(q[head], x) >= evalLine(q[head + 1], x)) {
            head++;
        }

        const best = q[head];
        dp[j] = prefN[j] * prefC[j] + bigK * prefC[n] + evalLine(best, x);

        while (tail - head >= 2 && isRedundant(q[tail - 2], q[tail - 1], j)) {
            tail--;
        }
        q[tail++] = j;
    }

    return Number(dp[n]);
};
