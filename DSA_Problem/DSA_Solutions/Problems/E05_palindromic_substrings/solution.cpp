#include <algorithm>
#include <string>
#include <vector>

using namespace std;

class Solution {
public:
    int countSubstrings(string s) {
        // Transform s into "^#c0#c1#...#$" so all palindromes have odd length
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
        int total = 0;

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

            total += (p[i] + 1) / 2;
        }

        return total;
    }
};
