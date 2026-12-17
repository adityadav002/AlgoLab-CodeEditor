#include <climits>
#include <string>

using namespace std;

class Solution {
public:
    int myAtoi(string s) {
        int n = static_cast<int>(s.size());
        int i = 0;

        // 1. Skip leading whitespace
        while (i < n && s[i] == ' ') {
            ++i;
        }

        // 2. Optional sign
        int sign = 1;
        if (i < n && (s[i] == '+' || s[i] == '-')) {
            if (s[i] == '-') {
                sign = -1;
            }
            ++i;
        }

        // 3. Parse digits with 32-bit signed overflow clamping
        int result = 0;
        while (i < n && s[i] >= '0' && s[i] <= '9') {
            int digit = s[i] - '0';
            if (result > INT_MAX / 10 ||
                (result == INT_MAX / 10 && digit > INT_MAX % 10)) {
                return sign == 1 ? INT_MAX : INT_MIN;
            }
            result = result * 10 + digit;
            ++i;
        }

        return sign * result;
    }
};
