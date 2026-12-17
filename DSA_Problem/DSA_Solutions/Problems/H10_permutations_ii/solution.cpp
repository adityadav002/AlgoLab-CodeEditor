#include <algorithm>
#include <vector>

using namespace std;

class Solution {
private:
    void backtrack(const vector<int>& nums, vector<bool>& used,
                   vector<int>& current, vector<vector<int>>& result) {
        if (current.size() == nums.size()) {
            result.push_back(current);
            return;
        }
        for (int i = 0; i < static_cast<int>(nums.size()); ++i) {
            if (used[i]) {
                continue;
            }
            // Skip duplicate at the same recursion level: only pick nums[i] if its identical predecessor was used
            if (i > 0 && nums[i] == nums[i - 1] && !used[i - 1]) {
                continue;
            }
            used[i] = true;
            current.push_back(nums[i]);
            backtrack(nums, used, current, result);
            current.pop_back();
            used[i] = false;
        }
    }

public:
    vector<vector<int>> permuteUnique(vector<int>& nums) {
        sort(nums.begin(), nums.end());
        vector<vector<int>> result;
        vector<int> current;
        current.reserve(nums.size());
        vector<bool> used(nums.size(), false);
        backtrack(nums, used, current, result);
        return result;
    }
};
