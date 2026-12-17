#include <map>
#include <vector>

using namespace std;

class Solution {
public:
    bool isNStraightHand(vector<int>& hand, int groupSize) {
        if (static_cast<int>(hand.size()) % groupSize != 0) {
            return false;
        }
        if (groupSize == 1) {
            return true;
        }

        map<int, int> counts;
        for (int card : hand) {
            ++counts[card];
        }

        while (!counts.empty()) {
            int start = counts.begin()->first;
            int need = counts.begin()->second;

            for (int k = 0; k < groupSize; ++k) {
                auto it = counts.find(start + k);
                if (it == counts.end() || it->second < need) {
                    return false;
                }
                it->second -= need;
                if (it->second == 0) {
                    counts.erase(it);
                }
            }
        }

        return true;
    }
};
