#include <functional>
#include <queue>
#include <vector>

using namespace std;

class MedianFinder {
private:
    // Max-heap for the smaller half of numbers.
    priority_queue<int> lowerHalf;
    // Min-heap for the larger half of numbers.
    priority_queue<int, vector<int>, greater<int>> upperHalf;

public:
    MedianFinder() = default;

    void addNum(int num) {
        lowerHalf.push(num);
        upperHalf.push(lowerHalf.top());
        lowerHalf.pop();

        // Maintain size invariant: lowerHalf.size() == upperHalf.size() or +1.
        if (lowerHalf.size() < upperHalf.size()) {
            lowerHalf.push(upperHalf.top());
            upperHalf.pop();
        }
    }

    double findMedian() {
        if (lowerHalf.size() > upperHalf.size()) {
            return static_cast<double>(lowerHalf.top());
        }
        return (static_cast<double>(lowerHalf.top()) +
                static_cast<double>(upperHalf.top())) / 2.0;
    }
};
