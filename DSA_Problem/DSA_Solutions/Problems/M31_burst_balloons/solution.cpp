#include <algorithm>
#include <vector>

using namespace std;

class Solution {
public:
    int maxCoins(vector<int>& nums) {
        const int n = static_cast<int>(nums.size());
        // Pad both ends with virtual balloons of value 1.
        vector<int> vals(n + 2, 1);
        for (int i = 0; i < n; ++i) {
            vals[i + 1] = nums[i];
        }

        const int m = n + 2;
        // dp[l][r] = max coins obtained by bursting all balloons strictly inside (l, r).
        vector<vector<int>> dp(m, vector<int>(m, 0));

        // Iterate over interval length = r - l, starting from 2 (at least one balloon inside).
        for (int len = 2; len < m; ++len) {
            for (int l = 0; l + len < m; ++l) {
                const int r = l + len;
                int best = 0;
                // Choose k as the LAST balloon to burst in the open interval (l, r).
                for (int k = l + 1; k < r; ++k) {
                    const int coins = dp[l][k] + dp[k][r] + vals[l] * vals[k] * vals[r];
                    best = max(best, coins);
                }
                dp[l][r] = best;
            }
        }

        return dp[0][m - 1];
    }
};
