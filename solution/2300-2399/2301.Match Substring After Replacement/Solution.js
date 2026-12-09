/**
 * @param {string} s
 * @param {string} sub
 * @param {character[][]} mappings
 * @return {boolean}
 */
var matchReplacement = function (s, sub, mappings) {
    const canMap = Array.from({ length: 128 }, () => new Uint8Array(128));
    for (let c = 0; c < 128; ++c) {
        canMap[c][c] = 1;
    }
    for (const [oldChar, newChar] of mappings) {
        canMap[oldChar.charCodeAt(0)][newChar.charCodeAt(0)] = 1;
    }

    const n = s.length,
        m = sub.length;
    for (let i = 0; i <= n - m; ++i) {
        int_loop: {
            let j = 0;
            while (j < m && canMap[sub.charCodeAt(j)][s.charCodeAt(i + j)]) {
                ++j;
            }
            if (j === m) return true;
        }
    }
    return false;
};
