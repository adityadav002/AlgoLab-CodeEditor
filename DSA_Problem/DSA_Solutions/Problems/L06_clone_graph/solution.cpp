#include <unordered_map>
#include <vector>

using namespace std;

// Definition provided by LeetCode
class Node {
public:
    int val;
    vector<Node*> neighbors;
    Node() {
        val = 0;
        neighbors = vector<Node*>();
    }
    Node(int _val) {
        val = _val;
        neighbors = vector<Node*>();
    }
    Node(int _val, vector<Node*> _neighbors) {
        val = _val;
        neighbors = _neighbors;
    }
};

class Solution {
private:
    unordered_map<Node*, Node*> cloned;

    Node* dfs(Node* node) {
        auto it = cloned.find(node);
        if (it != cloned.end()) {
            return it->second;
        }

        // Register the clone BEFORE recursing so back-edges / cycles resolve cleanly.
        Node* copy = new Node(node->val);
        cloned[node] = copy;

        copy->neighbors.reserve(node->neighbors.size());
        for (Node* neighbor : node->neighbors) {
            copy->neighbors.push_back(dfs(neighbor));
        }

        return copy;
    }

public:
    Node* cloneGraph(Node* node) {
        if (node == nullptr) {
            return nullptr;
        }
        cloned.clear();
        return dfs(node);
    }
};
