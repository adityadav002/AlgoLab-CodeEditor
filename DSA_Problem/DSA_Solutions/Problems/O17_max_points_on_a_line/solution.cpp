#include <algorithm>
#include <unordered_map>
#include <vector>

using namespace std;

namespace {
int gcdHelper(int a, int b) {
    while (b != 0) {
        int t = a % b;
        a = b;
        b = t;
    }
    return a;
}
}  // namespace

class Solution {
public:
    int maxPoints(vector<vector<int>>& points) {
        int n = static_cast<int>(points.size());
        if (n <= 2) {
            return n;
        }

        int best = 1;
        for (int i = 0; i < n; ++i) {
            // Early exit if remaining points cannot beat the current best.
            if (n - i <= best) {
                break;
            }

            unordered_map<long long, int> slopeCount;
            slopeCount.reserve(n - i);
            int localMax = 0;

            for (int j = i + 1; j < n; ++j) {
                int dx = points[j][0] - points[i][0];
                int dy = points[j][1] - points[i][1];

                if (dx == 0) {
                    dy = 1;
                } else if (dy == 0) {
                    dx = 1;
                } else {
                    if (dx < 0) {
                        dx = -dx;
                        dy = -dy;
                    }
                    int g = gcdHelper(dx, dy < 0 ? -dy : dy);
                    dx /= g;
                    dy /= g;
                }

                // Pack canonical (dx, dy) into a 64-bit key to avoid floating-point precision issues.
                long long key = (static_cast<long long>(dy) << 32) | static_cast<unsigned int>(dx);
                int count = ++slopeCount[key];
                if (count > localMax) {
                    localMax = count;
                }
            }

            if (localMax + 1 > best) {
                best = localMax + 1;
            }
        }

        return best;
    }
};
