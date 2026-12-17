#include <vector>

using namespace std;

class Solution {
public:
    vector<int> findClosestElements(vector<int>& arr, int k, int x) {
        int n = static_cast<int>(arr.size());
        int lo = 0;
        int hi = n - k;

        // Binary search for the optimal left bound of the k-element window [lo, lo + k - 1]
        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;
            // Compare distance of left candidate arr[mid] vs right candidate arr[mid + k]
            // Avoid abs() so tie-breaking (prefer smaller element) and out-of-range x work cleanly
            if (x - arr[mid] > arr[mid + k] - x) {
                lo = mid + 1;
            } else {
                hi = mid;
            }
        }

        return vector<int>(arr.begin() + lo, arr.begin() + lo + k);
    }
};
