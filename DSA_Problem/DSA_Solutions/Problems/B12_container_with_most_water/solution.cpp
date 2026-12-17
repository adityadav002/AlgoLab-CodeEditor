#include <algorithm>
#include <vector>

using namespace std;

class Solution {
public:
    int maxArea(vector<int>& height) {
        int l = 0;
        int r = static_cast<int>(height.size()) - 1;
        long long best = 0;

        while (l < r) {
            long long h = min(height[l], height[r]);
            long long width = r - l;
            best = max(best, h * width);

            if (height[l] <= height[r]) {
                ++l;
            } else {
                --r;
            }
        }

        return static_cast<int>(best);
    }
};
