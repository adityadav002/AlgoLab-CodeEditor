#include <algorithm>
#include <numeric>
#include <vector>

using namespace std;

class Solution {
public:
    int maxScore(vector<int>& cardPoints, int k) {
        const int n = static_cast<int>(cardPoints.size());
        long long totalSum = 0;
        for (int x : cardPoints) {
            totalSum += x;
        }

        const int windowSize = n - k;
        if (windowSize == 0) {
            return static_cast<int>(totalSum);
        }

        long long windowSum = 0;
        for (int i = 0; i < windowSize; ++i) {
            windowSum += cardPoints[i];
        }

        long long minWindowSum = windowSum;
        for (int i = windowSize; i < n; ++i) {
            windowSum += cardPoints[i] - cardPoints[i - windowSize];
            minWindowSum = min(minWindowSum, windowSum);
        }

        return static_cast<int>(totalSum - minWindowSum);
    }
};
