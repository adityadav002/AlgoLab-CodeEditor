#include <algorithm>
#include <limits>
#include <vector>

using namespace std;

class Solution {
public:
    int minSubArrayLen(int target, vector<int>& nums) {
        const int n = static_cast<int>(nums.size());
        int left = 0;
        long long sum = 0;
        int best = numeric_limits<int>::max();

        for (int right = 0; right < n; ++right) {
            sum += nums[right];
            while (sum >= target) {
                best = min(best, right - left + 1);
                sum -= nums[left];
                ++left;
            }
        }

        return (best == numeric_limits<int>::max()) ? 0 : best;
    }
};
