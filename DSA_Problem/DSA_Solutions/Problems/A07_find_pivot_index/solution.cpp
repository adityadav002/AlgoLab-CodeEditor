#include <numeric>
#include <vector>

using namespace std;

class Solution {
public:
    int pivotIndex(vector<int>& nums) {
        long long totalSum = accumulate(nums.begin(), nums.end(), 0LL);
        long long leftSum = 0;

        for (int i = 0; i < static_cast<int>(nums.size()); ++i) {
            long long rightSum = totalSum - leftSum - nums[i];
            if (leftSum == rightSum) {
                return i;
            }
            leftSum += nums[i];
        }
        return -1;
    }
};
