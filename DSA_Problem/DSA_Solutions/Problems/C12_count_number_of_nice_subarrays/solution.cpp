#include <vector>

using namespace std;

class Solution {
private:
    long long countAtMost(const vector<int>& nums, int k) {
        if (k < 0) {
            return 0;
        }
        long long total = 0;
        int left = 0;
        int oddCount = 0;
        const int n = static_cast<int>(nums.size());

        for (int right = 0; right < n; ++right) {
            oddCount += (nums[right] & 1);
            while (oddCount > k) {
                oddCount -= (nums[left] & 1);
                ++left;
            }
            total += (right - left + 1);
        }

        return total;
    }

public:
    int numberOfSubarrays(vector<int>& nums, int k) {
        return static_cast<int>(countAtMost(nums, k) - countAtMost(nums, k - 1));
    }
};
