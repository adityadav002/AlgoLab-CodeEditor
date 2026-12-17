#include <algorithm>
#include <vector>

using namespace std;

class Solution {
public:
    int minDays(vector<int>& bloomDay, int m, int k) {
        // Prevent integer overflow in m * k
        if (1LL * m * k > static_cast<long long>(bloomDay.size())) {
            return -1;
        }

        auto minMax = minmax_element(bloomDay.begin(), bloomDay.end());
        int lo = *minMax.first;
        int hi = *minMax.second;

        auto canMake = [&](int day) -> bool {
            int bouquets = 0;
            int adjacent = 0;
            for (int d : bloomDay) {
                if (d <= day) {
                    ++adjacent;
                    if (adjacent == k) {
                        ++bouquets;
                        adjacent = 0;
                        if (bouquets >= m) {
                            return true;
                        }
                    }
                } else {
                    adjacent = 0;
                }
            }
            return false;
        };

        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;
            if (canMake(mid)) {
                hi = mid;
            } else {
                lo = mid + 1;
            }
        }

        return lo;
    }
};
