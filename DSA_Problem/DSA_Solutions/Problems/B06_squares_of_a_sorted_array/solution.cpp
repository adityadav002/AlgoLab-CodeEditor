#include <cstdlib>
#include <vector>

using namespace std;

class Solution {
public:
    vector<int> sortedSquares(vector<int>& nums) {
        int n = static_cast<int>(nums.size());
        vector<int> result(n);
        int left = 0;
        int right = n - 1;
        int write = n - 1;

        while (left <= right) {
            int leftSq = nums[left] * nums[left];
            int rightSq = nums[right] * nums[right];
            if (leftSq > rightSq) {
                result[write--] = leftSq;
                ++left;
            } else {
                result[write--] = rightSq;
                --right;
            }
        }

        return result;
    }
};
