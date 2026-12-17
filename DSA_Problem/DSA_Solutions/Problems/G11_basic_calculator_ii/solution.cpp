#include <cctype>
#include <string>

using namespace std;

class Solution {
public:
    int calculate(string s) {
        long long result = 0;
        long long lastNum = 0;
        long long curNum = 0;
        char op = '+';
        int n = static_cast<int>(s.size());

        for (int i = 0; i < n; ++i) {
            char c = s[i];
            if (isdigit(static_cast<unsigned char>(c))) {
                curNum = curNum * 10 + (c - '0');
            }
            if ((!isdigit(static_cast<unsigned char>(c)) && c != ' ') || i == n - 1) {
                if (op == '+') {
                    result += lastNum;
                    lastNum = curNum;
                } else if (op == '-') {
                    result += lastNum;
                    lastNum = -curNum;
                } else if (op == '*') {
                    lastNum = lastNum * curNum;
                } else if (op == '/') {
                    lastNum = lastNum / curNum;
                }
                op = c;
                curNum = 0;
            }
        }

        result += lastNum;
        return static_cast<int>(result);
    }
};
