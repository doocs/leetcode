
using System;
using System.Text;

public class Solution {
    private static readonly int[] P2 = { 0, 0, 1, 0, 2, 0, 1, 0, 3, 0 };
    private static readonly int[] P3 = { 0, 0, 0, 1, 0, 0, 1, 0, 0, 2 };
    private static readonly int[] P5 = { 0, 0, 0, 0, 0, 1, 0, 0, 0, 0 };
    private static readonly int[] P7 = { 0, 0, 0, 0, 0, 0, 0, 1, 0, 0 };
    public string SmallestNumber(string num, long t) {
        int req2 = 0, req3 = 0, req5 = 0, req7 = 0;
        while (t % 2 == 0) { req2++; t /= 2; }
        while (t % 3 == 0) { req3++; t /= 3; }
        while (t % 5 == 0) { req5++; t /= 5; }
        while (t % 7 == 0) { req7++; t /= 7; }
        if (t != 1) return "-1";
        int[] digitCounts = new int[10];
        int GetDigits(int p2, int p3, int p5, int p7) {
            int c8 = p2 / 3;
            int r2 = p2 % 3;
            int c9 = p3 / 2;
            int r3 = p3 % 2;
            int c4 = r2 / 2;
            int c2 = r2 % 2;
            int c3 = r3;
            int c6 = 0;
            if (c2 == 1 && c3 == 1) {
                c2 = 0;
                c3 = 0;
                c6 = 1;
            }
            if (c3 == 1 && c4 == 1) {
                c2 = 1;
                c6 = 1;
                c3 = 0;
                c4 = 0;
            }
            digitCounts[2] = c2;
            digitCounts[3] = c3;
            digitCounts[4] = c4;
            digitCounts[5] = p5;
            digitCounts[6] = c6;
            digitCounts[7] = p7;
            digitCounts[8] = c8;
            digitCounts[9] = c9;
            return c2 + c3 + c4 + p5 + c6 + p7 + c8 + c9;
        }
        void AppendSuffix(StringBuilder sb) {
            for (int d = 2; d <= 9; d++) {
                if (digitCounts[d] > 0) {
                    sb.Append((char)('0' + d), digitCounts[d]);
                }
            }
        }
        int n = num.Length;
        int pref2 = 0, pref3 = 0, pref5 = 0, pref7 = 0;
        int firstZero = -1;
        for (int i = 0; i < n; i++) {
            int d = num[i] - '0';
            if (d == 0 && firstZero == -1) {
                firstZero = i;
            }
            pref2 += P2[d];
            pref3 += P3[d];
            pref5 += P5[d];
            pref7 += P7[d];
        }
        if (firstZero == -1) {
            firstZero = n;
            if (pref2 >= req2 && pref3 >= req3 && pref5 >= req5 && pref7 >= req7) {
                return num;
            }
        }
        for (int i = n - 1; i >= 0; i--) {
            int d = num[i] - '0';
            pref2 -= P2[d];
            pref3 -= P3[d];
            pref5 -= P5[d];
            pref7 -= P7[d];

            if (i > firstZero) continue;

            int space = n - 1 - i;
            for (int bigger = d + 1; bigger <= 9; bigger++) {
                int rem2 = Math.Max(0, req2 - pref2 - P2[bigger]);
                int rem3 = Math.Max(0, req3 - pref3 - P3[bigger]);
                int rem5 = Math.Max(0, req5 - pref5 - P5[bigger]);
                int rem7 = Math.Max(0, req7 - pref7 - P7[bigger]);

                int neededLen = GetDigits(rem2, rem3, rem5, rem7);
                if (neededLen <= space) {
                    StringBuilder sb = new StringBuilder(n);
                    sb.Append(num, 0, i);
                    sb.Append((char)('0' + bigger));
                    sb.Append('1', space - neededLen);
                    AppendSuffix(sb);
                    return sb.ToString();
                }
            }
        }
        int extLen = GetDigits(req2, req3, req5, req7);
        int totalLen = Math.Max(n + 1, extLen);
        StringBuilder res = new StringBuilder(totalLen);
        res.Append('1', totalLen - extLen);
        AppendSuffix(res);
        return res.ToString();
    }
}
