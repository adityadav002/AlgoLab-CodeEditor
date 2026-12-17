#include <algorithm>
#include <vector>

using namespace std;

class Solution {
public:
    int maxSubarraySumCircular(vector<int>& nums) {
        int totalSum = 0;
        int curMax = 0;
        int maxSum = nums[0];
        int curMin = 0;
        int minSum = nums[0];

        for (int x : nums) {
            totalSum += x;
            curMax = max(x, curMax + x);
            maxSum = max(maxSum, curMax);

            curMin = min(x, curMin + x);
            minSum = min(minSum, curMin);
        }

        // If all elements are negative, maxSum < 0 and totalSum - minSum == 0 (empty subarray, invalid)
        if (maxSum < 0) {
            return maxSum;
        }
        return max(maxSum, totalSum - minSum);
    }
};
