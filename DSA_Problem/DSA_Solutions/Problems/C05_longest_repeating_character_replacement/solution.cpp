#include <algorithm>
#include <array>
#include <string>

using namespace std;

class Solution {
public:
    int characterReplacement(string s, int k) {
        array<int, 26> freq{};
        int left = 0;
        int maxFreq = 0;
        int best = 0;
        const int n = static_cast<int>(s.size());

        for (int right = 0; right < n; ++right) {
            const int idx = s[right] - 'A';
            ++freq[idx];
            maxFreq = max(maxFreq, freq[idx]);

            while ((right - left + 1) - maxFreq > k) {
                --freq[s[left] - 'A'];
                ++left;
            }

            best = max(best, right - left + 1);
        }

        return best;
    }
};
