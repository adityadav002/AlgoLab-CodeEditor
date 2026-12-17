#include <vector>

using namespace std;

class Solution {
public:
    vector<int> searchRange(vector<int>& nums, int target) {
        int n = static_cast<int>(nums.size());
        int first = lowerBound(nums, target);
        if (first == n || nums[first] != target) {
            return {-1, -1};
        }

        int last = lowerBound(nums, target + 1) - 1;
        return {first, last};
    }

private:
    int lowerBound(const vector<int>& nums, int target) {
        int lo = 0;
        int hi = static_cast<int>(nums.size());
        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;
            if (nums[mid] >= target) {
                hi = mid;
            } else {
                lo = mid + 1;
            }
        }
        return lo;
    }
};
