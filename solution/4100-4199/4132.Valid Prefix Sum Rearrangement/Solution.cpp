class Solution {
public:
    vector<int> rearrangeArray(vector<int>& nums, long long k) {
        ranges::sort(nums);
        int n = nums.size();
        long long s = 0;
        for (int i = 0; i < n; i++) {
            s += nums[i];
            if (s < k) {
                continue;
            }
            if (s > k) {
                break;
            }
            if (i == n - 1 || nums[0] == nums[n - 1]) {
                return {};
            }
            if (nums[i] == nums[n - 1]) {
                swap(nums[i], nums[0]);
            }
            swap(nums[i], nums[n - 1]);
        }
        return nums;
    }
};