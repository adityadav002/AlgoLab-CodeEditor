#include <climits>
#include <cstdlib>

using namespace std;

class Solution {
public:
    int divide(int dividend, int divisor) {
        if (dividend == INT_MIN && divisor == -1) {
            return INT_MAX;
        }

        bool negative = (dividend < 0) ^ (divisor < 0);
        long long a = llabs(static_cast<long long>(dividend));
        long long b = llabs(static_cast<long long>(divisor));

        long long quotient = 0;
        for (int i = 31; i >= 0; --i) {
            if ((a >> i) >= b) {
                quotient += (1LL << i);
                a -= (b << i);
            }
        }

        long long result = negative ? -quotient : quotient;
        return static_cast<int>(result);
    }
};
