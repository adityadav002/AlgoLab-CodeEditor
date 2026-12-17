#include <vector>

using namespace std;

class Solution {
private:
    void backtrack(int start, int n, int k, vector<int>& current, vector<vector<int>>& result) {
        if (static_cast<int>(current.size()) == k) {
            result.push_back(current);
            return;
        }
        // Pruning: need (k - current.size()) more elements, so i can go at most up to n - (k - current.size()) + 1
        int needed = k - static_cast<int>(current.size());
        for (int i = start; i <= n - needed + 1; ++i) {
            current.push_back(i);
            backtrack(i + 1, n, k, current, result);
            current.pop_back();
        }
    }

public:
    vector<vector<int>> combine(int n, int k) {
        vector<vector<int>> result;
        vector<int> current;
        current.reserve(k);
        backtrack(1, n, k, current, result);
        return result;
    }
};
