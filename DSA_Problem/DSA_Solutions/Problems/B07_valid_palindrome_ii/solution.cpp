#include <string>

using namespace std;

class Solution {
private:
    bool isPalindromeRange(const string& s, int l, int r) {
        while (l < r) {
            if (s[l] != s[r]) {
                return false;
            }
            ++l;
            --r;
        }
        return true;
    }

public:
    bool validPalindrome(string s) {
        int l = 0;
        int r = static_cast<int>(s.size()) - 1;

        while (l < r) {
            if (s[l] != s[r]) {
                return isPalindromeRange(s, l + 1, r) || isPalindromeRange(s, l, r - 1);
            }
            ++l;
            --r;
        }

        return true;
    }
};
