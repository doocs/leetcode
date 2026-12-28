/**
 * @param {string} s
 * @return {number}
 */
var countValidSubstrings = function (s) {
    let count = 0;
    let lastInvalid = -1;
    const n = s.length;

    for (let j = 0; j < n; j++) {
        if (s[j] === 'c' && j >= 2 && s[j - 1] === 'b' && s[j - 2] === 'a') {
            lastInvalid = j - 2;
        }
        count += j - lastInvalid;
    }

    return count;
};
