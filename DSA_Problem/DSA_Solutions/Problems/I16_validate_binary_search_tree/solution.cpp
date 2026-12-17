#include <limits>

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
    bool validate(TreeNode* node, long long low, long long high) {
        if (node == nullptr) {
            return true;
        }
        long long val = static_cast<long long>(node->val);
        if (val <= low || val >= high) {
            return false;
        }
        return validate(node->left, low, val) && validate(node->right, val, high);
    }

public:
    bool isValidBST(TreeNode* root) {
        return validate(root, std::numeric_limits<long long>::min(),
                        std::numeric_limits<long long>::max());
    }
};
