#include <algorithm>
#include <vector>

using namespace std;

class Solution {
private:
    void merge(vector<int>& nums, vector<int>& temp, int left, int mid, int right) {
        int i = left;
        int j = mid + 1;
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
    }

    void mergeSort(vector<int>& nums, vector<int>& temp, int left, int right) {
        if (left >= right) {
            return;
        }
        int mid = left + (right - left) / 2;
        mergeSort(nums, temp, left, mid);
        mergeSort(nums, temp, mid + 1, right);

        // Optimization: skip merge if already sorted
        if (nums[mid] <= nums[mid + 1]) {
            return;
        }
        merge(nums, temp, left, mid, right);
    }

public:
    vector<int> sortArray(vector<int>& nums) {
        int n = static_cast<int>(nums.size());
        if (n <= 1) {
            return nums;
        }
        vector<int> temp(n);
        mergeSort(nums, temp, 0, n - 1);
        return nums;
    }
};
