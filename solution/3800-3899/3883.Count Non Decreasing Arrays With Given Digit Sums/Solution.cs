public class Solution {
    public int CountArrays(int[] digitSum) {
        const int MOD = 1_000_000_007;

        foreach (int d in digitSum) {
            if (d > 31) return 0;
        }

        int[] count = new int[32];
        for (int i = 0; i <= 5000; i++) {
            int s = 0, temp = i;
            while (temp > 0) {
                s += temp % 10;
                temp /= 10;
            }
            count[s]++;
        }

        int[][] numsWithSum = new int[32][];
        for (int s = 0; s < 32; s++) {
            numsWithSum[s] = new int[count[s]];
        }

        int[] ptr = new int[32];
        for (int i = 0; i <= 5000; i++) {
            int s = 0, temp = i;
            while (temp > 0) {
                s += temp % 10;
                temp /= 10;
            }
            numsWithSum[s][ptr[s]++] = i;
        }

        int[] first = numsWithSum[digitSum[0]];
        if (first.Length == 0) return 0;

        int[] dp = new int[first.Length];
        Array.Fill(dp, 1);

        for (int i = 1; i < digitSum.Length; i++) {
            int[] prevNums = numsWithSum[digitSum[i - 1]];
            int[] currNums = numsWithSum[digitSum[i]];

            if (currNums.Length == 0) return 0;

            int[] nextDp = new int[currNums.Length];
            int runningSum = 0;
            int j = 0;

            for (int k = 0; k < currNums.Length; k++) {
                while (j < prevNums.Length && prevNums[j] <= currNums[k]) {
                    runningSum += dp[j];
                    if (runningSum >= MOD) runningSum -= MOD;
                    j++;
                }
                nextDp[k] = runningSum;
            }

            if (j == 0) return 0;
            dp = nextDp;
        }

        int total = 0;
        foreach (int val in dp) {
            total += val;
            if (total >= MOD) total -= MOD;
        }

        return total;
    }
}