/**
 * @param {number[]} digitSum
 * @return {number}
 */
var countArrays = function (digitSum) {
    const MOD = 1000000007;

    for (let i = 0; i < digitSum.length; i++) {
        if (digitSum[i] > 31) return 0;
    }

    const numsWithSum = Array.from({ length: 32 }, () => []);
    for (let i = 0; i <= 5000; i++) {
        let s = 0,
            temp = i;
        while (temp > 0) {
            s += temp % 10;
            temp = Math.floor(temp / 10);
        }
        numsWithSum[s].push(i);
    }

    const first = numsWithSum[digitSum[0]];
    if (first.length === 0) return 0;

    let dp = new Int32Array(first.length);
    dp.fill(1);

    for (let i = 1; i < digitSum.length; i++) {
        const prevNums = numsWithSum[digitSum[i - 1]];
        const currNums = numsWithSum[digitSum[i]];

        if (currNums.length === 0) return 0;

        const nextDp = new Int32Array(currNums.length);
        let runningSum = 0;
        let j = 0;

        for (let k = 0; k < currNums.length; k++) {
            while (j < prevNums.length && prevNums[j] <= currNums[k]) {
                runningSum += dp[j];
                if (runningSum >= MOD) runningSum -= MOD;
                j++;
            }
            nextDp[k] = runningSum;
        }

        if (j === 0) return 0;
        dp = nextDp;
    }

    let total = 0;
    for (let i = 0; i < dp.length; i++) {
        total += dp[i];
        if (total >= MOD) total -= MOD;
    }

    return total;
};
