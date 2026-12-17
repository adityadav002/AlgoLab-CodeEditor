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
            if (candidates[i] > remaining) {
                break; // Since candidates is sorted, no subsequent element can fit
            }
            current.push_back(candidates[i]);
            // Pass `i` instead of `i + 1` because each candidate can be reused unlimited times
            backtrack(i, remaining - candidates[i], candidates, current, result);
            current.pop_back();
        }
    }

public:
    vector<vector<int>> combinationSum(vector<int>& candidates, int target) {
        sort(candidates.begin(), candidates.end());
        vector<vector<int>> result;
        vector<int> current;
        backtrack(0, target, candidates, current, result);
        return result;
    }
};
