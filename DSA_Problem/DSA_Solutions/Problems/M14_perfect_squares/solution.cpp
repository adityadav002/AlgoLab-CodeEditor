#include <algorithm>
#include <vector>

using namespace std;

class Solution {
public:
    int numSquares(int n) {
        vector<int> dp(n + 1, n + 1);
        dp[0] = 0;

        for (int i = 1; i * i <= n; ++i) {
            int sq = i * i;
            for (int x = sq; x <= n; ++x) {
                dp[x] = min(dp[x], dp[x - sq] + 1);
            }
        }

        return dp[n];
    }
};
