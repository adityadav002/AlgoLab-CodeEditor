#include <algorithm>
#include <string>
#include <vector>

using namespace std;

class Solution {
public:
    int minCut(string s) {
        const int n = static_cast<int>(s.size());
        if (n <= 1) {
            return 0;
        }

        // dp[i] = minimum cuts needed for prefix s[0..i-1].
        // Initialize worst case: i - 1 cuts for length i (and dp[0] = -1).
        vector<int> dp(n + 1);
        for (int i = 0; i <= n; ++i) {
            dp[i] = i - 1;
        }

        // Expand around each center to find all palindromic substrings s[l..r].
        for (int center = 0; center < n; ++center) {
            // Odd-length palindromes centered at `center`.
            for (int l = center, r = center; l >= 0 && r < n && s[l] == s[r]; --l, ++r) {
                dp[r + 1] = min(dp[r + 1], dp[l] + 1);
            }
            // Even-length palindromes centered between `center` and `center + 1`.
            for (int l = center, r = center + 1; l >= 0 && r < n && s[l] == s[r]; --l, ++r) {
                dp[r + 1] = min(dp[r + 1], dp[l] + 1);
            }
        }

        return dp[n];
    }
};
