public class Solution {
    // Safely calculates (base * multiplier) / divisor without overflow.
    private long CalcNextPermCnt(long baseVal, long mult, long div) {
        long gcdVal = Gcd(baseVal, div);
        return (baseVal / gcdVal) * (mult / (div / gcdVal));
    }

    private long Gcd(long a, long b) {
        while (b != 0) {
            long temp = b;
            b = a % b;
            a = temp;
        }
        return a;
    }

    public string SmallestPalindrome(string str, long targetRank) {
        int len = str.Length;

        // Handle trivial lengths directly without further processing.
        if (len <= 3) {
            return targetRank > 1 ? "" : str;
        }

        int halfLen = len / 2;
        char[] sArr = str.ToCharArray();
        int[] chrPairCnts = new int[26];

        // Count character frequencies for the first half of the string.
        for (int i = 0; i < halfLen; i++) {
            chrPairCnts[sArr[i] - 'a']++;
        }

        long trgtRnk = targetRank;
        long curPermCnt = 1;
        long sufLen = 0;
        int splitChrPrefCnt = 0;
        int splitIdx = 26;
        bool isThresholdReached = false;

        // Locate the boundary separating fixed prefix and variable suffix.
        for (int chrIdx = 25; chrIdx >= 0; chrIdx--) {
            for (int step = 1; step <= chrPairCnts[chrIdx]; step++) {
                sufLen++;
                
                // Updates permutations dynamically as variable suffix expands.
                curPermCnt = CalcNextPermCnt(curPermCnt, sufLen, step);

                if (curPermCnt >= trgtRnk) {
                    splitChrPrefCnt = chrPairCnts[chrIdx] - step;
                    splitIdx = chrIdx;
                    isThresholdReached = true;
                    break;
                }
            }
            if (isThresholdReached) break;
        }

        // Target rank exceeds total possible permutations.
        if (curPermCnt < trgtRnk) {
            return "";
        }

        int outIdx = 0;

        // Write the predetermined fixed prefix characters into the string.
        for (int chrIdx = 0; chrIdx <= splitIdx; chrIdx++) {
            int chrCntToPlace = (chrIdx == splitIdx) ? 
                splitChrPrefCnt : chrPairCnts[chrIdx];
                
            for (int i = 0; i < chrCntToPlace; i++) {
                sArr[outIdx++] = (char)(chrIdx + 'a');
            }
            chrPairCnts[chrIdx] -= chrCntToPlace;
        }

        // Construct the variable suffix by resolving each character position.
        while (sufLen > 0) {
            for (int chrIdx = splitIdx; chrIdx < 26; chrIdx++) {
                if (chrPairCnts[chrIdx] == 0) continue;

                // Evaluates valid permutations remaining if this char is chosen.
                long permsWithChr = CalcNextPermCnt(
                    curPermCnt, chrPairCnts[chrIdx], sufLen
                );

                if (permsWithChr < trgtRnk) {
                    trgtRnk -= permsWithChr;
                    continue;
                }

                curPermCnt = permsWithChr;
                chrPairCnts[chrIdx]--;
                sufLen--;
                sArr[outIdx++] = (char)(chrIdx + 'a');
                break;
            }
        }

        // Mirror the constructed first half to form the complete palindrome.
        for (int i = 0; i < halfLen; i++) {
            sArr[len - 1 - i] = sArr[i];
        }

        return new string(sArr);
    }
}