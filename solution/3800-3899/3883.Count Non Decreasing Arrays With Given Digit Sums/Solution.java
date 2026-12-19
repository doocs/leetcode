class Solution {
    public int countArrays(int[] digitSum) {
        final int MOD = 1_000_000_007;

        for (int d : digitSum) {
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
        if (first.length == 0) return 0;

        int[] dp = new int[first.length];
        Arrays.fill(dp, 1);

        for (int i = 1; i < digitSum.length; i++) {
            int[] prevNums = numsWithSum[digitSum[i - 1]];
            int[] currNums = numsWithSum[digitSum[i]];

            if (currNums.length == 0) return 0;

            int[] nextDp = new int[currNums.length];
            int runningSum = 0;
            int j = 0;

            for (int k = 0; k < currNums.length; k++) {
                while (j < prevNums.length && prevNums[j] <= currNums[k]) {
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
        for (int val : dp) {
            total += val;
            if (total >= MOD) total -= MOD;
        }

        return total;
    }
}