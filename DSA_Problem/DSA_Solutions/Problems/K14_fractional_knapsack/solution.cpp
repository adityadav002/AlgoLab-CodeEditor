#include <algorithm>
#include <numeric>
#include <vector>

using namespace std;

class Solution {
public:
    double fractionalKnapsack(vector<int>& val, vector<int>& wt, int capacity) {
        int n = static_cast<int>(val.size());
        vector<int> idx(n);
        iota(idx.begin(), idx.end(), 0);

        sort(idx.begin(), idx.end(),
             [&val, &wt](int a, int b) {
                 return static_cast<long long>(val[a]) * wt[b] >
                        static_cast<long long>(val[b]) * wt[a];
             });

        double totalValue = 0.0;
        int remaining = capacity;

        for (int i : idx) {
            if (remaining == 0) {
                break;
            }
            if (wt[i] <= remaining) {
                totalValue += val[i];
                remaining -= wt[i];
            } else {
                totalValue += static_cast<double>(val[i]) * remaining / wt[i];
                remaining = 0;
            }
        }

        return totalValue;
    }
};
