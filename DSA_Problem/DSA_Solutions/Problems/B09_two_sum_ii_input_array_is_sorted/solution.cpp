#include <vector>

using namespace std;

class Solution {
public:
    vector<int> twoSum(vector<int>& numbers, int target) {
        int l = 0;
        int r = static_cast<int>(numbers.size()) - 1;

        while (l < r) {
            long long sum = static_cast<long long>(numbers[l]) + numbers[r];
            if (sum == target) {
                return {l + 1, r + 1};
            }
            if (sum < target) {
                ++l;
            } else {
                --r;
            }
        }

        return {};
    }
};
