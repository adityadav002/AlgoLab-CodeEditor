#include <algorithm>
#include <vector>

using namespace std;

class Solution {
public:
    int candy(vector<int>& ratings) {
        int n = static_cast<int>(ratings.size());
        if (n <= 1) {
            return n;
        }

        vector<int> candies(n, 1);

        // Left-to-right pass: satisfy right-neighbor > left-neighbor constraints.
        for (int i = 1; i < n; ++i) {
            if (ratings[i] > ratings[i - 1]) {
                candies[i] = candies[i - 1] + 1;
            }
        }

        // Right-to-left pass: satisfy left-neighbor > right-neighbor constraints
        // while preserving the left-to-right pass invariants via max().
        int totalCandies = candies[n - 1];
        for (int i = n - 2; i >= 0; --i) {
            if (ratings[i] > ratings[i + 1]) {
                candies[i] = max(candies[i], candies[i + 1] + 1);
            }
            totalCandies += candies[i];
        }

        return totalCandies;
    }
};
