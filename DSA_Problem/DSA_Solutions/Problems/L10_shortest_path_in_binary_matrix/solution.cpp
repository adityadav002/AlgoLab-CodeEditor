#include <queue>
#include <utility>
#include <vector>

using namespace std;

class Solution {
public:
    int shortestPathBinaryMatrix(vector<vector<int>>& grid) {
        int n = static_cast<int>(grid.size());
        if (grid[0][0] == 1 || grid[n - 1][n - 1] == 1) {
            return -1;
        }
        if (n == 1) {
            return 1;
        }

        queue<pair<int, int>> q;
        q.emplace(0, 0);
        grid[0][0] = 1;  // Mark visited in place

        const int dr[8] = {-1, -1, -1, 0, 0, 1, 1, 1};
        const int dc[8] = {-1, 0, 1, -1, 1, -1, 0, 1};

        int dist = 1;
        while (!q.empty()) {
            int sz = static_cast<int>(q.size());
            ++dist;
            for (int i = 0; i < sz; ++i) {
                int r = q.front().first;
                int c = q.front().second;
                q.pop();

                for (int d = 0; d < 8; ++d) {
                    int nr = r + dr[d];
                    int nc = c + dc[d];
                    if (nr >= 0 && nr < n && nc >= 0 && nc < n && grid[nr][nc] == 0) {
                        if (nr == n - 1 && nc == n - 1) {
                            return dist;
                        }
                        grid[nr][nc] = 1;
                        q.emplace(nr, nc);
                    }
                }
            }
        }

        return -1;
    }
};
