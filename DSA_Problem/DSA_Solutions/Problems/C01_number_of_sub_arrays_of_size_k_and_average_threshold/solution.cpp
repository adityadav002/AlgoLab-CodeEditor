#include <vector>

using namespace std;

class Solution {
public:
    int numOfSubarrays(vector<int>& arr, int k, int threshold) {
        const int n = static_cast<int>(arr.size());
        if (n < k || k <= 0) {
            return 0;
        }

        const long long targetSum = static_cast<long long>(k) * threshold;
        long long windowSum = 0;
        for (int i = 0; i < k; ++i) {
            windowSum += arr[i];
        }

        int count = (windowSum >= targetSum) ? 1 : 0;
        for (int i = k; i < n; ++i) {
            windowSum += arr[i] - arr[i - k];
            if (windowSum >= targetSum) {
                ++count;
            }
        }

        return count;
    }
};
