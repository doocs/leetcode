public class Solution {
    private const int W = 57;
    private const int OFFSET = 1800;

    private static void ShiftLeftAndOr(ulong[] src, int shift, ulong[] dst) {
        int rshift = 64 - shift;
        dst[0] |= (src[0] << shift);
        for (int i = 1; i < W; i++) {
            dst[i] |= (src[i] << shift) | (src[i - 1] >> rshift);
        }
    }

    private static void ShiftRightAndOr(ulong[] src, int shift, ulong[] dst) {
        int lshift = 64 - shift;
        for (int i = 0; i < W - 1; i++) {
            dst[i] |= (src[i] >> shift) | (src[i + 1] << lshift);
        }
        dst[W - 1] |= (src[W - 1] >> shift);
    }

    private static void SetBit(ulong[] arr, int bit) {
        arr[bit >> 6] |= (1UL << (bit & 63));
    }

    private static bool TestBit(ulong[] arr, int bit) {
        return (arr[bit >> 6] & (1UL << (bit & 63))) != 0;
    }

    private int MaxPosProduct(int[] nums, int k, int limit) {
        ulong[][] mask0 = new ulong[limit + 1][];
        ulong[][] mask1 = new ulong[limit + 1][];
        ulong[][] toAdd0 = new ulong[limit + 1][];
        ulong[][] toAdd1 = new ulong[limit + 1][];

        for (int i = 0; i <= limit; i++) {
            mask0[i] = new ulong[W];
            mask1[i] = new ulong[W];
            toAdd0[i] = new ulong[W];
            toAdd1[i] = new ulong[W];
        }

        bool[] isActive = new bool[limit + 1];
        bool[] touched = new bool[limit + 1];
        int[] activeProducts = new int[limit + 1];
        int activeCount = 0;
        int[] touchedProducts = new int[limit + 1];
        int touchedCount = 0;

        foreach (int x in nums) {
            if (x == 0) continue;

            if (x <= limit) {
                if (!touched[x]) {
                    touched[x] = true;
                    touchedProducts[touchedCount++] = x;
                    Array.Clear(toAdd0[x], 0, W);
                    Array.Clear(toAdd1[x], 0, W);
                }
                SetBit(toAdd1[x], OFFSET + x);
            }

            for (int i = 0; i < activeCount; i++) {
                int p = activeProducts[i];
                int np = p * x;
                if (np <= limit) {
                    if (!touched[np]) {
                        touched[np] = true;
                        touchedProducts[touchedCount++] = np;
                        Array.Clear(toAdd0[np], 0, W);
                        Array.Clear(toAdd1[np], 0, W);
                    }
                    ShiftLeftAndOr(mask0[p], x, toAdd1[np]);
                    ShiftRightAndOr(mask1[p], x, toAdd0[np]);
                }
            }

            for (int i = 0; i < touchedCount; i++) {
                int np = touchedProducts[i];
                for (int j = 0; j < W; j++) {
                    mask0[np][j] |= toAdd0[np][j];
                    mask1[np][j] |= toAdd1[np][j];
                }
                touched[np] = false;
                if (!isActive[np]) {
                    isActive[np] = true;
                    activeProducts[activeCount++] = np;
                }
            }
            touchedCount = 0;
        }

        int targetBit = OFFSET + k;
        for (int p = limit; p >= 1; p--) {
            if (isActive[p]) {
                if (TestBit(mask0[p], targetBit) || TestBit(mask1[p], targetBit)) {
                    return p;
                }
            }
        }
        return -1;
    }

    private bool CanMakeZero(int[] nums, int k) {
        ulong[][] noZero = new ulong[2][] { new ulong[W], new ulong[W] };
        ulong[][] hasZero = new ulong[2][] { new ulong[W], new ulong[W] };

        ulong[] addNo0 = new ulong[W];
        ulong[] addNo1 = new ulong[W];
        ulong[] addHas0 = new ulong[W];
        ulong[] addHas1 = new ulong[W];
        ulong[] newHas0 = new ulong[W];
        ulong[] newHas1 = new ulong[W];

        foreach (int x in nums) {
            if (x == 0) {
                for (int i = 0; i < W; i++) {
                    newHas0[i] = hasZero[0][i] | hasZero[1][i] | noZero[1][i];
                    newHas1[i] = hasZero[1][i] | hasZero[0][i] | noZero[0][i];
                }
                SetBit(newHas1, OFFSET);
                Array.Copy(newHas0, hasZero[0], W);
                Array.Copy(newHas1, hasZero[1], W);
            } else {
                Array.Clear(addNo0, 0, W);
                Array.Clear(addNo1, 0, W);
                Array.Clear(addHas0, 0, W);
                Array.Clear(addHas1, 0, W);

                ShiftRightAndOr(noZero[1], x, addNo0);
                ShiftLeftAndOr(noZero[0], x, addNo1);
                SetBit(addNo1, OFFSET + x);

                ShiftRightAndOr(hasZero[1], x, addHas0);
                ShiftLeftAndOr(hasZero[0], x, addHas1);

                for (int i = 0; i < W; i++) {
                    noZero[0][i] |= addNo0[i];
                    noZero[1][i] |= addNo1[i];
                    hasZero[0][i] |= addHas0[i];
                    hasZero[1][i] |= addHas1[i];
                }
            }
        }

        int targetBit = OFFSET + k;
        return TestBit(hasZero[0], targetBit) || TestBit(hasZero[1], targetBit);
    }

    public int MaxProduct(int[] nums, int k, int limit) {
        int totalSum = 0;
        bool hasZero = false;
        foreach (int x in nums) {
            totalSum += x;
            if (x == 0) hasZero = true;
        }
        if (Math.Abs(k) > totalSum) return -1;

        int posAns = MaxPosProduct(nums, k, limit);
        if (posAns != -1) return posAns;

        if (hasZero && CanMakeZero(nums, k)) {
            return 0;
        }

        return -1;
    }
}