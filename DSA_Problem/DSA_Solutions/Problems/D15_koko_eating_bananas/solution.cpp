#include <algorithm>
#include <vector>

using namespace std;

class Solution {
public:
    int minEatingSpeed(vector<int>& piles, int h) {
        int lo = 1;
        int hi = *max_element(piles.begin(), piles.end());

        auto canFinish = [&](int speed) -> bool {
            long long hours = 0;
            for (int p : piles) {
                // Ceiling division: ceil(p / speed)
                hours += (static_cast<long long>(p) + speed - 1) / speed;
                if (hours > h) {
                    return false;
                }
            }
            return true;
        };

        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;
            if (canFinish(mid)) {
                hi = mid;
            } else {
                lo = mid + 1;
            }
        }

        return lo;
    }
};
