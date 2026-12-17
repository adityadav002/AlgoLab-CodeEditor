#include <algorithm>
#include <vector>

using namespace std;

class Solution {
public:
    int largestRectangleArea(vector<int>& heights) {
        int n = static_cast<int>(heights.size());
        vector<int> st;
        st.reserve(n);
        long long maxArea = 0;

        for (int i = 0; i <= n; ++i) {
            int currHeight = (i == n) ? 0 : heights[i];
            while (!st.empty() && heights[st.back()] >= currHeight) {
                long long h = heights[st.back()];
                st.pop_back();
                int width = st.empty() ? i : (i - st.back() - 1);
                maxArea = max(maxArea, h * width);
            }
            st.push_back(i);
        }

        return static_cast<int>(maxArea);
    }
};
