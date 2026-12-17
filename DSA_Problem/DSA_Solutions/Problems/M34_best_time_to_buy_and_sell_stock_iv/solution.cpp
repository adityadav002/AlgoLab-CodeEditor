#include <algorithm>
#include <climits>
#include <vector>

using namespace std;

class Solution {
public:
    int maxProfit(int k, vector<int>& prices) {
        const int n = static_cast<int>(prices.size());
        if (n <= 1 || k <= 0) {
            return 0;
        }

        // With k >= n / 2, we can capture every upward price movement.
        if (k >= n / 2) {
            int profit = 0;
            for (int i = 1; i < n; ++i) {
                if (prices[i] > prices[i - 1]) {
                    profit += prices[i] - prices[i - 1];
                }
            }
            return profit;
        }

        // buy[t]  = max balance holding stock during transaction t (1..k)
        // sell[t] = max profit after completing at most t transactions (0..k)
        vector<int> buy(k + 1, INT_MIN);
        vector<int> sell(k + 1, 0);

        for (int price : prices) {
            for (int t = 1; t <= k; ++t) {
                buy[t] = max(buy[t], sell[t - 1] - price);
                sell[t] = max(sell[t], buy[t] + price);
            }
        }

        return sell[k];
    }
};
