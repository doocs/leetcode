/**
 * @param {string} s
 * @param {string[]} queries
 * @return {number[]}
 */
var balancedSplits = function (s, queries) {
    const n = s.length;
    const first = new Int32Array(26).fill(-1);
    const last = new Int32Array(26).fill(-1);

    for (let i = 0; i < n; ++i) {
        const c = s.charCodeAt(i) - 'a'.charCodeAt(0);
        if (first[c] === -1) {
            first[c] = i;
        }
        last[c] = i;
    }

    const memo = new Int32Array(676).fill(-2);
    const curFirst = new Int32Array(26);
    const curLast = new Int32Array(26);

    const qLen = queries.length;
    const ans = new Array(qLen);

    for (let k = 0; k < qLen; ++k) {
        const c = queries[k].charCodeAt(0) - 'a'.charCodeAt(0);
        const d = queries[k].charCodeAt(1) - 'a'.charCodeAt(0);
        const key = c * 26 + d;

        if (memo[key] !== -2) {
            ans[k] = memo[key];
            continue;
        }

        let m = 0;
        for (let x = c; x <= d; ++x) {
            if (first[x] !== -1) {
                curFirst[m] = first[x];
                curLast[m] = last[x];
                ++m;
            }
        }

        if (m === 0) {
            memo[key] = 0;
            ans[k] = 0;
            continue;
        }

        let d0 = 0;
        for (let j = 0; j < m; ++j) {
            if (curFirst[j] <= 0) {
                ++d0;
            }
            if (curLast[j] > 0) {
                --d0;
            }
        }

        if (d0 > 0) {
            memo[key] = -1;
            ans[k] = -1;
            continue;
        }
        if (d0 === 0) {
            memo[key] = 0;
            ans[k] = 0;
            continue;
        }

        let dEnd = 0;
        const end = n - 2;
        for (let j = 0; j < m; ++j) {
            if (curFirst[j] <= end) {
                ++dEnd;
            }
            if (curLast[j] > end) {
                --dEnd;
            }
        }

        if (dEnd < 0) {
            memo[key] = -1;
            ans[k] = -1;
            continue;
        }

        let lo = 1;
        let hi = end;
        while (lo < hi) {
            const mid = (lo + hi) >> 1;
            let diff = 0;
            for (let j = 0; j < m; ++j) {
                if (curFirst[j] <= mid) {
                    ++diff;
                }
                if (curLast[j] > mid) {
                    --diff;
                }
            }
            if (diff >= 0) {
                hi = mid;
            } else {
                lo = mid + 1;
            }
        }

        let finalDiff = 0;
        for (let j = 0; j < m; ++j) {
            if (curFirst[j] <= lo) {
                ++finalDiff;
            }
            if (curLast[j] > lo) {
                --finalDiff;
            }
        }

        memo[key] = finalDiff === 0 ? lo : -1;
        ans[k] = memo[key];
    }

    return ans;
};
