#include <algorithm>
#include <string>
#include <vector>

using namespace std;

class Solution {
public:
    int minDistance(string word1, string word2) {
        if (word1.size() < word2.size()) {
            swap(word1, word2);
        }

        const int m = static_cast<int>(word1.size());
        const int n = static_cast<int>(word2.size());
        vector<int> dp(n + 1);
        for (int j = 0; j <= n; ++j) {
            dp[j] = j;
        }

        for (int i = 1; i <= m; ++i) {
            int prev_diag = dp[0];
            dp[0] = i;
            for (int j = 1; j <= n; ++j) {
                int temp = dp[j];
                if (word1[i - 1] == word2[j - 1]) {
                    dp[j] = prev_diag;
                } else {
                    dp[j] = 1 + min({dp[j], dp[j - 1], prev_diag});
                }
                prev_diag = temp;
            }
        }

        return dp[n];
    }
};
