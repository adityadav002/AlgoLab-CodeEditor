#include <algorithm>
#include <vector>

using namespace std;

class Solution {
public:
    bool carPooling(vector<vector<int>>& trips, int capacity) {
        int maxStop = 0;
        for (const auto& trip : trips) {
            maxStop = max(maxStop, trip[2]);
        }

        vector<int> diff(maxStop + 1, 0);
        for (const auto& trip : trips) {
            int passengers = trip[0];
            int from = trip[1];
            int to = trip[2];

            diff[from] += passengers;
            diff[to] -= passengers; // Passengers disembark at 'to'.
        }

        int currentPassengers = 0;
        for (int stop = 0; stop <= maxStop; ++stop) {
            currentPassengers += diff[stop];
            if (currentPassengers > capacity) {
                return false;
            }
        }

        return true;
    }
};
