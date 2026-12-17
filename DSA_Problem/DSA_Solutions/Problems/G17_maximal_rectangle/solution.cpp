#include <algorithm>
#include <vector>

using namespace std;

class Solution {
private:
    int largestRectangleInHistogram(const vector<int>& heights) {
        int n = static_cast<int>(heights.size());
        vector<int> st;
        st.reserve(n);
        int maxArea = 0;

        for (int i = 0; i <= n; ++i) {
            int currHeight = (i == n) ? 0 : heights[i];
            while (!st.empty() && heights[st.back()] >= currHeight) {
                int h = heights[st.back()];
                st.pop_back();
                int width = st.empty() ? i : (i - st.back() - 1);
                maxArea = max(maxArea, h * width);
            }
            st.push_back(i);
        }

        return maxArea;
    }

public:
    int maximalRectangle(vector<vector<char>>& matrix) {
        if (matrix.empty() || matrix[0].empty()) {
            return 0;
        }

        int rows = static_cast<int>(matrix.size());
        int cols = static_cast<int>(matrix[0].size());
        vector<int> heights(cols, 0);
        int maxArea = 0;

        for (int r = 0; r < rows; ++r) {
            for (int c = 0; c < cols; ++c) {
                heights[c] = (matrix[r][c] == '1') ? heights[c] + 1 : 0;
            }
            maxArea = max(maxArea, largestRectangleInHistogram(heights));
        }

        return maxArea;
    }
};
