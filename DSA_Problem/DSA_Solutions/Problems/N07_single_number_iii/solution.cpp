#include <cstdint>
#include <vector>

class Solution {
public:
    std::vector<int> singleNumber(std::vector<int>& nums) {
        uint32_t xor_all = 0;
        for (int x : nums) {
            xor_all ^= static_cast<uint32_t>(x);
        }

        // Isolate the lowest set bit of xor_all without signed overflow.
        const uint32_t diff_bit = xor_all & (~xor_all + 1U);

        int a = 0;
        int b = 0;
        for (int x : nums) {
            if ((static_cast<uint32_t>(x) & diff_bit) != 0U) {
                a ^= x;
            } else {
                b ^= x;
            }
        }
        return {a, b};
    }
};
