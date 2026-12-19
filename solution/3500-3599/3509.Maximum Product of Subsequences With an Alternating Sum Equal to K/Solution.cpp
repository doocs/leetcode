class Solution {
    static const int OFFSET = 1800;
    using BS = bitset<3605>;

    int maxPosProduct(const vector<int>& nums, int k, int limit) {
        vector<array<BS, 2>> mask(limit + 1);
        vector<array<BS, 2>> toAdd(limit + 1);
        vector<bool> isActive(limit + 1, false);
        vector<bool> touched(limit + 1, false);
        vector<int> activeProducts;
        vector<int> touchedProducts;

        for (int x : nums) {
            if (x == 0) continue;

            if (x <= limit) {
                if (!touched[x]) {
                    touched[x] = true;
                    touchedProducts.push_back(x);
                    toAdd[x][0].reset();
                    toAdd[x][1].reset();
                }
                toAdd[x][1].set(OFFSET + x);
            }

            for (int p : activeProducts) {
                int np = p * x;
                if (np <= limit) {
                    if (!touched[np]) {
                        touched[np] = true;
                        touchedProducts.push_back(np);
                        toAdd[np][0].reset();
                        toAdd[np][1].reset();
                    }
                    toAdd[np][1] |= (mask[p][0] << x);
                    toAdd[np][0] |= (mask[p][1] >> x);
                }
            }

            for (int np : touchedProducts) {
                mask[np][0] |= toAdd[np][0];
                mask[np][1] |= toAdd[np][1];
                touched[np] = false;
                if (!isActive[np]) {
                    isActive[np] = true;
                    activeProducts.push_back(np);
                }
            }
            touchedProducts.clear();
        }

        int targetBit = OFFSET + k;
        for (int p = limit; p >= 1; --p) {
            if (isActive[p]) {
                if (mask[p][0].test(targetBit) || mask[p][1].test(targetBit)) {
                    return p;
                }
            }
        }
        return -1;
    }

    bool canMakeZero(const vector<int>& nums, int k) {
        BS noZero[2];
        BS hasZero[2];

        for (int x : nums) {
            if (x == 0) {
                BS newHas0 = hasZero[0] | hasZero[1] | noZero[1];
                BS newHas1 = hasZero[1] | hasZero[0] | noZero[0];
                newHas1.set(OFFSET);
                hasZero[0] = newHas0;
                hasZero[1] = newHas1;
            } else {
                BS addNo0 = noZero[1] >> x;
                BS addNo1 = (noZero[0] << x);
                addNo1.set(OFFSET + x);

                BS addHas0 = hasZero[1] >> x;
                BS addHas1 = hasZero[0] << x;

                noZero[0] |= addNo0;
                noZero[1] |= addNo1;
                hasZero[0] |= addHas0;
                hasZero[1] |= addHas1;
            }
        }

        int targetBit = OFFSET + k;
        return hasZero[0].test(targetBit) || hasZero[1].test(targetBit);
    }

public:
    int maxProduct(vector<int>& nums, int k, int limit) {
        int totalSum = 0;
        bool hasZero = false;
        for (int x : nums) {
            totalSum += x;
            if (x == 0) hasZero = true;
        }
        if (abs(k) > totalSum) return -1;

        int posAns = maxPosProduct(nums, k, limit);
        if (posAns != -1) return posAns;

        if (hasZero && canMakeZero(nums, k)) {
            return 0;
        }

        return -1;
    }
};