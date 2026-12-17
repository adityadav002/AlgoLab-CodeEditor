#include <stack>
#include <string>
#include <vector>

using namespace std;

class Solution {
public:
    int evalRPN(vector<string>& tokens) {
        stack<long long> st;
        for (const string& tok : tokens) {
            if (tok == "+" || tok == "-" || tok == "*" || tok == "/") {
                long long b = st.top();
                st.pop();
                long long a = st.top();
                st.pop();

                if (tok == "+") {
                    st.push(a + b);
                } else if (tok == "-") {
                    st.push(a - b);
                } else if (tok == "*") {
                    st.push(a * b);
                } else {
                    st.push(a / b); // C++17 integer division truncates toward zero
                }
            } else {
                st.push(stoll(tok));
            }
        }
        return static_cast<int>(st.top());
    }
};
