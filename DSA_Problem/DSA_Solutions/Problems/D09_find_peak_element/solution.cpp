#include <vector>

using namespace std;

class Solution {
public:
    int findPeakElement(vector<int>& nums) {
        int lo = 0;
        int hi = static_cast<int>(nums.size()) - 1;

        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;
            if (nums[mid] < nums[mid + 1]) {
                // Rising slope: a peak must exist in [mid + 1, hi]
                lo = mid + 1;
            } else {
                // Falling slope: a peak exists in [lo, mid]
                hi = mid;
            }
        }

        return lo;
    }
};
