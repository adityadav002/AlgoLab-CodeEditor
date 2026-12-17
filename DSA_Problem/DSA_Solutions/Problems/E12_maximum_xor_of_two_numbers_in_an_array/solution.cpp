#include <algorithm>
#include <array>
#include <vector>

using namespace std;

class Solution {
public:
    int findMaximumXOR(vector<int>& nums) {
        int maxVal = *max_element(nums.begin(), nums.end());
        if (maxVal == 0) {
            return 0;
        }

        int maxBit = 30;
        while (maxBit > 0 && ((maxVal >> maxBit) & 1) == 0) {
            --maxBit;
        }

        vector<array<int, 2>> nodes;
        nodes.push_back({-1, -1});

        auto insert = [&](int x) {
            int cur = 0;
            for (int b = maxBit; b >= 0; --b) {
                int bit = (x >> b) & 1;
                if (nodes[cur][bit] == -1) {
                    nodes[cur][bit] = static_cast<int>(nodes.size());
                    nodes.push_back({-1, -1});
                }
                cur = nodes[cur][bit];
            }
        };

        auto queryMaxXor = [&](int x) {
            int cur = 0;
            int bestXor = 0;
            for (int b = maxBit; b >= 0; --b) {
                int bit = (x >> b) & 1;
                int want = bit ^ 1;
                if (nodes[cur][want] != -1) {
                    bestXor |= (1 << b);
                    cur = nodes[cur][want];
                } else {
                    cur = nodes[cur][bit];
                }
            }
            return bestXor;
        };

        insert(nums[0]);
        int ans = 0;
        for (size_t i = 1; i < nums.size(); ++i) {
            ans = max(ans, queryMaxXor(nums[i]));
            insert(nums[i]);
        }
        return ans;
    }
};
