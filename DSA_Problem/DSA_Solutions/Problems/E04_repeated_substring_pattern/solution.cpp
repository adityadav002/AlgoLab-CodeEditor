#include <string>
#include <vector>

using namespace std;

class Solution {
public:
    bool repeatedSubstringPattern(string s) {
        int n = static_cast<int>(s.size());
        if (n <= 1) {
            return false;
        }

        vector<int> lps(n, 0);
        for (int i = 1, len = 0; i < n; ) {
            if (s[i] == s[len]) {
                lps[i++] = ++len;
            } else if (len > 0) {
                len = lps[len - 1];
            } else {
                lps[i++] = 0;
            }
        }

        int longestBorder = lps[n - 1];
        return longestBorder > 0 && (n % (n - longestBorder) == 0);
    }
};
