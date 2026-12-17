#include <string>

using namespace std;

class Solution {
public:
    int numDecodings(string s) {
        if (s.empty() || s[0] == '0') {
            return 0;
        }
        int n = static_cast<int>(s.size());
        int prev2 = 1; // dp[i - 2]: ways for empty prefix
        int prev1 = 1; // dp[i - 1]: ways for prefix of length 1

        for (int i = 1; i < n; ++i) {
            int curr = 0;
            if (s[i] != '0') {
                curr += prev1;
            }
            int two_digit = (s[i - 1] - '0') * 10 + (s[i] - '0');
            if (two_digit >= 10 && two_digit <= 26) {
                curr += prev2;
            }
            prev2 = prev1;
            prev1 = curr;
        }
        return prev1;
    }
};
