#include <vector>

using namespace std;

class Solution {
public:
    int canCompleteCircuit(vector<int>& gas, vector<int>& cost) {
        int n = static_cast<int>(gas.size());
        long long totalTank = 0;
        long long currTank = 0;
        int start = 0;

        for (int i = 0; i < n; ++i) {
            long long diff = static_cast<long long>(gas[i]) - cost[i];
            totalTank += diff;
            currTank += diff;

            if (currTank < 0) {
                start = i + 1;
                currTank = 0;
            }
        }

        return totalTank >= 0 ? start : -1;
    }
};
