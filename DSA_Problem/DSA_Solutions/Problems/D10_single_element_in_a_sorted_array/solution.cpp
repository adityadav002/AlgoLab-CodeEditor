#include <vector>

using namespace std;

class Solution {
public:
    int singleNonDuplicate(vector<int>& nums) {
        int lo = 0;
        int hi = static_cast<int>(nums.size()) - 1;

        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;
            // Ensure mid is even so we always compare a pair (mid, mid + 1)
            if (mid % 2 == 1) {
                --mid;
            }
            if (nums[mid] == nums[mid + 1]) {
                // Pair is intact, so the single element is to the right
                lo = mid + 2;
            } else {
                // Pair is broken, so the single element is at mid or to the left
                hi = mid;
            }
        }

        return nums[lo];
    }
};
