#include <algorithm>
#include <utility>
#include <vector>

using namespace std;

class Solution {
public:
    int minSessions(vector<int>& tasks, int sessionTime) {
        const int n = static_cast<int>(tasks.size());
        const int total_masks = 1 << n;
        const pair<int, int> INF = {n + 1, 0};

        vector<pair<int, int>> dp(total_masks, INF);
        dp[0] = {1, 0};

        for (int mask = 0; mask < total_masks; ++mask) {
            if (dp[mask].first > n) {
                continue;
            }
            const int sessions = dp[mask].first;
            const int used = dp[mask].second;
            for (int i = 0; i < n; ++i) {
                if (mask & (1 << i)) {
                    continue;
                }
                const int next_mask = mask | (1 << i);
                pair<int, int> cand = (used + tasks[i] <= sessionTime)
                                          ? make_pair(sessions, used + tasks[i])
                                          : make_pair(sessions + 1, tasks[i]);
                if (cand < dp[next_mask]) {
                    dp[next_mask] = cand;
                }
            }
        }

        return dp[total_masks - 1].first;
    }
};
