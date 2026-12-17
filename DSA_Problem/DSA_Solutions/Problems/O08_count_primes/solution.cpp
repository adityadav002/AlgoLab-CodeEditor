#include <cstdint>
#include <vector>

class Solution {
public:
    int countPrimes(int n) {
        if (n <= 2) return 0;

        std::vector<uint8_t> isPrime(n, 1);
        isPrime[0] = 0;
        isPrime[1] = 0;

        for (int p = 2; p * p < n; ++p) {
            if (isPrime[p]) {
                for (int multiple = p * p; multiple < n; multiple += p) {
                    isPrime[multiple] = 0;
                }
            }
        }

        int count = 0;
        for (int i = 2; i < n; ++i) {
            count += isPrime[i];
        }
        return count;
    }
};
