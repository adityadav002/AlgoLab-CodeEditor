#include <utility>
#include <vector>

using namespace std;

class Solution {
public:
    void moveZeroes(vector<int>& nums) {
        int write = 0;
        for (int read = 0; read < static_cast<int>(nums.size()); ++read) {
            if (nums[read] != 0) {
                if (read != write) {
                    swap(nums[write], nums[read]);
                }
                ++write;
            }
        }
    }
};
