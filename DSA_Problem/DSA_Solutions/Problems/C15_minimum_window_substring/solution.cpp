#include <array>
#include <climits>
#include <string>

using namespace std;

class Solution {
public:
    string minWindow(string s, string t) {
        const int ns = static_cast<int>(s.size());
        const int nt = static_cast<int>(t.size());
        if (nt > ns) {
            return "";
        }

        array<int, 128> need{};
        int required = 0;
        for (char ch : t) {
            unsigned char uc = static_cast<unsigned char>(ch);
            if (need[uc] == 0) {
                ++required;
            }
            ++need[uc];
        }

        array<int, 128> window{};
        int formed = 0;
        int left = 0;
        int minLen = INT_MAX;
        int minStart = 0;

        for (int right = 0; right < ns; ++right) {
            unsigned char rc = static_cast<unsigned char>(s[right]);
            ++window[rc];
            if (need[rc] > 0 && window[rc] == need[rc]) {
                ++formed;
            }

            while (formed == required) {
                int len = right - left + 1;
                if (len < minLen) {
                    minLen = len;
                    minStart = left;
                }

                unsigned char lc = static_cast<unsigned char>(s[left]);
                --window[lc];
                if (need[lc] > 0 && window[lc] < need[lc]) {
                    --formed;
                }
                ++left;
            }
        }

        return minLen == INT_MAX ? "" : s.substr(minStart, minLen);
    }
};
