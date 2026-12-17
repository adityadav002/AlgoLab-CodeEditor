#include <algorithm>
#include <climits>
#include <cmath>
#include <functional>
#include <queue>
#include <tuple>
#include <vector>

using namespace std;

class Solution {
public:
    int minimumEffortPath(vector<vector<int>>& heights) {
        int rows = static_cast<int>(heights.size());
        int cols = static_cast<int>(heights[0].size());

        vector<vector<int>> effort(rows, vector<int>(cols, INT_MAX));
        effort[0][0] = 0;

        // Min-heap storing (current_max_effort, row, col)
        using State = tuple<int, int, int>;
        priority_queue<State, vector<State>, greater<State>> pq;
        pq.emplace(0, 0, 0);

        constexpr int dr[4] = {-1, 1, 0, 0};
        constexpr int dc[4] = {0, 0, -1, 1};

        while (!pq.empty()) {
            int d, r, c;
            tie(d, r, c) = pq.top();
            pq.pop();

            // Skip stale entries
            if (d > effort[r][c]) {
                continue;
            }
            if (r == rows - 1 && c == cols - 1) {
                return d;
            }

            for (int i = 0; i < 4; ++i) {
                int nr = r + dr[i];
                int nc = c + dc[i];
                if (nr < 0 || nr >= rows || nc < 0 || nc >= cols) {
                    continue;
                }
                int stepEffort = abs(heights[r][c] - heights[nr][nc]);
                int nextEffort = max(d, stepEffort);
                if (nextEffort < effort[nr][nc]) {
                    effort[nr][nc] = nextEffort;
                    pq.emplace(nextEffort, nr, nc);
                }
            }
        }

        return 0;
    }
};
