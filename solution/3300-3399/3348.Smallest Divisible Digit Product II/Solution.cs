public class Solution {
    private static readonly int[][] digitPrimes = new int[][] {
        new int[] { 0, 0, 0, 0 },
        new int[] { 0, 0, 0, 0 },
        new int[] { 1, 0, 0, 0 },
        new int[] { 0, 1, 0, 0 },
        new int[] { 2, 0, 0, 0 },
        new int[] { 0, 0, 1, 0 },
        new int[] { 1, 1, 0, 0 },
        new int[] { 0, 0, 0, 1 },
        new int[] { 3, 0, 0, 0 },
        new int[] { 0, 2, 0, 0 },
    };

    public string SmallestNumber(string num, long t) {
        int[] required = new int[4];
        if (!factorize(t, required)) {
            return "-1";
        }
        int[] need = toDigits(required);
        if (sum(need) > num.Length) {
            return construct(need);
        }

        int[] prefix = new int[4];
        for (int i = 0; i < num.Length; ++i) {
            add(prefix, digitPrimes[num[i] - '0']);
        }
        int firstZero = num.IndexOf('0');
        if (firstZero == -1) {
            firstZero = num.Length;
            if (isSubset(required, prefix)) {
                return num;
            }
        }

        int n = num.Length;
        for (int i = n - 1; i >= 0; --i) {
            subtractInPlace(prefix, digitPrimes[num[i] - '0']);
            int space = n - 1 - i;
            if (i > firstZero) {
                continue;
            }
            for (int bigger = num[i] - '0' + 1; bigger < 10; ++bigger) {
                int[] suffix = toDigits(subtract(subtract(required, prefix), digitPrimes[bigger]));
                if (sum(suffix) <= space) {
                    var ans = new StringBuilder();
                    ans.Append(num, 0, i);
                    ans.Append((char) ('0' + bigger));
                    ans.Append(new string('1', space - sum(suffix)));
                    ans.Append(construct(suffix));
                    return ans.ToString();
                }
            }
        }
        int[] ext = toDigits(required);
        return new string('1', n + 1 - sum(ext)) + construct(ext);
    }

    private bool factorize(long t, int[] counts) {
        int[] primes = { 2, 3, 5, 7 };
        for (int i = 0; i < 4; ++i) {
            while (t % primes[i] == 0) {
                t /= primes[i];
                ++counts[i];
            }
        }
        return t == 1;
    }

    private int[] toDigits(int[] primes) {
        int count8 = primes[0] / 3;
        int remaining2 = primes[0] % 3;
        int count9 = primes[1] / 2;
        int count3 = primes[1] % 2;
        int count4 = remaining2 / 2;
        int count2 = remaining2 % 2;
        int count6 = 0;
        if (count2 == 1 && count3 == 1) {
            count2 = 0;
            count3 = 0;
            count6 = 1;
        }
        if (count3 == 1 && count4 == 1) {
            count2 = 1;
            count6 = 1;
            count3 = 0;
            count4 = 0;
        }
        return new int[] {
            0, 0, count2, count3, count4, primes[2], count6, primes[3], count8, count9,
        };
    }

    private string construct(int[] digits) {
        var sb = new StringBuilder();
        for (int d = 2; d < 10; ++d) {
            sb.Append(new string((char) ('0' + d), digits[d]));
        }
        return sb.ToString();
    }

    private bool isSubset(int[] a, int[] b) {
        for (int i = 0; i < a.Length; ++i) {
            if (b[i] < a[i]) {
                return false;
            }
        }
        return true;
    }

    private int[] subtract(int[] a, int[] b) {
        int[] res = new int[a.Length];
        for (int i = 0; i < a.Length; ++i) {
            res[i] = Math.Max(0, a[i] - b[i]);
        }
        return res;
    }

    private void subtractInPlace(int[] a, int[] b) {
        for (int i = 0; i < a.Length; ++i) {
            a[i] = Math.Max(0, a[i] - b[i]);
        }
    }

    private void add(int[] a, int[] b) {
        for (int i = 0; i < a.Length; ++i) {
            a[i] += b[i];
        }
    }

    private int sum(int[] a) {
        int s = 0;
        foreach (int v in a) {
            s += v;
        }
        return s;
    }
}
