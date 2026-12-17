#include <stack>
#include <utility>

using namespace std;

class StockSpanner {
private:
    // Monotonic decreasing stack of {price, span}
    stack<pair<int, int>> st_;

public:
    StockSpanner() = default;

    int next(int price) {
        int span = 1;
        while (!st_.empty() && st_.top().first <= price) {
            span += st_.top().second;
            st_.pop();
        }
        st_.push({price, span});
        return span;
    }
};
