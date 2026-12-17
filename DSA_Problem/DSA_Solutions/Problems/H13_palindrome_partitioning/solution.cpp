#include <string>
#include <vector>

using namespace std;

class Solution {
private:
    void backtrack(int start, const string& s, const vector<vector<bool>>& isPal,
                   vector<string>& current, vector<vector<string>>& result) {
        int n = static_cast<int>(s.size());
        if (start == n) {
            result.push_back(current);
            return;
        }
        for (int end = start; end < n; ++end) {
            if (isPal[start][end]) {
                current.push_back(s.substr(start, end - start + 1));
                backtrack(end + 1, s, isPal, current, result);
                current.pop_back();
            }
        }
    }

public:
    vector<vector<string>> partition(string s) {
        int n = static_cast<int>(s.size());
        vector<vector<bool>> isPal(n, vector<bool>(n, false));

        // Precompute palindrome table in O(n^2)
        for (int i = n - 1; i >= 0; --i) {
            for (int j = i; j < n; ++j) {
                if (s[i] == s[j] && (j - i <= 2 || isPal[i + 1][j - 1])) {
                    isPal[i][j] = true;
                }
            }
        }

        vector<vector<string>> result;
        vector<string> current;
        backtrack(0, s, isPal, current, result);
        return result;
    }
};
