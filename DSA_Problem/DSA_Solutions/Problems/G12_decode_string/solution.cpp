#include <cctype>
#include <stack>
#include <string>
#include <utility>

using namespace std;

class Solution {
public:
    string decodeString(string s) {
        stack<pair<string, int>> st;
        string curStr;
        int curNum = 0;

        for (char c : s) {
            if (isdigit(static_cast<unsigned char>(c))) {
                curNum = curNum * 10 + (c - '0');
            } else if (c == '[') {
                st.push({move(curStr), curNum});
                curStr.clear();
                curNum = 0;
            } else if (c == ']') {
                string prevStr = move(st.top().first);
                int k = st.top().second;
                st.pop();
                prevStr.reserve(prevStr.size() + curStr.size() * static_cast<size_t>(k));
                for (int i = 0; i < k; ++i) {
                    prevStr += curStr;
                }
                curStr = move(prevStr);
            } else {
                curStr += c;
            }
        }

        return curStr;
    }
};
