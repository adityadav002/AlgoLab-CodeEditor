#include <string>
#include <vector>

using namespace std;

class Solution {
public:
    string longestCommonPrefix(vector<string>& strs) {
        if (strs.empty()) {
            return "";
        }

        int n = static_cast<int>(strs.size());
        int firstLen = static_cast<int>(strs[0].size());

        for (int col = 0; col < firstLen; ++col) {
            char c = strs[0][col];
            for (int row = 1; row < n; ++row) {
                if (col >= static_cast<int>(strs[row].size()) || strs[row][col] != c) {
                    return strs[0].substr(0, col);
                }
            }
        }

        return strs[0];
    }
};
