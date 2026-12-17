#include <queue>
#include <utility>
#include <vector>

using namespace std;

class Solution {
public:
    vector<vector<int>> pacificAtlantic(vector<vector<int>>& heights) {
        int m = static_cast<int>(heights.size());
        int n = static_cast<int>(heights[0].size());

        vector<vector<bool>> pac(m, vector<bool>(n, false));
        vector<vector<bool>> atl(m, vector<bool>(n, false));
        queue<pair<int, int>> qPac, qAtl;

        for (int r = 0; r < m; ++r) {
            pac[r][0] = true;
            qPac.emplace(r, 0);
            atl[r][n - 1] = true;
            qAtl.emplace(r, n - 1);
        }
        for (int c = 0; c < n; ++c) {
            if (!pac[0][c]) {
                pac[0][c] = true;
                qPac.emplace(0, c);
            }
            if (!atl[m - 1][c]) {
                atl[m - 1][c] = true;
                qAtl.emplace(m - 1, c);
            }
        }

        auto bfs = [&](queue<pair<int, int>>& q, vector<vector<bool>>& vis) {
            const int dr[4] = {-1, 1, 0, 0};
            const int dc[4] = {0, 0, -1, 1};

            while (!q.empty()) {
                pair<int, int> front = q.front();
                int r = front.first;
                int c = front.second;
                q.pop();

                for (int d = 0; d < 4; ++d) {
                    int nr = r + dr[d];
                    int nc = c + dc[d];
                    if (nr >= 0 && nr < m && nc >= 0 && nc < n &&
                        !vis[nr][nc] && heights[nr][nc] >= heights[r][c]) {
                        vis[nr][nc] = true;
                        q.emplace(nr, nc);
                    }
                }
            }
        };

        bfs(qPac, pac);
        bfs(qAtl, atl);

        vector<vector<int>> result;
        for (int r = 0; r < m; ++r) {
            for (int c = 0; c < n; ++c) {
                if (pac[r][c] && atl[r][c]) {
                    result.push_back({r, c});
                }
            }
        }

        return result;
    }
};
