#include <algorithm>
#include <string>
#include <vector>

using namespace std;

class Solution {
public:
    int numDistinct(string s, string t) {
        const int m = static_cast<int>(s.size());
        const int n = static_cast<int>(t.size());
        if (m < n) {
            return 0;
        }

        // Use unsigned long long to avoid signed integer overflow UB on
        // intermediate prefix counts that are later pruned by unmatched chars.
        vector<unsigned long long> dp(n + 1, 0);
        dp[0] = 1;

        for (int i = 1; i <= m; ++i) {
            // Iterate backwards so dp[j - 1] represents the previous row (i - 1).
            for (int j = min(i, n); j >= 1; --j) {
                if (s[i - 1] == t[j - 1]) {
                    dp[j] += dp[j - 1];
                }
            }
        }

        return static_cast<int>(dp[n]);
    }
};
