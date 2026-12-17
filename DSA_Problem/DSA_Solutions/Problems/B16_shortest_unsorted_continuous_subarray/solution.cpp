#include <algorithm>
#include <vector>

using namespace std;

class Solution {
public:
    int findUnsortedSubarray(vector<int>& nums) {
        int n = static_cast<int>(nums.size());
        if (n <= 1) {
            return 0;
        }

        int maxSeen = nums[0];
        int right = -1;
        for (int i = 1; i < n; ++i) {
            if (nums[i] < maxSeen) {
                right = i;
            } else {
                maxSeen = nums[i];
            }
        }

        if (right == -1) {
            return 0;
        }

        int minSeen = nums[n - 1];
        int left = n - 1;
        for (int i = n - 2; i >= 0; --i) {
            if (nums[i] > minSeen) {
                left = i;
            } else {
                minSeen = nums[i];
            }
        }

        return right - left + 1;
    }
};
