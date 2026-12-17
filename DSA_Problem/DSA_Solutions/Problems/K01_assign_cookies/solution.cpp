#include <algorithm>
#include <vector>

using namespace std;

class Solution {
public:
    int findContentChildren(vector<int>& g, vector<int>& s) {
        sort(g.begin(), g.end());
        sort(s.begin(), s.end());

        int child = 0;
        int cookie = 0;
        int n = static_cast<int>(g.size());
        int m = static_cast<int>(s.size());

        while (child < n && cookie < m) {
            if (s[cookie] >= g[child]) {
                ++child;
            }
            ++cookie;
        }

        return child;
    }
};
