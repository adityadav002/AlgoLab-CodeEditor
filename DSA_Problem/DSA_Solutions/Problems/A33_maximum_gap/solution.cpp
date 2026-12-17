#include <algorithm>
#include <limits>
#include <vector>

using namespace std;

class Solution {
public:
    int maximumGap(vector<int>& nums) {
        int n = static_cast<int>(nums.size());
        if (n < 2) {
            return 0;
        }

        auto minMax = minmax_element(nums.begin(), nums.end());
        int minVal = *minMax.first;
        int maxVal = *minMax.second;
        if (minVal == maxVal) {
            return 0;
        }

        // Minimum possible maximum gap by Pigeonhole Principle: ceil((maxVal - minVal) / (n - 1)).
        long long range = static_cast<long long>(maxVal) - minVal;
        int bucketSize = static_cast<int>((range + n - 2) / (n - 1));
        if (bucketSize < 1) {
            bucketSize = 1;
        }
        int bucketCount = static_cast<int>(range / bucketSize) + 1;

        vector<int> bucketMin(bucketCount, numeric_limits<int>::max());
        vector<int> bucketMax(bucketCount, numeric_limits<int>::min());
        vector<bool> bucketUsed(bucketCount, false);

        for (int num : nums) {
            int idx = static_cast<int>((static_cast<long long>(num) - minVal) / bucketSize);
            bucketUsed[idx] = true;
            bucketMin[idx] = min(bucketMin[idx], num);
            bucketMax[idx] = max(bucketMax[idx], num);
        }

        int maxGap = 0;
        int prevMax = minVal;
        for (int i = 0; i < bucketCount; ++i) {
            if (!bucketUsed[i]) {
                continue;
            }
            maxGap = max(maxGap, bucketMin[i] - prevMax);
            prevMax = bucketMax[i];
        }

        return maxGap;
    }
};
