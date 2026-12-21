public class Solution {
    public bool CanRemoveAll(int[] types, int[] colors, int[] groupSize) {
        int n = types.Length;
        int[] stT = new int[n];
        int[] stC = new int[n];
        int[] stCnt = new int[n];
        int top = -1;

        for (int i = 0; i < n; i++) {
            int t = types[i];
            if (groupSize[t] == 1) continue;
            int c = colors[i];

            if (top >= 0 && stT[top] == t && stC[top] == c) {
                if (++stCnt[top] == groupSize[t]) {
                    top--;
                }
            } else {
                top++;
                stT[top] = t;
                stC[top] = c;
                stCnt[top] = 1;
            }
        }

        return top == -1;
    }
}