#include <algorithm>
#include <vector>

class MyCalendarThree {
public:
    MyCalendarThree() {
        nodes_.reserve(400 * 32);
        nodes_.push_back(Node{}); // Root node at index 0 covers [0, MAX_COORD]
    }

    int book(int startTime, int endTime) {
        update(0, 0, MAX_COORD, startTime, endTime - 1, 1);
        return nodes_[0].maxVal;
    }

private:
    static constexpr int MAX_COORD = 1000000000;

    struct Node {
        int maxVal = 0;
        int lazy = 0;
        int left = -1;
        int right = -1;
    };

    std::vector<Node> nodes_;

    int getOrCreateChild(int& childIdx) {
        if (childIdx == -1) {
            childIdx = static_cast<int>(nodes_.size());
            nodes_.push_back(Node{});
        }
        return childIdx;
    }

    void pushDown(int idx) {
        if (nodes_[idx].lazy != 0) {
            int lz = nodes_[idx].lazy;
            int leftIdx = getOrCreateChild(nodes_[idx].left);
            int rightIdx = getOrCreateChild(nodes_[idx].right);

            nodes_[leftIdx].maxVal += lz;
            nodes_[leftIdx].lazy += lz;

            nodes_[rightIdx].maxVal += lz;
            nodes_[rightIdx].lazy += lz;

            nodes_[idx].lazy = 0;
        }
    }

    void update(int idx, int l, int r, int ql, int qr, int val) {
        if (ql > r || qr < l) {
            return;
        }
        if (ql <= l && r <= qr) {
            nodes_[idx].maxVal += val;
            nodes_[idx].lazy += val;
            return;
        }

        pushDown(idx);
        int mid = l + (r - l) / 2;

        if (ql <= mid) {
            int leftIdx = getOrCreateChild(nodes_[idx].left);
            update(leftIdx, l, mid, ql, qr, val);
        }
        if (qr > mid) {
            int rightIdx = getOrCreateChild(nodes_[idx].right);
            update(rightIdx, mid + 1, r, ql, qr, val);
        }

        int leftMax = (nodes_[idx].left != -1) ? nodes_[nodes_[idx].left].maxVal : 0;
        int rightMax = (nodes_[idx].right != -1) ? nodes_[nodes_[idx].right].maxVal : 0;
        nodes_[idx].maxVal = std::max(leftMax, rightMax);
    }
};
