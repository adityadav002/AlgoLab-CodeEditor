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
    bool hasPathSum(TreeNode* root, int targetSum) {
        return dfs(root, static_cast<long long>(targetSum));
    }

private:
    bool dfs(TreeNode* node, long long remaining) {
        if (node == nullptr) {
            return false;
        }
        remaining -= node->val;
        if (node->left == nullptr && node->right == nullptr) {
            return remaining == 0;
        }
        return dfs(node->left, remaining) || dfs(node->right, remaining);
    }
};
