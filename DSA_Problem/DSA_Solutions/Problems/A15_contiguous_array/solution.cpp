#include <algorithm>
#include <unordered_map>
#include <vector>

using namespace std;

class Solution {
public:
    int findMaxLength(vector<int>& nums) {
        unordered_map<int, int> firstIndex;
        firstIndex.reserve(nums.size() + 1);
        firstIndex[0] = -1;

        int balance = 0;
        int maxLen = 0;

        for (int i = 0; i < static_cast<int>(nums.size()); ++i) {
            balance += (nums[i] == 1) ? 1 : -1;

            auto it = firstIndex.find(balance);
            if (it != firstIndex.end()) {
                maxLen = max(maxLen, i - it->second);
            } else {
                // Store only the earliest index for this balance to maximize length
                firstIndex[balance] = i;
            }
        }

        return maxLen;
    }
};
