#include <algorithm>
#include <unordered_set>
#include <vector>

using namespace std;

class Solution {
public:
    int longestConsecutive(vector<int>& nums) {
        unordered_set<int> seen(nums.begin(), nums.end());
        int longest = 0;

        for (int num : seen) {
            // Only start counting from the head of a consecutive sequence
            if (seen.find(num - 1) != seen.end()) {
                continue;
            }

            int current = num;
            int length = 1;
            while (seen.find(current + 1) != seen.end()) {
                ++current;
                ++length;
            }
            longest = max(longest, length);
        }

        return longest;
    }
};
