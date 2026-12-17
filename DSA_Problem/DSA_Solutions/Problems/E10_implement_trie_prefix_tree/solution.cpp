#include <array>
#include <string>
#include <vector>

using namespace std;

class Trie {
private:
    struct Node {
        array<int, 26> next;
        bool isEnd = false;
        Node() { next.fill(-1); }
    };

    vector<Node> nodes;

    int findNode(const string& s) const {
        int cur = 0;
        for (char c : s) {
            int idx = c - 'a';
            if (nodes[cur].next[idx] == -1) {
                return -1;
            }
            cur = nodes[cur].next[idx];
        }
        return cur;
    }

public:
    Trie() {
        nodes.emplace_back();
    }

    void insert(string word) {
        int cur = 0;
        for (char c : word) {
            int idx = c - 'a';
            if (nodes[cur].next[idx] == -1) {
                nodes[cur].next[idx] = static_cast<int>(nodes.size());
                nodes.emplace_back();
            }
            cur = nodes[cur].next[idx];
        }
        nodes[cur].isEnd = true;
    }

    bool search(string word) {
        int nodeIdx = findNode(word);
        return nodeIdx != -1 && nodes[nodeIdx].isEnd;
    }

    bool startsWith(string prefix) {
        return findNode(prefix) != -1;
    }
};
