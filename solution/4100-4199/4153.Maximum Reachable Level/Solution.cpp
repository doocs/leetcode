class Solution {
public:
    int maxLevel(int x, int fastRate, int slowRate, int t) {
        while (x < 100) {
            int need = x < 70 ? fastRate : slowRate;
            if (t < need) {
                break;
            }
            t -= need;
            x++;
        }
        return x;
    }
};