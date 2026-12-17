#include <string>
#include <vector>

using namespace std;

class Solution {
public:
    int calculate(string s) {
        vector<long long> st;
        long long result = 0;
        long long num = 0;
        long long sign = 1;

        for (char c : s) {
            if (c >= '0' && c <= '9') {
                num = num * 10 + (c - '0');
            } else if (c == '+') {
                result += sign * num;
                num = 0;
                sign = 1;
            } else if (c == '-') {
                result += sign * num;
                num = 0;
                sign = -1;
            } else if (c == '(') {
                st.push_back(result);
                st.push_back(sign);
                result = 0;
                sign = 1;
            } else if (c == ')') {
                result += sign * num;
                num = 0;
                long long prevSign = st.back();
                st.pop_back();
                long long prevResult = st.back();
                st.pop_back();
                result = prevResult + prevSign * result;
            }
        }

        result += sign * num;
        return static_cast<int>(result);
    }
};
