#include <algorithm>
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
    int maxSum = std::numeric_limits<int>::min();

    // Returns the maximum downward path sum starting at `node` and going into at most one child
    int maxGain(TreeNode* node) {
        if (node == nullptr) {
            return 0;
        }

        // Clamp negative child gains to 0 (equivalent to not taking that branch)
        int leftGain = std::max(0, maxGain(node->left));
        int rightGain = std::max(0, maxGain(node->right));

        // Path peaking at `node` (may use both left and right branches)
        int priceNewPath = node->val + leftGain + rightGain;
        maxSum = std::max(maxSum, priceNewPath);

        // Return max single-branch gain to parent
        return node->val + std::max(leftGain, rightGain);
    }

public:
    int maxPathSum(TreeNode* root) {
        maxSum = std::numeric_limits<int>::min();
        maxGain(root);
        return maxSum;
    }
};
