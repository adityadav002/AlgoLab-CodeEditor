#include <vector>

using namespace std;

class Solution {
private:
    void backtrack(int start, const vector<int>& nums, vector<int>& path,
                   vector<vector<int>>& res) {
        res.push_back(path);
        int n = static_cast<int>(nums.size());
        for (int i = start; i < n; ++i) {
            path.push_back(nums[i]);
            backtrack(i + 1, nums, path, res);
            path.pop_back();
        }
    }

public:
    vector<vector<int>> subsets(vector<int>& nums) {
        vector<vector<int>> res;
        res.reserve(1 << nums.size());
        vector<int> path;
        backtrack(0, nums, path, res);
        return res;
    }
};
