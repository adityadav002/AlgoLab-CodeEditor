#include <algorithm>
#include <vector>

using namespace std;

class Solution {
public:
    int maximalSquare(vector<vector<char>>& matrix) {
        int m = static_cast<int>(matrix.size());
        int n = static_cast<int>(matrix[0].size());

        vector<int> dp(n + 1, 0);
        int maxSide = 0;

        for (int i = 0; i < m; ++i) {
            int prevDiag = 0;
            for (int j = 1; j <= n; ++j) {
                int temp = dp[j];
                if (matrix[i][j - 1] == '1') {
                    dp[j] = min({dp[j], dp[j - 1], prevDiag}) + 1;
                    maxSide = max(maxSide, dp[j]);
                } else {
                    dp[j] = 0;
                }
                prevDiag = temp;
            }
        }

        return maxSide * maxSide;
    }
};
