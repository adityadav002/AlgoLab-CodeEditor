#include <algorithm>
#include <string>
#include <vector>

using namespace std;

class Solution {
public:
    string longestPalindrome(string s) {
        if (s.empty()) {
            return "";
        }

        string t = "^";
        t.reserve(2 * s.size() + 3);
        for (char c : s) {
            t.push_back('#');
            t.push_back(c);
        }
        t.push_back('#');
        t.push_back('$');

        int m = static_cast<int>(t.size());
        vector<int> p(m, 0);
        int center = 0;
        int right = 0;
        int bestCenter = 0;
        int bestLen = 0;

        for (int i = 1; i < m - 1; ++i) {
            int mirror = 2 * center - i;
            if (i < right) {
                p[i] = min(right - i, p[mirror]);
            }

            while (t[i + p[i] + 1] == t[i - p[i] - 1]) {
                ++p[i];
            }

            if (i + p[i] > right) {
                center = i;
                right = i + p[i];
            }

            if (p[i] > bestLen) {
                bestLen = p[i];
                bestCenter = i;
            }
        }

        int start = (bestCenter - bestLen) / 2;
        return s.substr(start, bestLen);
    }
};
