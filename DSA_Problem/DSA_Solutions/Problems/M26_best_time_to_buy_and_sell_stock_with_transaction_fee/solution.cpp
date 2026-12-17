#include <algorithm>
#include <vector>

using namespace std;

class Solution {
public:
    int maxProfit(vector<int>& prices, int fee) {
        if (prices.empty()) {
            return 0;
        }

        long long hold = -static_cast<long long>(prices[0]);
        long long cash = 0;

        for (size_t i = 1; i < prices.size(); ++i) {
            long long prev_cash = cash;
            cash = max(cash, hold + prices[i] - fee);
            hold = max(hold, prev_cash - prices[i]);
        }

        return static_cast<int>(cash);
    }
};
