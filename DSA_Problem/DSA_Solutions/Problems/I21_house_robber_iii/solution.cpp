#include <algorithm>
#include <utility>

// Definition provided by LeetCode
struct TreeNode {
    int val;
    TreeNode *left;
    TreeNode *right;
    TreeNode() : val(0), left(nullptr), right(nullptr) {}
    TreeNode(int x) : val(x), left(nullptr), right(nullptr) {}
    TreeNode(int x, TreeNode *left, TreeNode *right) : val(x), left(left), right(right) {}
};

class Solution {
private:
    // Returns {max_if_robbed, max_if_skipped} for the subtree rooted at node
    std::pair<int, int> dfs(TreeNode* node) {
        if (node == nullptr) {
            return {0, 0};
        }

        std::pair<int, int> leftRes = dfs(node->left);
        std::pair<int, int> rightRes = dfs(node->right);

        int robThis = node->val + leftRes.second + rightRes.second;
        int skipThis = std::max(leftRes.first, leftRes.second) + std::max(rightRes.first, rightRes.second);

        return {robThis, skipThis};
    }

public:
    int rob(TreeNode* root) {
        std::pair<int, int> res = dfs(root);
        return std::max(res.first, res.second);
    }
};
