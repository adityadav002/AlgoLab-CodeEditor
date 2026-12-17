#include <vector>

using namespace std;

class Solution {
private:
    int mergeSortAndCount(vector<int>& nums, vector<int>& temp, int left, int right) {
        if (left >= right) {
            return 0;
        }

        int mid = left + (right - left) / 2;
        int count = 0;
        count += mergeSortAndCount(nums, temp, left, mid);
        count += mergeSortAndCount(nums, temp, mid + 1, right);

        // Count cross-half reverse pairs: nums[i] > 2LL * nums[j]
        int j = mid + 1;
        for (int i = left; i <= mid; ++i) {
            while (j <= right && static_cast<long long>(nums[i]) > 2LL * nums[j]) {
                ++j;
            }
            count += (j - (mid + 1));
        }

        // Standard merge step
        int i = left;
        j = mid + 1;
        int k = left;
        while (i <= mid && j <= right) {
            if (nums[i] <= nums[j]) {
                temp[k++] = nums[i++];
            } else {
                temp[k++] = nums[j++];
            }
        }
        while (i <= mid) {
            temp[k++] = nums[i++];
        }
        while (j <= right) {
            temp[k++] = nums[j++];
        }
        for (int idx = left; idx <= right; ++idx) {
            nums[idx] = temp[idx];
        }

        return count;
    }

public:
    int reversePairs(vector<int>& nums) {
        int n = static_cast<int>(nums.size());
        if (n <= 1) {
            return 0;
        }
        vector<int> temp(n);
        return mergeSortAndCount(nums, temp, 0, n - 1);
    }
};
