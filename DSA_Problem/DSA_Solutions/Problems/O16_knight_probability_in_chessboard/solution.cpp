#include <array>
#include <utility>
#include <vector>

class Solution {
public:
    double knightProbability(int n, int k, int row, int column) {
        static constexpr std::array<std::pair<int, int>, 8> kMoves = {{
            {-2, -1}, {-2, 1}, {-1, -2}, {-1, 2},
            {1, -2}, {1, 2}, {2, -1}, {2, 1}
        }};

        std::vector<std::vector<double>> curr(n, std::vector<double>(n, 0.0));
        curr[row][column] = 1.0;

        for (int step = 0; step < k; ++step) {
            std::vector<std::vector<double>> next(n, std::vector<double>(n, 0.0));
            for (int r = 0; r < n; ++r) {
                for (int c = 0; c < n; ++c) {
                    double prob = curr[r][c];
                    if (prob == 0.0) continue;

                    double share = prob / 8.0;
                    for (const auto& move : kMoves) {
                        int nr = r + move.first;
                        int nc = c + move.second;
                        if (nr >= 0 && nr < n && nc >= 0 && nc < n) {
                            next[nr][nc] += share;
                        }
                    }
                }
            }
            curr.swap(next);
        }

        double totalProb = 0.0;
        for (int r = 0; r < n; ++r) {
            for (int c = 0; c < n; ++c) {
                totalProb += curr[r][c];
            }
        }
        return totalProb;
    }
};
