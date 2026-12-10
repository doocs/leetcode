function smallestNumber(num: string, t: number): string {
    const digitPrimes: number[][] = [
        [0, 0, 0, 0],
        [0, 0, 0, 0],
        [1, 0, 0, 0],
        [0, 1, 0, 0],
        [2, 0, 0, 0],
        [0, 0, 1, 0],
        [1, 1, 0, 0],
        [0, 0, 0, 1],
        [3, 0, 0, 0],
        [0, 2, 0, 0],
    ];

    const factorize = (target: number): [number[], boolean] => {
        const counts = [0, 0, 0, 0];
        const primes = [2, 3, 5, 7];
        for (let i = 0; i < 4; ++i) {
            while (target % primes[i] === 0) {
                target = Math.floor(target / primes[i]);
                ++counts[i];
            }
        }
        return [counts, target === 1];
    };

    const subtract = (a: number[], b: number[]): number[] => a.map((x, i) => Math.max(0, x - b[i]));

    const subtractInPlace = (a: number[], b: number[]) => {
        for (let i = 0; i < a.length; ++i) {
            a[i] = Math.max(0, a[i] - b[i]);
        }
    };

    const add = (a: number[], b: number[]) => {
        for (let i = 0; i < a.length; ++i) {
            a[i] += b[i];
        }
    };

    const toDigits = (primes: number[]): number[] => {
        const count8 = Math.floor(primes[0] / 3);
        const remaining2 = primes[0] % 3;
        const count9 = Math.floor(primes[1] / 2);
        let count3 = primes[1] % 2;
        let count4 = Math.floor(remaining2 / 2);
        let count2 = remaining2 % 2;
        let count6 = 0;
        if (count2 === 1 && count3 === 1) {
            count2 = 0;
            count3 = 0;
            count6 = 1;
        }
        if (count3 === 1 && count4 === 1) {
            count2 = 1;
            count6 = 1;
            count3 = 0;
            count4 = 0;
        }
        return [0, 0, count2, count3, count4, primes[2], count6, primes[3], count8, count9];
    };

    const construct = (digits: number[]): string => {
        let res = '';
        for (let d = 2; d < 10; ++d) {
            res += String(d).repeat(digits[d]);
        }
        return res;
    };

    const isSubset = (a: number[], b: number[]): boolean => {
        for (let i = 0; i < a.length; ++i) {
            if (b[i] < a[i]) {
                return false;
            }
        }
        return true;
    };

    const sum = (a: number[]): number => {
        let s = 0;
        for (const v of a) {
            s += v;
        }
        return s;
    };

    const [required, ok] = factorize(t);
    if (!ok) {
        return '-1';
    }
    const need = toDigits(required);
    if (sum(need) > num.length) {
        return construct(need);
    }

    const prefix = [0, 0, 0, 0];
    for (let i = 0; i < num.length; ++i) {
        add(prefix, digitPrimes[num.charCodeAt(i) - '0'.charCodeAt(0)]);
    }
    let firstZero = num.indexOf('0');
    if (firstZero === -1) {
        firstZero = num.length;
        if (isSubset(required, prefix)) {
            return num;
        }
    }

    const n = num.length;
    for (let i = n - 1; i >= 0; --i) {
        subtractInPlace(prefix, digitPrimes[num.charCodeAt(i) - '0'.charCodeAt(0)]);
        const space = n - 1 - i;
        if (i > firstZero) {
            continue;
        }
        const digit = num.charCodeAt(i) - '0'.charCodeAt(0);
        for (let bigger = digit + 1; bigger < 10; ++bigger) {
            const suffix = toDigits(subtract(subtract(required, prefix), digitPrimes[bigger]));
            if (sum(suffix) <= space) {
                return (
                    num.slice(0, i) + bigger + '1'.repeat(space - sum(suffix)) + construct(suffix)
                );
            }
        }
    }
    const ext = toDigits(required);
    return '1'.repeat(n + 1 - sum(ext)) + construct(ext);
}
