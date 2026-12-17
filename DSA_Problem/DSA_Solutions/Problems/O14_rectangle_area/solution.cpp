#include <algorithm>

class Solution {
public:
    int computeArea(int ax1, int ay1, int ax2, int ay2,
                    int bx1, int by1, int bx2, int by2) {
        long long areaA = static_cast<long long>(ax2 - ax1) * (ay2 - ay1);
        long long areaB = static_cast<long long>(bx2 - bx1) * (by2 - by1);

        long long overlapWidth = std::max(0, std::min(ax2, bx2) - std::max(ax1, bx1));
        long long overlapHeight = std::max(0, std::min(ay2, by2) - std::max(ay1, by1));
        long long overlapArea = overlapWidth * overlapHeight;

        return static_cast<int>(areaA + areaB - overlapArea);
    }
};
