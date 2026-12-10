public class Solution {
    public int MissingInteger(int[] nums) {
        int s = nums[0];
        for (int j = 1; j < nums.Length && nums[j] == nums[j - 1] + 1; ++j) {
            s += nums[j];
        }

        const int m = 51;
        bool[] st = new bool[m];
        foreach (int x in nums) {
            st[x] = true;
        }

        while (s < m && st[s]) {
            ++s;
        }
        return s;
    }
}
