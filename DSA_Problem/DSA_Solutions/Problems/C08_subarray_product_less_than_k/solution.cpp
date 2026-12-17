#include <vector>

using namespace std;

class Solution {
public:
    int numSubarrayProductLessThanK(vector<int>& nums, int k) {
        if (k <= 1) {
            return 0;
        }

        const int n = static_cast<int>(nums.size());
        int left = 0;
        long long prod = 1;
        long long count = 0;

        for (int right = 0; right < n; ++right) {
            prod *= nums[right];
            while (prod >= k) {
                prod /= nums[left];
                ++left;
            }
            count += right - left + 1;
        }

        return static_cast<int>(count);
    }
};
