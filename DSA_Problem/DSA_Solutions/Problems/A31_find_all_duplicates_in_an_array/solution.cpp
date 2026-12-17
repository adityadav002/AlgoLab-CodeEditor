#include <cmath>
#include <vector>

using namespace std;

class Solution {
public:
    vector<int> findDuplicates(vector<int>& nums) {
        vector<int> duplicates;
        for (int i = 0; i < static_cast<int>(nums.size()); ++i) {
            int idx = abs(nums[i]) - 1;
            if (nums[idx] < 0) {
                duplicates.push_back(idx + 1);
            } else {
                nums[idx] = -nums[idx];
            }
        }
        return duplicates;
    }
};
