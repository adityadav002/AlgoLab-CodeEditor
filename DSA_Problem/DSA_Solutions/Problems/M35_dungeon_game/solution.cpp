#include <algorithm>
#include <climits>
#include <vector>

using namespace std;

class Solution {
public:
    int calculateMinimumHP(vector<vector<int>>& dungeon) {
        const int m = static_cast<int>(dungeon.size());
        const int n = static_cast<int>(dungeon[0].size());

        // dp[j] = minimum HP required upon entering cell (i, j) in the current row.
        vector<int> dp(n + 1, INT_MAX);
        // Virtual exit below/right of (m - 1, n - 1) requires at least 1 HP.
        dp[n - 1] = 1;

        for (int i = m - 1; i >= 0; --i) {
            for (int j = n - 1; j >= 0; --j) {
                const int minNext = min(dp[j], dp[j + 1]);
                dp[j] = max(1, minNext - dungeon[i][j]);
            }
        }

        return dp[0];
    }
};
