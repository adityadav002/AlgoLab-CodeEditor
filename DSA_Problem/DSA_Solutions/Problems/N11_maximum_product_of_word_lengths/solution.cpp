#include <algorithm>
#include <string>
#include <vector>

using namespace std;

class Solution {
public:
    int maxProduct(vector<string>& words) {
        int n = static_cast<int>(words.size());
        vector<int> masks(n, 0);
        vector<int> lengths(n, 0);

        for (int i = 0; i < n; ++i) {
            int mask = 0;
            for (char c : words[i]) {
                mask |= (1 << (c - 'a'));
            }
            masks[i] = mask;
            lengths[i] = static_cast<int>(words[i].size());
        }

        int best = 0;
        for (int i = 0; i < n; ++i) {
            for (int j = i + 1; j < n; ++j) {
                if ((masks[i] & masks[j]) == 0) {
                    best = max(best, lengths[i] * lengths[j]);
                }
            }
        }

        return best;
    }
};
