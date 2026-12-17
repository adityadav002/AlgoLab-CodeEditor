#include <vector>

using namespace std;

class NumMatrix {
private:
    vector<vector<long long>> pref;

public:
    NumMatrix(vector<vector<int>>& matrix) {
        int m = static_cast<int>(matrix.size());
        int n = m > 0 ? static_cast<int>(matrix[0].size()) : 0;

        // 1-indexed padded prefix sum table of size (m + 1) x (n + 1).
        pref.assign(m + 1, vector<long long>(n + 1, 0));
        for (int r = 1; r <= m; ++r) {
            for (int c = 1; c <= n; ++c) {
                pref[r][c] = matrix[r - 1][c - 1]
                           + pref[r - 1][c]
                           + pref[r][c - 1]
                           - pref[r - 1][c - 1];
            }
        }
    }

    int sumRegion(int row1, int col1, int row2, int col2) {
        long long total = pref[row2 + 1][col2 + 1]
                        - pref[row1][col2 + 1]
                        - pref[row2 + 1][col1]
                        + pref[row1][col1];
        return static_cast<int>(total);
    }
};
