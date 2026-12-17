#include <algorithm>
#include <vector>

using namespace std;

class Solution {
public:
    int longestMountain(vector<int>& arr) {
        int n = static_cast<int>(arr.size());
        int best = 0;
        int i = 0;

        while (i + 1 < n) {
            int start = i;
            while (i + 1 < n && arr[i] < arr[i + 1]) {
                ++i;
            }
            if (i == start) {
                ++i;
                continue;
            }

            int peak = i;
            while (i + 1 < n && arr[i] > arr[i + 1]) {
                ++i;
            }
            if (i > peak) {
                best = max(best, i - start + 1);
            } else {
                ++i;
            }
        }

        return best;
    }
};
