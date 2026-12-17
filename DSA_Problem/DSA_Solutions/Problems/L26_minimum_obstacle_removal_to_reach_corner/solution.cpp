#include <climits>
#include <deque>
#include <utility>
#include <vector>

using namespace std;

class Solution {
public:
    int minimumObstacles(vector<vector<int>>& grid) {
        int m = static_cast<int>(grid.size());
        int n = static_cast<int>(grid[0].size());

        vector<vector<int>> dist(m, vector<int>(n, INT_MAX));
        dist[0][0] = 0;

        deque<pair<int, int>> dq;
        dq.emplace_front(0, 0);

        constexpr int dr[4] = {-1, 1, 0, 0};
        constexpr int dc[4] = {0, 0, -1, 1};

        while (!dq.empty()) {
            int r = dq.front().first;
            int c = dq.front().second;
            dq.pop_front();

            if (r == m - 1 && c == n - 1) {
                return dist[r][c];
            }

            for (int d = 0; d < 4; ++d) {
                int nr = r + dr[d];
                int nc = c + dc[d];
                if (nr < 0 || nr >= m || nc < 0 || nc >= n) {
                    continue;
                }
                int cost = grid[nr][nc];
                if (dist[r][c] + cost < dist[nr][nc]) {
                    dist[nr][nc] = dist[r][c] + cost;
                    if (cost == 0) {
                        dq.emplace_front(nr, nc);
                    } else {
                        dq.emplace_back(nr, nc);
                    }
                }
            }
        }

        return dist[m - 1][n - 1];
    }
};
