#include <vector>

using namespace std;

class Solution {
public:
    int findMin(vector<int>& nums) {
        int lo = 0;
        int hi = static_cast<int>(nums.size()) - 1;

        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;
            if (nums[mid] > nums[hi]) {
                // Minimum is strictly to the right of mid
                lo = mid + 1;
            } else {
                // Minimum is at mid or to the left of mid
                hi = mid;
            }
        }

        return nums[lo];
    }
};
