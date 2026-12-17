#include <queue>

using namespace std;

class MyStack {
private:
    queue<int> q;

public:
    MyStack() {}

    void push(int x) {
        int sz = static_cast<int>(q.size());
        q.push(x);
        // Rotate previous elements behind x so x sits at the front
        for (int i = 0; i < sz; ++i) {
            q.push(q.front());
            q.pop();
        }
    }

    int pop() {
        int topVal = q.front();
        q.pop();
        return topVal;
    }

    int top() {
        return q.front();
    }

    bool empty() {
        return q.empty();
    }
};
