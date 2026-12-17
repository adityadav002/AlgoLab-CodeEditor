#include <algorithm>
#include <stack>
#include <utility>

using namespace std;

class MinStack {
private:
    // Stores pairs of {value, minimum_so_far}
    stack<pair<int, int>> st_;

public:
    MinStack() = default;

    void push(int val) {
        int currentMin = st_.empty() ? val : min(val, st_.top().second);
        st_.push({val, currentMin});
    }

    void pop() {
        st_.pop();
    }

    int top() {
        return st_.top().first;
    }

    int getMin() {
        return st_.top().second;
    }
};
