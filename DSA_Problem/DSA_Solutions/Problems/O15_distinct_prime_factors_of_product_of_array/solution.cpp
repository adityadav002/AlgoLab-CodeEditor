#include <array>
#include <vector>

class Solution {
public:
    int distinctPrimeFactors(std::vector<int>& nums) {
        std::array<bool, 1001> seenNum{};
        for (int x : nums) {
            seenNum[x] = true;
        }

        std::array<bool, 1001> hasPrime{};
        int distinctCount = 0;

        for (int num = 2; num <= 1000; ++num) {
            if (!seenNum[num]) continue;

            int x = num;
            for (int p = 2; p * p <= x; ++p) {
                if (x % p == 0) {
                    if (!hasPrime[p]) {
                        hasPrime[p] = true;
                        ++distinctCount;
                    }
                    while (x % p == 0) {
                        x /= p;
                    }
                }
            }
            if (x > 1 && !hasPrime[x]) {
                hasPrime[x] = true;
                ++distinctCount;
            }
        }

        return distinctCount;
    }
};
