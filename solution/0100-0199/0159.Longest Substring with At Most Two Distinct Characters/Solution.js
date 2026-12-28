/**
 * @param {string} s
 * @return {number}
 */
var lengthOfLongestSubstringTwoDistinct = function (s) {
    const cnt = new Map();
    let ans = 0;
    let j = 0;
    for (let i = 0; i < s.length; i++) {
        cnt.set(s[i], (cnt.get(s[i]) || 0) + 1);
        while (cnt.size > 2) {
            cnt.set(s[j], cnt.get(s[j]) - 1);
            if (cnt.get(s[j]) === 0) {
                cnt.delete(s[j]);
            }
            j++;
        }
        ans = Math.max(ans, i - j + 1);
    }
    return ans;
};
