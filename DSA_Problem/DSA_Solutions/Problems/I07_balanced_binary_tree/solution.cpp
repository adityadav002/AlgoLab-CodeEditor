#include <algorithm>
#include <cstdlib>

using namespace std;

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
public:
    bool isBalanced(TreeNode* root) {
        return checkHeight(root) != -1;
    }

private:
    // Returns subtree height if balanced, or -1 as a sentinel if unbalanced.
    int checkHeight(TreeNode* node) {
        if (node == nullptr) {
            return 0;
        }
        int leftHeight = checkHeight(node->left);
        if (leftHeight == -1) {
            return -1;
        }
        int rightHeight = checkHeight(node->right);
        if (rightHeight == -1) {
            return -1;
        }
        if (abs(leftHeight - rightHeight) > 1) {
            return -1;
        }
        return 1 + max(leftHeight, rightHeight);
    }
};
