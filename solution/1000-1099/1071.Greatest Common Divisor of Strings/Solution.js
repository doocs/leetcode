/**
 * @param {string} str1
 * @param {string} str2
 * @return {string}
 */
var gcdOfStrings = function (str1, str2) {
    const m = str1.length,
        n = str2.length;
    let a = m,
        b = n;
    while (b !== 0) {
        const t = b;
        b = a % b;
        a = t;
    }
    const g = a;

    for (let i = 0; i < g; ++i) {
        if (str1.charCodeAt(i) !== str2.charCodeAt(i)) return '';
    }
    for (let i = g; i < m; ++i) {
        if (str1.charCodeAt(i) !== str1.charCodeAt(i - g)) return '';
    }
    for (let i = g; i < n; ++i) {
        if (str2.charCodeAt(i) !== str2.charCodeAt(i - g)) return '';
    }

    return str1.slice(0, g);
};
