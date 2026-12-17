#include <algorithm>
#include <cstdlib>
#include <vector>

using namespace std;

class Solution {
public:
    int threeSumClosest(vector<int>& nums, int target) {
        sort(nums.begin(), nums.end());
        int n = static_cast<int>(nums.size());
        long long best = static_cast<long long>(nums[0]) + nums[1] + nums[2];

        for (int i = 0; i < n - 2; ++i) {
            if (i > 0 && nums[i] == nums[i - 1]) {
                continue;
            }

            int l = i + 1;
            int r = n - 1;
            while (l < r) {
                long long sum = static_cast<long long>(nums[i]) + nums[l] + nums[r];
                if (sum == target) {
                    return target;
                }
                if (llabs(sum - target) < llabs(best - target)) {
                    best = sum;
                }
                if (sum < target) {
                    ++l;
                } else {
                    --r;
                }
            }
        }

        return static_cast<int>(best);
    }
};
