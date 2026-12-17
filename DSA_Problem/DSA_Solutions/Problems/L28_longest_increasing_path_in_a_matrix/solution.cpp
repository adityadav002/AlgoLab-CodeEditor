#include <algorithm>
#include <vector>

using namespace std;

class Solution {
public:
    int longestIncreasingPath(vector<vector<int>>& matrix) {
        int m = static_cast<int>(matrix.size());
        int n = static_cast<int>(matrix[0].size());
        vector<vector<int>> memo(m, vector<int>(n, 0));

        static constexpr int dirs[4][2] = {{-1, 0}, {1, 0}, {0, -1}, {0, 1}};

        auto dfs = [&](auto& self, int r, int c) -> int {
            if (memo[r][c] != 0) {
                return memo[r][c];
            }
            int best = 1;
            for (const auto& d : dirs) {
                int nr = r + d[0];
                int nc = c + d[1];
                if (nr >= 0 && nr < m && nc >= 0 && nc < n &&
                    matrix[nr][nc] > matrix[r][c]) {
                    best = max(best, 1 + self(self, nr, nc));
                }
            }
            memo[r][c] = best;
            return best;
        };

        int ans = 0;
        for (int r = 0; r < m; ++r) {
            for (int c = 0; c < n; ++c) {
                ans = max(ans, dfs(dfs, r, c));
            }
        }
        return ans;
    }
};
