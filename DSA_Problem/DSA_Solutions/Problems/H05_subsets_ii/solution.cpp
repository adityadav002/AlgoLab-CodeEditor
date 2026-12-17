#include <algorithm>
#include <vector>

using namespace std;

class Solution {
private:
    void backtrack(int start, const vector<int>& nums, vector<int>& path,
                   vector<vector<int>>& res) {
        res.push_back(path);
        int n = static_cast<int>(nums.size());
        for (int i = start; i < n; ++i) {
            if (i > start && nums[i] == nums[i - 1]) {
                continue;
            }
            path.push_back(nums[i]);
            backtrack(i + 1, nums, path, res);
            path.pop_back();
        }
    }

public:
    vector<vector<int>> subsetsWithDup(vector<int>& nums) {
        sort(nums.begin(), nums.end());
        vector<vector<int>> res;
        vector<int> path;
        backtrack(0, nums, path, res);
        return res;
    }
};
