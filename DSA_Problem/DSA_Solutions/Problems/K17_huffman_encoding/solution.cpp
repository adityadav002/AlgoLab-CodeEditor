#include <queue>
#include <string>
#include <vector>

using namespace std;

class Solution {
private:
    struct Node {
        int freq;
        int left;
        int right;
    };

    struct CompareIdx {
        const vector<Node>& pool;
        bool operator()(int a, int b) const {
            // Min-heap by frequency; break ties by smaller index to keep order deterministic.
            if (pool[a].freq != pool[b].freq) {
                return pool[a].freq > pool[b].freq;
            }
            return a > b;
        }
    };

    void preorder(const vector<Node>& pool, int idx, string& current, vector<string>& result) {
        if (pool[idx].left == -1 && pool[idx].right == -1) {
            result.push_back(current.empty() ? "0" : current);
            return;
        }

        if (pool[idx].left != -1) {
            current.push_back('0');
            preorder(pool, pool[idx].left, current, result);
            current.pop_back();
        }
        if (pool[idx].right != -1) {
            current.push_back('1');
            preorder(pool, pool[idx].right, current, result);
            current.pop_back();
        }
    }

public:
    vector<string> huffmanCodes(string S, vector<int> f, int N) {
        if (N <= 0) {
            return {};
        }

        vector<Node> pool;
        pool.reserve(2 * N);

        CompareIdx cmp{pool};
        priority_queue<int, vector<int>, CompareIdx> minHeap(cmp);

        for (int i = 0; i < N; ++i) {
            pool.push_back({f[i], -1, -1});
            minHeap.push(i);
        }

        while (minHeap.size() > 1) {
            int leftIdx = minHeap.top();
            minHeap.pop();
            int rightIdx = minHeap.top();
            minHeap.pop();

            int parentIdx = static_cast<int>(pool.size());
            pool.push_back({pool[leftIdx].freq + pool[rightIdx].freq, leftIdx, rightIdx});
            minHeap.push(parentIdx);
        }

        int rootIdx = minHeap.top();
        vector<string> result;
        result.reserve(N);
        string current;
        preorder(pool, rootIdx, current, result);
        return result;
    }
};
