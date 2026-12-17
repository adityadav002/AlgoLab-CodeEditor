#include <algorithm>
#include <string>
#include <vector>

using namespace std;

class Solution {
public:
    long long sumScores(string s) {
        int n = static_cast<int>(s.size());
        vector<int> z(n, 0);
        int l = 0;
        int r = 0;
        long long total = n;

        for (int i = 1; i < n; ++i) {
            if (i <= r) {
                z[i] = min(r - i + 1, z[i - l]);
            }
            while (i + z[i] < n && s[z[i]] == s[i + z[i]]) {
                ++z[i];
            }
            if (i + z[i] - 1 > r) {
                l = i;
                r = i + z[i] - 1;
            }
            total += z[i];
        }

        return total;
    }
};
