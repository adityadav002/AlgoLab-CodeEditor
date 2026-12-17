#include <algorithm>
#include <vector>

using namespace std;

class Solution {
public:
    int longestOnes(vector<int>& nums, int k) {
        int left = 0;
        int zeros = 0;
        int best = 0;
        const int n = static_cast<int>(nums.size());

        for (int right = 0; right < n; ++right) {
            if (nums[right] == 0) {
                ++zeros;
            }

            while (zeros > k) {
                if (nums[left] == 0) {
                    --zeros;
                }
                ++left;
            }

            best = max(best, right - left + 1);
        }

        return best;
    }
};
