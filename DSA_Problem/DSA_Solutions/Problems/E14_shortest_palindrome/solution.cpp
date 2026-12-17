#include <string>
#include <vector>

using namespace std;

class Solution {
public:
    string shortestPalindrome(string s) {
        if (s.empty()) {
            return "";
        }

        string rev(s.rbegin(), s.rend());
        string combined = s + '#' + rev;
        int m = static_cast<int>(combined.size());

        vector<int> lps(m, 0);
        for (int i = 1; i < m; ++i) {
            int j = lps[i - 1];
            while (j > 0 && combined[i] != combined[j]) {
                j = lps[j - 1];
            }
            if (combined[i] == combined[j]) {
                ++j;
            }
            lps[i] = j;
        }

        int palPrefixLen = lps.back();
        return rev.substr(0, s.size() - palPrefixLen) + s;
    }
};
