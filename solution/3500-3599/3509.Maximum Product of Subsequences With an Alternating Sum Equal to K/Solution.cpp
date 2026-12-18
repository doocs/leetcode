static const auto fast_io = []() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    return 0;
}();

class Solution {
    static const int OFFSET = 1800;
    using BS = bitset<3605>;

    int maxPosProduct(const vector<int>& nums, int k, int limit) {
        vector<array<BS, 2>> mask(limit + 1);
        vector<array<BS, 2>> to_add(limit + 1);
        vector<bool> is_active(limit + 1, false);
        vector<bool> touched(limit + 1, false);
        vector<int> active_products;
        vector<int> touched_products;

        for (int x : nums) {
            if (x == 0) continue;

            if (x <= limit) {
                if (!touched[x]) {
                    touched[x] = true;
                    touched_products.push_back(x);
                    to_add[x][0].reset();
                    to_add[x][1].reset();
                }
                to_add[x][1].set(OFFSET + x);
            }

            for (int p : active_products) {
                int np = p * x;
                if (np <= limit) {
                    if (!touched[np]) {
                        touched[np] = true;
                        touched_products.push_back(np);
                        to_add[np][0].reset();
                        to_add[np][1].reset();
                    }
                    to_add[np][1] |= (mask[p][0] << x);
                    to_add[np][0] |= (mask[p][1] >> x);
                }
            }

            for (int np : touched_products) {
                mask[np][0] |= to_add[np][0];
                mask[np][1] |= to_add[np][1];
                touched[np] = false;
                if (!is_active[np]) {
                    is_active[np] = true;
                    active_products.push_back(np);
                }
            }
            touched_products.clear();
        }

        int target_bit = OFFSET + k;
        for (int p = limit; p >= 1; --p) {
            if (is_active[p]) {
                if (mask[p][0].test(target_bit) || mask[p][1].test(target_bit)) {
                    return p;
                }
            }
        }
        return -1;
    }

    bool canMakeZero(const vector<int>& nums, int k) {
        BS no_zero[2];
        BS has_zero[2];

        for (int x : nums) {
            if (x == 0) {
                BS new_has0 = has_zero[0] | has_zero[1] | no_zero[1];
                BS new_has1 = has_zero[1] | has_zero[0] | no_zero[0];
                new_has1.set(OFFSET);
                has_zero[0] = new_has0;
                has_zero[1] = new_has1;
            } else {
                BS add_no0 = no_zero[1] >> x;
                BS add_no1 = (no_zero[0] << x);
                add_no1.set(OFFSET + x);

                BS add_has0 = has_zero[1] >> x;
                BS add_has1 = has_zero[0] << x;

                no_zero[0] |= add_no0;
                no_zero[1] |= add_no1;
                has_zero[0] |= add_has0;
                has_zero[1] |= add_has1;
            }
        }

        int target_bit = OFFSET + k;
        return has_zero[0].test(target_bit) || has_zero[1].test(target_bit);
    }

public:
    int maxProduct(vector<int>& nums, int k, int limit) {
        int total_sum = 0;
        bool has_zero = false;
        for (int x : nums) {
            total_sum += x;
            if (x == 0) has_zero = true;
        }
        if (abs(k) > total_sum) return -1;

        int pos_ans = maxPosProduct(nums, k, limit);
        if (pos_ans != -1) return pos_ans;

        if (has_zero && canMakeZero(nums, k)) {
            return 0;
        }

        return -1;
    }
};