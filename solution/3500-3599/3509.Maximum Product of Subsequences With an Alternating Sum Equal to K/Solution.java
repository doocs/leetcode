class Solution {
    private static final int W = 57;
    private static final int OFFSET = 1800;

    private static void shiftLeftAndOr(long[] src, int shift, long[] dst) {
        int rshift = 64 - shift;
        dst[0] |= (src[0] << shift);
        for (int i = 1; i < W; i++) {
            dst[i] |= (src[i] << shift) | (src[i - 1] >>> rshift);
        }
    }

    private static void shiftRightAndOr(long[] src, int shift, long[] dst) {
        int lshift = 64 - shift;
        for (int i = 0; i < W - 1; i++) {
            dst[i] |= (src[i] >>> shift) | (src[i + 1] << lshift);
        }
        dst[W - 1] |= (src[W - 1] >>> shift);
    }

    private static void setBit(long[] arr, int bit) {
        arr[bit >> 6] |= (1L << (bit & 63));
    }

    private static boolean testBit(long[] arr, int bit) {
        return (arr[bit >> 6] & (1L << (bit & 63))) != 0;
    }

    private int maxPosProduct(int[] nums, int k, int limit) {
        long[][] mask0 = new long[limit + 1][W];
        long[][] mask1 = new long[limit + 1][W];
        long[][] toAdd0 = new long[limit + 1][W];
        long[][] toAdd1 = new long[limit + 1][W];

        boolean[] isActive = new boolean[limit + 1];
        boolean[] touched = new boolean[limit + 1];
        int[] activeProducts = new int[limit + 1];
        int activeCount = 0;
        int[] touchedProducts = new int[limit + 1];
        int touchedCount = 0;

        for (int x : nums) {
            if (x == 0) continue;

            if (x <= limit) {
                if (!touched[x]) {
                    touched[x] = true;
                    touchedProducts[touchedCount++] = x;
                    Arrays.fill(toAdd0[x], 0L);
                    Arrays.fill(toAdd1[x], 0L);
                }
                setBit(toAdd1[x], OFFSET + x);
            }

            for (int i = 0; i < activeCount; i++) {
                int p = activeProducts[i];
                int np = p * x;
                if (np <= limit) {
                    if (!touched[np]) {
                        touched[np] = true;
                        touchedProducts[touchedCount++] = np;
                        Arrays.fill(toAdd0[np], 0L);
                        Arrays.fill(toAdd1[np], 0L);
                    }
                    shiftLeftAndOr(mask0[p], x, toAdd1[np]);
                    shiftRightAndOr(mask1[p], x, toAdd0[np]);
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
                if (testBit(mask0[p], targetBit) || testBit(mask1[p], targetBit)) {
                    return p;
                }
            }
        }
        return -1;
    }

    private boolean canMakeZero(int[] nums, int k) {
        long[][] noZero = new long[2][W];
        long[][] hasZero = new long[2][W];

        long[] addNo0 = new long[W];
        long[] addNo1 = new long[W];
        long[] addHas0 = new long[W];
        long[] addHas1 = new long[W];
        long[] newHas0 = new long[W];
        long[] newHas1 = new long[W];

        for (int x : nums) {
            if (x == 0) {
                for (int i = 0; i < W; i++) {
                    newHas0[i] = hasZero[0][i] | hasZero[1][i] | noZero[1][i];
                    newHas1[i] = hasZero[1][i] | hasZero[0][i] | noZero[0][i];
                }
                setBit(newHas1, OFFSET);
                System.arraycopy(newHas0, 0, hasZero[0], 0, W);
                System.arraycopy(newHas1, 0, hasZero[1], 0, W);
            } else {
                Arrays.fill(addNo0, 0L);
                Arrays.fill(addNo1, 0L);
                Arrays.fill(addHas0, 0L);
                Arrays.fill(addHas1, 0L);

                shiftRightAndOr(noZero[1], x, addNo0);
                shiftLeftAndOr(noZero[0], x, addNo1);
                setBit(addNo1, OFFSET + x);

                shiftRightAndOr(hasZero[1], x, addHas0);
                shiftLeftAndOr(hasZero[0], x, addHas1);

                for (int i = 0; i < W; i++) {
                    noZero[0][i] |= addNo0[i];
                    noZero[1][i] |= addNo1[i];
                    hasZero[0][i] |= addHas0[i];
                    hasZero[1][i] |= addHas1[i];
                }
            }
        }

        int targetBit = OFFSET + k;
        return testBit(hasZero[0], targetBit) || testBit(hasZero[1], targetBit);
    }

    public int maxProduct(int[] nums, int k, int limit) {
        int totalSum = 0;
        boolean hasZero = false;
        for (int x : nums) {
            totalSum += x;
            if (x == 0) hasZero = true;
        }
        if (Math.abs(k) > totalSum) return -1;

        int posAns = maxPosProduct(nums, k, limit);
        if (posAns != -1) return posAns;

        if (hasZero && canMakeZero(nums, k)) {
            return 0;
        }

        return -1;
    }
}