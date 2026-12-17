#include <cstdint>
#include <vector>

class Solution {
public:
    int singleNumber(std::vector<int>& nums) {
        uint32_t ans = 0;
        for (int b = 0; b < 32; ++b) {
            int bit_sum = 0;
            for (int x : nums) {
                bit_sum += static_cast<int>((static_cast<uint32_t>(x) >> b) & 1U);
            }
            if (bit_sum % 3 != 0) {
                ans |= (1U << b);
            }
        }
        return static_cast<int>(ans);
    }
};
