#include <algorithm>
#include <numeric>
#include <vector>

using namespace std;

class Solution {
public:
    int shipWithinDays(vector<int>& weights, int days) {
        int lo = *max_element(weights.begin(), weights.end());
        int hi = accumulate(weights.begin(), weights.end(), 0);

        auto canShip = [&](int capacity) -> bool {
            int neededDays = 1;
            int currentLoad = 0;
            for (int w : weights) {
                if (currentLoad + w > capacity) {
                    ++neededDays;
                    currentLoad = w;
                    if (neededDays > days) {
                        return false;
                    }
                } else {
                    currentLoad += w;
                }
            }
            return true;
        };

        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;
            if (canShip(mid)) {
                hi = mid;
            } else {
                lo = mid + 1;
            }
        }

        return lo;
    }
};
