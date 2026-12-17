#include <algorithm>
#include <numeric>
#include <vector>

using namespace std;

class Solution {
public:
    int splitArray(vector<int>& nums, int k) {
        long long lo = *max_element(nums.begin(), nums.end());
        long long hi = accumulate(nums.begin(), nums.end(), 0LL);

        auto canSplit = [&](long long maxSum) -> bool {
            int subarrays = 1;
            long long currentSum = 0;
            for (int x : nums) {
                if (currentSum + x > maxSum) {
                    ++subarrays;
                    currentSum = x;
                    if (subarrays > k) {
                        return false;
                    }
                } else {
                    currentSum += x;
                }
            }
            return true;
        };

        while (lo < hi) {
            long long mid = lo + (hi - lo) / 2;
            if (canSplit(mid)) {
                hi = mid;
            } else {
                lo = mid + 1;
            }
        }

        return static_cast<int>(lo);
    }
};
