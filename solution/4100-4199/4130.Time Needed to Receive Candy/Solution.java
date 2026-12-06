class Solution {
    public int candyDistribution(int numAdults, int numChildren) {
        return 5 * Math.min((numChildren + 8) / 8, (numAdults + numChildren + 12) / 12) - 5;
    }
}