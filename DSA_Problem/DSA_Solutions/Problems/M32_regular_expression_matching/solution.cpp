#include <string>
#include <utility>
#include <vector>

using namespace std;

class Solution {
public:
    bool isMatch(string s, string p) {
        const int m = static_cast<int>(s.size());
        const int n = static_cast<int>(p.size());

        // prev[j] = whether s[0..i-2] matches p[0..j-1]
        // curr[j] = whether s[0..i-1] matches p[0..j-1]
        vector<char> prev(n + 1, 0);
        vector<char> curr(n + 1, 0);

        // Empty string s matches empty pattern p.
        prev[0] = 1;
        // Empty string s can match patterns like "a*b*c*".
        for (int j = 2; j <= n; ++j) {
            if (p[j - 1] == '*') {
                prev[j] = prev[j - 2];
            }
        }

        for (int i = 1; i <= m; ++i) {
            fill(curr.begin(), curr.end(), 0);
            for (int j = 1; j <= n; ++j) {
                if (p[j - 1] == '*') {
                    // Case 1: '*' matches zero occurrences of p[j - 2].
                    curr[j] = curr[j - 2];
                    // Case 2: '*' matches one or more occurrences if p[j - 2] matches s[i - 1].
                    if (p[j - 2] == '.' || p[j - 2] == s[i - 1]) {
                        curr[j] = curr[j] || prev[j];
                    }
                } else if (p[j - 1] == '.' || p[j - 1] == s[i - 1]) {
                    curr[j] = prev[j - 1];
                }
            }
            swap(prev, curr);
        }

        return prev[n] != 0;
    }
};
