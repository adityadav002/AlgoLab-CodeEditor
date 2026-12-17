using namespace std;

class Solution {
public:
    bool isPowerOfThree(int n) {
        // 3^19 = 1162261467 is the largest power of 3 fitting in a 32-bit signed int.
        constexpr int kMaxPowerOfThree = 1162261467;
        return n > 0 && (kMaxPowerOfThree % n == 0);
    }
};
