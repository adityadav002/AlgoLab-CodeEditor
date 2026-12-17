#include <string>

using namespace std;

class Solution {
public:
    string removeKdigits(string num, int k) {
        string st;
        st.reserve(num.size());

        for (char c : num) {
            while (k > 0 && !st.empty() && st.back() > c) {
                st.pop_back();
                --k;
            }
            // Avoid pushing leading zeros
            if (!st.empty() || c != '0') {
                st.push_back(c);
            }
        }

        // If removals remain, remove from the largest (rightmost) digits
        while (k > 0 && !st.empty()) {
            st.pop_back();
            --k;
        }

        return st.empty() ? "0" : st;
    }
};
