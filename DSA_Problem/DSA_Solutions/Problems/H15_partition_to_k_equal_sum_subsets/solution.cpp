#include <algorithm>
#include <functional>
#include <numeric>
#include <vector>

using namespace std;

class Solution {
private:
    bool backtrack(int start, int kRemaining, int currentSum, int target,
                   int mask, const vector<int>& nums, vector<bool>& failedMask) {
        if (kRemaining == 1) {
            return true;
        }
        if (currentSum == target) {
            return backtrack(0, kRemaining - 1, 0, target, mask, nums, failedMask);
        }
        // Only memoize at the start of a subset (currentSum == 0, start == 0),
        // where `mask` uniquely determines the entire remaining subproblem.
        if (currentSum == 0 && failedMask[mask]) {
            return false;
        }

        int n = static_cast<int>(nums.size());
        for (int i = start; i < n; ++i) {
            if (mask & (1 << i)) {
                continue;
            }
            if (currentSum + nums[i] > target) {
                continue;
            }
            if (i > start && nums[i] == nums[i - 1] && !(mask & (1 << (i - 1)))) {
                continue;
            }

            if (backtrack(i + 1, kRemaining, currentSum + nums[i], target,
                          mask | (1 << i), nums, failedMask)) {
                return true;
            }

            // If placing nums[i] into an empty subset fails, no valid partition exists
            if (currentSum == 0) {
                break;
            }
        }

        if (currentSum == 0) {
            failedMask[mask] = true;
        }
        return false;
    }

public:
    bool canPartitionKSubsets(vector<int>& nums, int k) {
        int total = accumulate(nums.begin(), nums.end(), 0);
        if (total % k != 0) {
            return false;
        }
        int target = total / k;

        sort(nums.begin(), nums.end(), greater<int>());
        if (nums[0] > target) {
            return false;
        }

        int n = static_cast<int>(nums.size());
        vector<bool> failedMask(1 << n, false);
        return backtrack(0, k, 0, target, 0, nums, failedMask);
    }
};
