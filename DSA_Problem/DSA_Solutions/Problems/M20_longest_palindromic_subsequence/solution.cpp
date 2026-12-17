#include <algorithm>
#include <string>
#include <vector>

using namespace std;

class Solution {
public:
    int longestPalindromeSubseq(string s) {
        const int n = static_cast<int>(s.size());
        vector<int> dp(n, 0);

        for (int i = n - 1; i >= 0; --i) {
            dp[i] = 1;
            int prev_diag = 0;
            for (int j = i + 1; j < n; ++j) {
                int temp = dp[j];
                if (s[i] == s[j]) {
                    dp[j] = prev_diag + 2;
                } else {
                    dp[j] = max(dp[j], dp[j - 1]);
                }
                prev_diag = temp;
            }
        }

        return dp[n - 1];
    }
};
