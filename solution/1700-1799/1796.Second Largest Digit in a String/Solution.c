int secondHighest(char* s) {
    int a = -1, b = -1;
    for (int i = 0; s[i]; ++i) {
        if (isdigit(s[i])) {
            int v = s[i] - '0';
            if (v > a) {
                b = a;
                a = v;
            } else if (v > b && v < a) {
                b = v;
            }
        }
    }
    return b;
}
