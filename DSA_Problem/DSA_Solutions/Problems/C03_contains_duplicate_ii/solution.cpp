#include <unordered_set>
#include <vector>

using namespace std;

class Solution {
public:
    bool containsNearbyDuplicate(vector<int>& nums, int k) {
        if (k <= 0) {
            return false;
        }

        unordered_set<int> window;
        const int n = static_cast<int>(nums.size());

        for (int i = 0; i < n; ++i) {
            if (window.count(nums[i])) {
                return true;
            }
            window.insert(nums[i]);
            if (static_cast<int>(window.size()) > k) {
                window.erase(nums[i - k]);
            }
        }

        return false;
    }
};
