/**
 * @param {string} a
 * @param {string} b
 * @param {number} x
 * @param {number} y
 * @return {boolean}
 */
var repeatedStringMatch = function (a, b, x, y) {
    const n = a.length;
    const m = b.length;

    if (n * x < m * y) {
        return false;
    }

    const repeatCount = Math.min(y, Math.floor(n / m) + 2);
    const s = b.repeat(repeatCount);

    const endLen = Math.min(n - 1, n * x - m * y) + s.length;
    const k = Math.ceil(endLen / n);
    const t = a.repeat(k).slice(0, endLen);

    return t.includes(s);
};
