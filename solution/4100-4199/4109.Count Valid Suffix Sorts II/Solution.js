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
