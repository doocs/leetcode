/**
 * @param {string} expression
 * @return {number[]}
 */
var diffWaysToCompute = function (expression) {
    const memo = new Map();
    function dfs(exp) {
        const cached = memo.get(exp);
        if (cached !== undefined) return cached;
        if (exp.length < 3) {
            const val = [Number(exp)];
            memo.set(exp, val);
            return val;
        }
        const result = [];
        const len = exp.length;
        for (let i = 0; i < len; ++i) {
            const op = exp.charCodeAt(i);
            if (op !== 43 && op !== 45 && op !== 42) continue;

            const leftResults = dfs(exp.slice(0, i));
            const rightResults = dfs(exp.slice(i + 1));

            for (let l = 0; l < leftResults.length; ++l) {
                const a = leftResults[l];
                for (let r = 0; r < rightResults.length; ++r) {
                    const b = rightResults[r];
                    if (op === 43) result.push(a + b);
                    else if (op === 45) result.push(a - b);
                    else result.push(a * b);
                }
            }
        }
        memo.set(exp, result);
        return result;
    }
    return dfs(expression);
};
