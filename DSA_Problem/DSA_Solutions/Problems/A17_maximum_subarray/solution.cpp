#include <algorithm>
#include <vector>

using namespace std;

class Solution {
public:
    int maxSubArray(vector<int>& nums) {
        int currentSum = nums[0];
        int bestSum = nums[0];

        for (size_t i = 1; i < nums.size(); ++i) {
            // Either extend the previous subarray or start fresh at nums[i]
            currentSum = max(nums[i], currentSum + nums[i]);
            bestSum = max(bestSum, currentSum);
        }

        return bestSum;
    }
};
