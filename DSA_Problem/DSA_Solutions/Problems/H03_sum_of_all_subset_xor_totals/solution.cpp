#include <vector>

using namespace std;

class Solution {
public:
    int subsetXORSum(vector<int>& nums) {
        int allOr = 0;
        for (int x : nums) {
            allOr |= x;
        }
        int n = static_cast<int>(nums.size());
        return allOr << (n - 1);
    }
};
