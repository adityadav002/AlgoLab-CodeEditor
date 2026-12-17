#include <array>
#include <string>

using namespace std;

class Solution {
public:
    bool checkInclusion(string s1, string s2) {
        const int n1 = static_cast<int>(s1.size());
        const int n2 = static_cast<int>(s2.size());
        if (n1 > n2) {
            return false;
        }

        array<int, 26> target{};
        array<int, 26> window{};

        for (int i = 0; i < n1; ++i) {
            ++target[s1[i] - 'a'];
            ++window[s2[i] - 'a'];
        }

        int matches = 0;
        for (int c = 0; c < 26; ++c) {
            if (target[c] == window[c]) {
                ++matches;
            }
        }

        if (matches == 26) {
            return true;
        }

        for (int i = n1; i < n2; ++i) {
            int inIdx = s2[i] - 'a';
            int outIdx = s2[i - n1] - 'a';

            if (inIdx != outIdx) {
                if (window[inIdx] == target[inIdx]) {
                    --matches;
                }
                ++window[inIdx];
                if (window[inIdx] == target[inIdx]) {
                    ++matches;
                }

                if (window[outIdx] == target[outIdx]) {
                    --matches;
                }
                --window[outIdx];
                if (window[outIdx] == target[outIdx]) {
                    ++matches;
                }
            }

            if (matches == 26) {
                return true;
            }
        }

        return false;
    }
};
