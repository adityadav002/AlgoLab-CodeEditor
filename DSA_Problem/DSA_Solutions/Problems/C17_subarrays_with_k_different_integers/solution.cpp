#include <unordered_map>
#include <vector>

using namespace std;

class Solution {
private:
    long long countAtMost(const vector<int>& nums, int k) {
        if (k <= 0) {
            return 0;
        }

        unordered_map<int, int> freq;
        long long total = 0;
        int left = 0;
        const int n = static_cast<int>(nums.size());

        for (int right = 0; right < n; ++right) {
            ++freq[nums[right]];

            while (static_cast<int>(freq.size()) > k) {
                int leftVal = nums[left];
                if (--freq[leftVal] == 0) {
                    freq.erase(leftVal);
                }
                ++left;
            }

            total += (right - left + 1);
        }

        return total;
    }

public:
    int subarraysWithKDistinct(vector<int>& nums, int k) {
        return static_cast<int>(countAtMost(nums, k) - countAtMost(nums, k - 1));
    }
};
