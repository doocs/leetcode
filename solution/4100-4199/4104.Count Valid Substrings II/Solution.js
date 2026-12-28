/**
 * @param {string} s
 * @return {number}
 */
var countValidSubstrings = function (s) {
    let a = -1,
        b = -1,
        c = -1;
    let res = 0;
    const n = s.length;

    for (let i = 0; i < n; i++) {
        const code = s.charCodeAt(i);
        if (code === 97) {
            // 'a'
            a = i;
        } else if (code === 98) {
            // 'b'
            b = a;
        } else {
            // 'c'
            c = b;
        }
        res += i - c;
    }

    return res;
};
