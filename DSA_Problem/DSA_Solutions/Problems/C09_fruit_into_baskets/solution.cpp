#include <algorithm>
#include <unordered_map>
#include <vector>

using namespace std;

class Solution {
public:
    int totalFruit(vector<int>& fruits) {
        unordered_map<int, int> counts;
        int left = 0;
        int maxFruits = 0;
        const int n = static_cast<int>(fruits.size());

        for (int right = 0; right < n; ++right) {
            ++counts[fruits[right]];

            while (counts.size() > 2) {
                int leftFruit = fruits[left];
                if (--counts[leftFruit] == 0) {
                    counts.erase(leftFruit);
                }
                ++left;
            }

            maxFruits = max(maxFruits, right - left + 1);
        }

        return maxFruits;
    }
};
