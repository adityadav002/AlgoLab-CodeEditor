#include <string>
#include <vector>

using namespace std;

class Solution {
public:
    int atMostNGivenDigitSet(vector<string>& digits, int n) {
        const string s = to_string(n);
        const int L = static_cast<int>(s.size());
        const int D = static_cast<int>(digits.size());

        // Precompute powers of D: powD[k] = D^k.
        vector<long long> powD(L + 1, 1);
        for (int i = 1; i <= L; ++i) {
            powD[i] = powD[i - 1] * D;
        }

        // 1. Count all valid numbers with fewer than L digits.
        long long ans = 0;
        for (int len = 1; len < L; ++len) {
            ans += powD[len];
        }

        // 2. Count valid numbers with exactly L digits using tight-bound Digit DP.
        for (int i = 0; i < L; ++i) {
            const char target = s[i];
            int lessCount = 0;
            bool hasTarget = false;

            for (const string& d : digits) {
                if (d[0] < target) {
                    ++lessCount;
                } else if (d[0] == target) {
                    hasTarget = true;
                }
            }

            // Choosing any digit < s[i] frees all remaining (L - 1 - i) positions.
            ans += static_cast<long long>(lessCount) * powD[L - 1 - i];

            // Cannot continue along the tight bound if s[i] is not in `digits`.
            if (!hasTarget) {
                return static_cast<int>(ans);
            }
        }

        // All L digits of n matched; n itself is valid.
        return static_cast<int>(ans + 1);
    }
};
