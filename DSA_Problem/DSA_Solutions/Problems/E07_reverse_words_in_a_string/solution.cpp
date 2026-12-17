#include <algorithm>
#include <string>

using namespace std;

class Solution {
public:
    string reverseWords(string s) {
        reverse(s.begin(), s.end());

        int n = static_cast<int>(s.size());
        int write = 0;
        int i = 0;

        while (i < n) {
            while (i < n && s[i] == ' ') {
                ++i;
            }
            if (i == n) {
                break;
            }

            if (write > 0) {
                s[write++] = ' ';
            }

            int wordStart = write;
            while (i < n && s[i] != ' ') {
                s[write++] = s[i++];
            }
            reverse(s.begin() + wordStart, s.begin() + write);
        }

        s.resize(write);
        return s;
    }
};
