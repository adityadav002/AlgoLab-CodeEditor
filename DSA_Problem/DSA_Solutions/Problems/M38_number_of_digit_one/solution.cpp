class Solution {
public:
    int countDigitOne(int n) {
        if (n <= 0) {
            return 0;
        }

        long long count = 0;
        // Count how many times digit '1' appears at each decimal place `factor`.
        for (long long factor = 1; factor <= n; factor *= 10) {
            const long long higher = n / (factor * 10);
            const long long cur = (n / factor) % 10;
            const long long lower = n % factor;

            if (cur == 0) {
                count += higher * factor;
            } else if (cur == 1) {
                count += higher * factor + (lower + 1);
            } else {
                count += (higher + 1) * factor;
            }
        }

        return static_cast<int>(count);
    }
};
