#include <algorithm>
#include <vector>

using namespace std;

class Solution {
private:
    void backtrack(int start, int remaining, const vector<int>& candidates,
                   vector<int>& current, vector<vector<int>>& result) {
        if (remaining == 0) {
            result.push_back(current);
            return;
        }
        for (int i = start; i < static_cast<int>(candidates.size()); ++i) {
            // Skip duplicate values at the same recursion depth
            if (i > start && candidates[i] == candidates[i - 1]) {
                continue;
            }
            if (candidates[i] > remaining) {
                break; // Sorted array: no further candidates can sum to remaining
            }
            current.push_back(candidates[i]);
            backtrack(i + 1, remaining - candidates[i], candidates, current, result);
            current.pop_back();
        }
    }

public:
    vector<vector<int>> combinationSum2(vector<int>& candidates, int target) {
        sort(candidates.begin(), candidates.end());
        vector<vector<int>> result;
        vector<int> current;
        backtrack(0, target, candidates, current, result);
        return result;
    }
};
