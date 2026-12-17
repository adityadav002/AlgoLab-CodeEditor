#include <functional>
#include <queue>
#include <unordered_map>
#include <vector>

using namespace std;

class DualHeap {
private:
    priority_queue<int> small;                             // Max-heap for lower half
    priority_queue<int, vector<int>, greater<int>> large;  // Min-heap for upper half
    unordered_map<int, int> delayed;
    int smallSize = 0;
    int largeSize = 0;
    int k;

    template <typename Heap>
    void prune(Heap& heap) {
        while (!heap.empty()) {
            int topVal = heap.top();
            auto it = delayed.find(topVal);
            if (it == delayed.end()) {
                break;
            }
            if (--(it->second) == 0) {
                delayed.erase(it);
            }
            heap.pop();
        }
    }

    void makeBalance() {
        if (smallSize > largeSize + 1) {
            large.push(small.top());
            small.pop();
            --smallSize;
            ++largeSize;
            prune(small);
        } else if (smallSize < largeSize) {
            small.push(large.top());
            large.pop();
            ++smallSize;
            --largeSize;
            prune(large);
        }
    }

public:
    explicit DualHeap(int windowSize) : k(windowSize) {}

    void insert(int num) {
        if (small.empty() || num <= small.top()) {
            small.push(num);
            ++smallSize;
        } else {
            large.push(num);
            ++largeSize;
        }
        makeBalance();
    }

    void erase(int num) {
        ++delayed[num];
        if (num <= small.top()) {
            --smallSize;
            if (num == small.top()) {
                prune(small);
            }
        } else {
            --largeSize;
            if (!large.empty() && num == large.top()) {
                prune(large);
            }
        }
        makeBalance();
    }

    double getMedian() const {
        if (k % 2 == 1) {
            return static_cast<double>(small.top());
        }
        return (static_cast<double>(small.top()) +
                static_cast<double>(large.top())) / 2.0;
    }
};

class Solution {
public:
    vector<double> medianSlidingWindow(vector<int>& nums, int k) {
        DualHeap dh(k);
        for (int i = 0; i < k; ++i) {
            dh.insert(nums[i]);
        }

        vector<double> medians;
        medians.reserve(nums.size() - k + 1);
        medians.push_back(dh.getMedian());

        for (int i = k; i < static_cast<int>(nums.size()); ++i) {
            dh.insert(nums[i]);
            dh.erase(nums[i - k]);
            medians.push_back(dh.getMedian());
        }

        return medians;
    }
};
