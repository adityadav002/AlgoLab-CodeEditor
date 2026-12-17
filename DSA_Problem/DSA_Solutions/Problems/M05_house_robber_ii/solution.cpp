#include <algorithm>
#include <vector>

using namespace std;

class Solution {
private:
    int robRange(const vector<int>& nums, int l, int r) {
        int prev2 = 0;
        int prev1 = 0;
        for (int i = l; i <= r; ++i) {
            int curr = max(prev1, prev2 + nums[i]);
            prev2 = prev1;
            prev1 = curr;
        }
        return prev1;
    }

public:
    int rob(vector<int>& nums) {
        int n = static_cast<int>(nums.size());
        if (n == 1) {
            return nums[0];
        }
        return max(robRange(nums, 0, n - 2), robRange(nums, 1, n - 1));
    }
};
