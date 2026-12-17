#include <cstdint>
#include <numeric>
#include <vector>

using namespace std;

class Solution {
public:
    bool canPartition(vector<int>& nums) {
        int total = accumulate(nums.begin(), nums.end(), 0);
        if (total % 2 != 0) {
            return false;
        }

        int target = total / 2;
        vector<uint8_t> dp(target + 1, 0);
        dp[0] = 1;

        for (int num : nums) {
            if (num > target) {
                continue;
            }
            for (int s = target; s >= num; --s) {
                dp[s] = dp[s] | dp[s - num];
            }
            if (dp[target]) {
                return true;
            }
        }

        return dp[target] != 0;
    }
};
