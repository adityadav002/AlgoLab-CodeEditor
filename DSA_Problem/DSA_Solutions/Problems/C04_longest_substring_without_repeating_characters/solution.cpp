#include <algorithm>
#include <array>
#include <string>

using namespace std;

class Solution {
public:
    int lengthOfLongestSubstring(string s) {
        array<int, 256> lastSeen;
        lastSeen.fill(-1);

        int left = 0;
        int best = 0;
        const int n = static_cast<int>(s.size());

        for (int right = 0; right < n; ++right) {
            const unsigned char c = static_cast<unsigned char>(s[right]);
            if (lastSeen[c] >= left) {
                left = lastSeen[c] + 1;
            }
            lastSeen[c] = right;
            best = max(best, right - left + 1);
        }

        return best;
    }
};
