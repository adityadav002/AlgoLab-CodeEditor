#include <vector>

using namespace std;

class Solution {
public:
    int kthSmallest(vector<vector<int>>& matrix, int k) {
        int n = static_cast<int>(matrix.size());
        long long lo = matrix[0][0];
        long long hi = matrix[n - 1][n - 1];

        auto countLessOrEqual = [&](long long target) -> int {
            int count = 0;
            int r = n - 1;
            int c = 0;
            // Staircase count from bottom-left in O(n)
            while (r >= 0 && c < n) {
                if (matrix[r][c] <= target) {
                    count += r + 1;
                    ++c;
                } else {
                    --r;
                }
            }
            return count;
        };

        while (lo < hi) {
            long long mid = lo + (hi - lo) / 2;
            if (countLessOrEqual(mid) < k) {
                lo = mid + 1;
            } else {
                hi = mid;
            }
        }

        return static_cast<int>(lo);
    }
};
